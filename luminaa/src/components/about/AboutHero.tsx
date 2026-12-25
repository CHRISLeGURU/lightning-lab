import { Zap } from 'lucide-react'

export function AboutHero() {
  return (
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
        LNbits en mode FakeWallet. Les sats qui circulent ne valent rien,
        mais le protocole, lui, est réel.
      </p>
    </section>
  )
}
