import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'

export function AboutCta() {
  return (
    <section className="about-cta">
      <span className="about-cta-icon">
        <Zap size={22} />
      </span>
      <h2>Envie d'expérimenter ?</h2>
      <p>
        Clonez le projet, lancez-le en local et manipulez de vraies
        factures Lightning, sans dépenser le moindre sat.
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
  )
}
