import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Coins,
  Database,
  Server,
  Smartphone,
  Zap,
} from 'lucide-react'

export function About() {
  return (
    <div className="about-page">
      <div className="auth-glow" aria-hidden="true" />

      <header className="wallet-header">
        <div className="container wallet-header-inner">
          <Link to="/" className="auth-logo">
            <span className="logo-mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2 L5 13.5 L10.5 13.5 L8.5 22 L19 9.5 L12.5 9.5 Z" />
              </svg>
            </span>
            Lumina
          </Link>
          <Link to="/" className="btn btn-ghost">
            <ArrowRight size={15} style={{ transform: 'rotate(180deg)' }} />
            Retour à l'accueil
          </Link>
        </div>
      </header>

      <main className="container about-main">
        {/* Intro */}
        <section className="about-hero">
          <span className="hero-badge">
            <Zap size={14} />
            Projet éducatif · Open source
          </span>
          <h1>
            Apprendre le Lightning Network, <em>sans risque.</em>
          </h1>
          <p className="about-lead">
            Lumina est un portefeuille Lightning simulé : une vraie application
            full-stack (auth, wallet, factures BOLT11, paiements) adossée à
            LNbits en mode FakeWallet. Les sats qui circulent ne valent rien —
            mais le protocole, lui, est réel.
          </p>
        </section>

        {/* Lightning vs Bitcoin */}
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

        {/* Architecture */}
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

        {/* Modules */}
        <section className="about-section">
          <h2>Les modules</h2>
          <div className="about-modules">
            <div className="about-module">
              <span className="about-module-icon">
                <Smartphone size={18} />
              </span>
              <b>luminaa/ — le frontend</b>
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
              <b>bitdev-backend/ — l'API</b>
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
              <b>lnbits/ — le moteur</b>
              <p>
                Instance <a href="https://github.com/lnbits/lnbits" target="_blank" rel="noreferrer">LNbits</a> locale en mode FakeWallet : c'est elle qui
                fournit la liquidité simulée — de vrais mécanismes Lightning,
                des sats fictifs. Non incluse dans le repo (à installer
                séparément).
              </p>
            </div>
          </div>
        </section>

        {/* Setup */}
        <section className="about-section">
          <h2>Setup en local</h2>
          <p className="about-text">
            Version courte — chaque module a son README détaillé.
          </p>
          <ol className="about-steps">
            <li>
              <b>Prérequis</b> — Node.js 22+, PostgreSQL 16, et une instance
              LNbits avec FakeWallet (cloner{' '}
              <a href="https://github.com/lnbits/lnbits" target="_blank" rel="noreferrer">github.com/lnbits/lnbits</a>,
              suivre la doc upstream, créer un wallet trésorerie pour le faucet).
            </li>
            <li>
              <b>Backend</b> — <code>cd bitdev-backend && npm install</code>,
              copier <code>.env.example</code> vers <code>.env</code> et le
              remplir, créer la base (<code>createdb bitdev_wallet</code> +
              {' '}<code>src/schema.sql</code>), puis <code>node server.js</code>.
            </li>
            <li>
              <b>Frontend</b> — <code>cd luminaa && npm install && npm run dev</code>,
              ouvrir http://localhost:5173.
            </li>
            <li>
              <b>Docs</b> — <code>bitdev-backend/README.md</code> et{' '}
              <code>ENDPOINTS.md</code> (référence API),{' '}
              <code>luminaa/README.md</code>.
            </li>
          </ol>
        </section>

        {/* CTA */}
        <section className="about-cta">
          <span className="about-cta-icon">
            <Zap size={22} />
          </span>
          <h2>Envie d'expérimenter ?</h2>
          <p>
            Clonez le projet, lancez-le en local et manipulez de vraies
            factures Lightning — sans dépenser le moindre sat.
          </p>
          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <Link to="/register" className="btn btn-primary">
              Créer un compte
            </Link>
            <Link to="/login" className="btn btn-ghost">
              Se connecter
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
