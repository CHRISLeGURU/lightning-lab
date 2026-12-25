import { Coins, Server, Smartphone } from 'lucide-react'

export function ModulesSection() {
  return (
    <section className="about-section">
      <h2>Les modules</h2>
      <div className="about-modules">
        <div className="about-module">
          <span className="about-module-icon">
            <Smartphone size={18} />
          </span>
          <b>luminaa/ : le frontend</b>
          <p>
            Interface React : landing, auth, page wallet (solde sats/msat +
            équivalent USD, factures BOLT11, paiements). Design system CSS
            custom, interface en français.
          </p>
        </div>
        <div className="about-module">
          <span className="about-module-icon">
            <Server size={18} />
          </span>
          <b>bitdev-backend/ : l'API</b>
          <p>
            API Express : inscription avec faucet (10 000 sats), login JWT,
            solde, génération et paiement de factures. Fait le lien entre
            les utilisateurs et LNbits.
          </p>
        </div>
        <div className="about-module">
          <span className="about-module-icon">
            <Coins size={18} />
          </span>
          <b>lnbits/ : le moteur</b>
          <p>
            Instance <a href="https://github.com/lnbits/lnbits" target="_blank" rel="noreferrer">LNbits</a> locale en mode FakeWallet : c'est elle qui
            fournit la liquidité simulée : de vrais mécanismes Lightning,
            des sats fictifs. Non incluse dans le repo (à installer
            séparément).
          </p>
        </div>
      </div>
    </section>
  )
}
