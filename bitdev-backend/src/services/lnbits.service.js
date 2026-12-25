const LNBITS_URL = process.env.LNBITS_URL;
const LNBITS_ACL_TOKEN = process.env.LNBITS_ACL_TOKEN;
const LNBITS_TREASURY_ADMIN_KEY = process.env.LNBITS_TREASURY_ADMIN_KEY;

class LnbitsService {
  // Authentification utilisateur
  async login(username, password) {
    const response = await fetch(`${LNBITS_URL}/api/v1/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "*/*",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      const err = new Error("Échec de l'authentification LNbits");
      err.status = response.status;
      throw err;
    }

    return data;
  }

  // Récupérer le profil utilisateur via JWT
  async getUserProfile(authToken) {
    const response = await fetch(`${LNBITS_URL}/api/v1/auth`, {
      method: "GET",
      headers: {
        Authorization: authToken,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Impossible de récupérer le profil utilisateur");
    }

    return data;
  }

  // Créer un utilisateur via Admin API avec ACL token
  async createUser(username, password, email) {
    const response = await fetch(`${LNBITS_URL}/users/api/v1/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LNBITS_ACL_TOKEN}`,
      },
      body: JSON.stringify({ 
        username, 
        password, 
        password_repeat: password,
        wallet_name: `${username}_wallet`
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const err = new Error("Échec de la création utilisateur LNbits");
      err.status = response.status;
      throw err;
    }

    // La réponse contient l'adminkey du wallet créé
    return data;
  }

  // Créditer le bonus de bienvenue via Treasury + Invoice
  async creditWelcomeBonus(userInkey) {
    const BONUS_AMOUNT = 10000;
    
    // Étape 1: Générer une facture pour l'utilisateur
    const invoice = await this.createInvoice(userInkey, BONUS_AMOUNT, "Welcome bonus - Bitdev");
    
    // Étape 2: Payer la facture depuis la trésorerie
    const payment = await this.payInvoice(LNBITS_TREASURY_ADMIN_KEY, invoice.payment_request);
    
    return payment;
  }

  // Générer une facture Lightning
  async createInvoice(walletInkey, amount, memo) {
    const response = await fetch(`${LNBITS_URL}/api/v1/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": walletInkey,
      },
      body: JSON.stringify({
        out: false,
        amount,
        memo: memo || "Bitdev invoice",
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const err = new Error("Impossible de générer la facture");
      err.status = response.status;
      throw err;
    }

    return data;
  }

  // Payer une facture Lightning
  async payInvoice(walletAdminkey, bolt11) {
    const response = await fetch(`${LNBITS_URL}/api/v1/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": walletAdminkey,
      },
      body: JSON.stringify({
        out: true,
        bolt11,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const err = new Error("Impossible d'effectuer le paiement");
      err.status = response.status;
      throw err;
    }

    return data;
  }
}

module.exports = new LnbitsService();
