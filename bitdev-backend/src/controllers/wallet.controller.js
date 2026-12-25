class WalletController {
  // Récupérer le solde du wallet de l'utilisateur
  async getBalance(req, res) {
    try {
      const wallet = req.user.wallets?.find(
        (wallet) => !wallet.deleted && wallet.wallet_type === "lightning"
      );

      if (!wallet) {
        return res.status(404).json({ error: "Aucun wallet Lightning disponible" });
      }

      const balanceSats = wallet.balance_msat / 1000;

      res.json({
        balance_msat: wallet.balance_msat,
        balance_sats: balanceSats,
        wallet_id: wallet.id,
      });
    } catch (error) {
      console.error("Erreur récupération solde:", error.message);
      res.status(500).json({ error: "Erreur lors de la récupération du solde" });
    }
  }
}

module.exports = new WalletController();
