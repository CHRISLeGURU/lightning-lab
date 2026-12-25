const MARQUEE_ITEMS = [
  'Transactions instantanées',
  'Lightning Network',
  'Frais quasi nuls',
  'Invoices BOLT11',
  'Sans intermédiaire',
  'Projet éducatif',
]

export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <span key={copy} aria-hidden={copy === 1}>
            {MARQUEE_ITEMS.map((item) => (
              <span key={item}>{item} ✦</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
