export function UnitsSection() {
  return (
    <section className="about-section">
      <h2>Les unités : sats, BTC et msats</h2>
      <p className="about-text">
        Sur Lightning, les montants ne s'expriment pas en bitcoins mais en
        fractions de satoshi. Le <strong>satoshi (sat)</strong> est déjà la
        plus petite unité couramment utilisée sur Bitcoin ; Lightning descend
        encore plus bas avec le <strong>millisatoshi (msat)</strong>, un
        millième de satoshi (1 sat = 1 000 msats), ce qui permet de
        gérer les micropaiements et les frais de routage avec précision. Les
        factures BOLT11 peuvent indifféremment afficher l'un ou l'autre de
        ces montants.
      </p>
      <div className="about-units">
        <table>
          <thead>
            <tr>
              <th>Sats</th>
              <th>BTC</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>0.00000001</td>
            </tr>
            <tr>
              <td>1 000</td>
              <td>0.00001</td>
            </tr>
            <tr>
              <td>100 000</td>
              <td>0.001</td>
            </tr>
            <tr className="about-units-total">
              <td>100 000 000</td>
              <td>1</td>
            </tr>
          </tbody>
        </table>
        <p className="about-units-note">
          1 BTC = 100 000 000 sats · 1 sat = 1 000 msats
        </p>
      </div>
    </section>
  )
}
