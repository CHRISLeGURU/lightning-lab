import { Coins, Zap } from 'lucide-react'

export function LightningVsBitcoin() {
  return (
    <section className="about-section">
      <h2>Pourquoi Lightning ?</h2>
      <p className="about-text">
        Bitcoin est sécurisé mais lent et coûteux pour les petits paiements :
        chaque transaction doit être inscrite on-chain, vérifiée par tout le
        réseau. Lightning résout ça avec des <strong>canaux de paiement</strong> :
        deux parties ouvrent un canal, échangent des paiements instantanés et
        quasi gratuits hors chaîne, puis ne règlent qu'une seule fois sur
        Bitcoin.
      </p>
      <div className="about-compare">
        <div className="about-compare-card">
          <Coins size={20} />
          <b>Bitcoin (on-chain)</b>
          <ul>
            <li>Transaction en ~10 min (1 confirmation)</li>
            <li>Frais variables, parfois élevés</li>
            <li>Consensus proof-of-work complet</li>
          </ul>
        </div>
        <div className="about-compare-card highlight">
          <Zap size={20} />
          <b>Lightning Network</b>
          <ul>
            <li>Paiement instantané</li>
            <li>Frais quasi nuls (quelques sats)</li>
            <li>Hors chaîne, sécurité héritée de Bitcoin</li>
            <li>Factures BOLT11 : le format universel</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
