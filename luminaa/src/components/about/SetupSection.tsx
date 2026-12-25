export function SetupSection() {
  return (
    <section className="about-section">
      <h2>Setup en local</h2>
      <p className="about-text">
        Version courte : chaque module a son README détaillé.
      </p>
      <ol className="about-steps">
        <li>
          <b>Cloner</b> :{' '}
          <code>git clone</code>{' '}
          <a href="https://github.com/CHRISLeGURU/lightning-lab" target="_blank" rel="noreferrer">
            github.com/CHRISLeGURU/lightning-lab
          </a>
        </li>
        <li>
          <b>Prérequis</b> : Node.js 22+, PostgreSQL 16, et une instance
          LNbits avec FakeWallet (cloner{' '}
          <a href="https://github.com/lnbits/lnbits" target="_blank" rel="noreferrer">github.com/lnbits/lnbits</a>,
          suivre la doc upstream, créer un wallet trésorerie pour le faucet).
        </li>
        <li>
          <b>Backend</b> : <code>cd bitdev-backend && npm install</code>,
          copier <code>.env.example</code> vers <code>.env</code> et le
          remplir, créer la base (<code>createdb bitdev_wallet</code> +
          {' '}<code>src/schema.sql</code>), puis <code>node server.js</code>.
        </li>
        <li>
          <b>Frontend</b> : <code>cd luminaa && npm install && npm run dev</code>,
          ouvrir http://localhost:5173.
        </li>
        <li>
          <b>Docs</b> : <code>bitdev-backend/README.md</code> et{' '}
          <code>ENDPOINTS.md</code> (référence API),{' '}
          <code>luminaa/README.md</code>.
        </li>
      </ol>
    </section>
  )
}
