import { ArrowRight, Coins, Database, Server, Smartphone } from 'lucide-react'

export function ArchitectureSection() {
  return (
    <section className="about-section">
      <h2>Architecture</h2>
      <p className="about-text">
        Trois modules, une seule responsabilité chacun. Le backend fait
        le pont entre l'utilisateur et LNbits : il traduit le JWT en
        clés wallet et ne laisse jamais celles-ci quitter le serveur.
      </p>

      <div className="about-diagram">
        <div className="about-node">
          <Smartphone size={20} />
          <b>luminaa</b>
          <span>React · TypeScript · Vite</span>
        </div>
        <ArrowRight className="about-arrow" size={22} />
        <div className="about-node">
          <Server size={20} />
          <b>bitdev-backend</b>
          <span>Node.js · Express</span>
          <em>JWT → X-Api-Key</em>
        </div>
        <ArrowRight className="about-arrow" size={22} />
        <div className="about-node accent">
          <Coins size={20} />
          <b>lnbits</b>
          <span>FakeWallet</span>
          <em>Liquidité simulée</em>
        </div>
      </div>

      <div className="about-db-note">
        <Database size={16} />
        <span>
          <b>PostgreSQL</b> (chez le backend) : simple mapping
          utilisateur ↔ wallet + flag du bonus de bienvenue. Aucune clé
          wallet n'y est stockée.
        </span>
      </div>
    </section>
  )
}
