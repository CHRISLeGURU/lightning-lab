const lnbitsService = require("../services/lnbits.service");
const databaseService = require("../services/database.service");

// Middleware pour vérifier la présence du token d'authentification
const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "Token d'authentification manquant",
      });
    }

    const token = authHeader;

    // Vérifier le token auprès de LNbits
    const userData = await lnbitsService.getUserProfile(token);

    if (!userData) {
      return res.status(401).json({
        error: "Token invalide",
      });
    }

    // Récupérer l'utilisateur local
    const localUser = await databaseService.getUserByLnbitsId(userData.id);

    if (!localUser) {
      return res.status(404).json({
        error: "Utilisateur non trouvé",
      });
    }

    // Attacher les données utilisateur à la requête
    req.user = {
      lnbitsId: userData.id,
      localId: localUser.id,
      username: localUser.username,
      wallets: userData.wallets,
    };

    next();
  } catch (error) {
    console.error("Erreur auth middleware:", error.message);
    res.status(401).json({
      error: "Erreur d'authentification",
    });
  }
};

module.exports = {
  requireAuth,
};
