const express = require("express");
const router = express.Router();
const lnbitsService = require("../services/lnbits.service");
const { requireAuth } = require("../middleware/auth.middleware");

// Générer une facture Lightning
router.post("/invoice", requireAuth, async (req, res) => {
  try {
    const { amount, memo } = req.body;

    if (!Number.isInteger(amount) || amount <= 0) {
      return res.status(400).json({
        error: "Le montant doit être un entier positif en sats",
      });
    }

    const wallet = req.user.wallets?.find(
      (wallet) => !wallet.deleted && wallet.wallet_type === "lightning"
    );

    if (!wallet) {
      return res.status(404).json({
        error: "Aucun wallet Lightning disponible",
      });
    }

    const invoiceData = await lnbitsService.createInvoice(
      wallet.inkey,
      amount,
      memo || "Bitdev invoice"
    );

    res.status(201).json({
      payment_hash: invoiceData.payment_hash,
      payment_request: invoiceData.payment_request,
      checking_id: invoiceData.checking_id,
    });
  } catch (error) {
    console.error("Erreur génération facture:", error.message);
    res.status(502).json({
      error: "Impossible de générer la facture pour le moment",
    });
  }
});

// Payer une facture Lightning
router.post("/pay", requireAuth, async (req, res) => {
  try {
    const { bolt11 } = req.body;

    if (!bolt11 || typeof bolt11 !== "string") {
      return res.status(400).json({
        error: "Une facture BOLT11 est obligatoire",
      });
    }

    const wallet = req.user.wallets?.find(
      (wallet) => !wallet.deleted && wallet.wallet_type === "lightning"
    );

    if (!wallet || !wallet.adminkey) {
      return res.status(404).json({
        error: "Aucun wallet Lightning disponible",
      });
    }

    const paymentData = await lnbitsService.payInvoice(wallet.adminkey, bolt11);

    res.json({
      payment_hash: paymentData.payment_hash,
      checking_id: paymentData.checking_id,
    });
  } catch (error) {
    console.error("Erreur paiement:", error.message);
    if (error.status && error.status < 500) {
      return res.status(400).json({
        error: "Facture invalide, expirée ou fonds insuffisants",
      });
    }
    res.status(502).json({
      error: "Service indisponible, réessayez plus tard",
    });
  }
});

module.exports = router;
