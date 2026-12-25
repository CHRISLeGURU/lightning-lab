const lnbitsService = require("../services/lnbits.service");
const databaseService = require("../services/database.service");

class AuthController {
  // Inscription d'un nouvel utilisateur avec faucet 10000 sats
  async register(req, res) {
    try {
      const { username, password, email } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          error: "Username et password sont obligatoires",
        });
      }

      // 1. Créer l'utilisateur via LNbits Admin API
      const lnbitsUser = await lnbitsService.createUser(username, password, email);

      // 2. Enregistrer le mapping dans PostgreSQL
      const localUser = await databaseService.createUser(
        lnbitsUser.id,
        username,
        email
      );

      // 3. Authentifier l'utilisateur pour obtenir le JWT et accéder au wallet
      const loginData = await lnbitsService.login(username, password);

      // 4. Récupérer le profil pour obtenir l'inkey du wallet
      const userProfile = await lnbitsService.getUserProfile(`Bearer ${loginData.access_token}`);
      
      if (!userProfile.wallets || userProfile.wallets.length === 0) {
        throw new Error("Aucun wallet trouvé pour l'utilisateur");
      }

      const userInkey = userProfile.wallets[0].inkey;

      let bonusClaimed = false;

      // 5. Créditer le bonus via Treasury + Invoice
      try {
        await lnbitsService.creditWelcomeBonus(userInkey);
        await databaseService.markBonusClaimed(localUser.id);
        bonusClaimed = true;
      } catch (bonusError) {
        console.error("Erreur bonus faucet (user créé sans bonus):", bonusError.message);
        // On continue quand même, l'utilisateur est créé mais sans bonus
      }

      res.status(201).json({
        user_id: localUser.id,
        lnbits_user_id: lnbitsUser.id,
        access_token: loginData.access_token,
        token_type: loginData.token_type,
        faucet_amount: 10000,
        bonus_claimed: bonusClaimed,
      });
    } catch (error) {
      console.error("Erreur inscription:", error.message);
      if (error.status === 400 || error.status === 409) {
        return res.status(400).json({
          error: "Nom d'utilisateur déjà pris ou données invalides",
        });
      }
      res.status(502).json({
        error: "Service indisponible, réessayez plus tard",
      });
    }
  }

  // Authentification utilisateur
  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          error: "Username et password sont obligatoires",
        });
      }

      const data = await lnbitsService.login(username, password);

      res.json({
        access_token: data.access_token,
        token_type: data.token_type,
      });
    } catch (error) {
      console.error("Erreur d'authentification:", error.message);
      if (error.status === 401 || error.status === 403) {
        return res.status(401).json({
          error: "Identifiants incorrects",
        });
      }
      res.status(502).json({
        error: "Service indisponible, réessayez plus tard",
      });
    }
  }

  // Récupérer le profil et les wallets de l'utilisateur connecté
  async me(req, res) {
    try {
      const userData = await lnbitsService.getUserProfile(req.headers.authorization);
      const localUser = await databaseService.getUserByLnbitsId(userData.id);

      const safeUser = {
        id: userData.id,
        username: userData.username,
        email: userData.email,
        bonus_claimed: localUser ? localUser.bonus_claimed : null,
        wallets: (userData.wallets || []).map((wallet) => ({
          id: wallet.id,
          name: wallet.name,
          balance_msat: wallet.balance_msat,
          currency: wallet.currency,
          wallet_type: wallet.wallet_type,
        })),
      };

      res.json(safeUser);
    } catch (error) {
      console.error("Erreur récupération profil:", error.message);
      res.status(502).json({
        error: "Service indisponible, réessayez plus tard",
      });
    }
  }

  // Réclamer le bonus de bienvenue (retry en cas d'échec)
  async claimBonus(req, res) {
    try {
      const userData = await lnbitsService.getUserProfile(req.headers.authorization);
      
      if (!userData.wallets || userData.wallets.length === 0) {
        return res.status(400).json({ error: "Aucun wallet trouvé" });
      }

      const userInkey = userData.wallets[0].inkey;
      const localUser = await databaseService.getUserByLnbitsId(userData.id);

      if (!localUser) {
        return res.status(404).json({ error: "Utilisateur non trouvé en base locale" });
      }

      if (localUser.bonus_claimed) {
        return res.status(400).json({ error: "Bonus déjà réclamé" });
      }

      // Créditer le bonus via Treasury + Invoice
      await lnbitsService.creditWelcomeBonus(userInkey);
      await databaseService.markBonusClaimed(localUser.id);

      res.json({ message: "Bonus de bienvenue crédité avec succès", amount: 10000 });
    } catch (error) {
      console.error("Erreur claim bonus:", error.message);
      res.status(502).json({
        error: "Impossible de créditer le bonus pour le moment",
      });
    }
  }
}

module.exports = new AuthController();
