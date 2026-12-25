import { Link } from 'react-router-dom'
import { ArrowDownLeft, ArrowUpRight, QrCode, ScanLine, Send, Zap } from 'lucide-react'

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" />
      <div className="container hero-inner">
        <div>
          <span className="hero-badge">
            <Zap size={14} />
            Projet éducatif · Portefeuille Lightning simulé
          </span>
          <h1>
            Envoyez et recevez des sats <em>en une seconde.</em>
          </h1>
          <p className="hero-sub">
            Lumina est une démo pour apprendre le Lightning Network : envoie,
            reçois et paie des factures BOLT11 en quelques secondes — que
            des sats fictifs, zéro risque.
          </p>
          <div className="hero-ctas">
            <Link to="/register" className="btn btn-primary">
              Créer un compte
            </Link>
            <Link to="/a-propos" className="btn btn-ghost">
              Découvrir le projet
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="phone">
            <span className="phone-balance-label">Solde Lumina</span>
            <div className="phone-balance">10 000 sats</div>
            <div className="phone-fiat">Bonus de bienvenue</div>

            <div className="phone-actions">
              <button className="phone-action">
                <Send size={18} />
                Envoyer
              </button>
              <button className="phone-action">
                <QrCode size={18} />
                Recevoir
              </button>
              <button className="phone-action">
                <ScanLine size={18} />
                Scanner
              </button>
            </div>

            <div className="phone-tx">
              <span className="phone-tx-icon">
                <ArrowDownLeft size={16} />
              </span>
              <div className="phone-tx-body">
                <b>Facture réglée — Atelier céramique</b>
                <span>il y a 2 min</span>
              </div>
              <span className="phone-tx-amount">+500 sats</span>
            </div>
            <div className="phone-tx">
              <span className="phone-tx-icon">
                <ArrowUpRight size={16} />
              </span>
              <div className="phone-tx-body">
                <b>Paiement envoyé — Café</b>
                <span>hier</span>
              </div>
              <span className="phone-tx-amount">−250 sats</span>
            </div>
            <div className="phone-tx">
              <span className="phone-tx-icon">
                <ArrowDownLeft size={16} />
              </span>
              <div className="phone-tx-body">
                <b>Bonus de bienvenue</b>
                <span>hier</span>
              </div>
              <span className="phone-tx-amount">+10 000 sats</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
