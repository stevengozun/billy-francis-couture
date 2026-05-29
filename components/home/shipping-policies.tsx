const POLICIES = [
  {
    title: "Free shipping",
    body: "On every order over ₱500 — guaranteed delivery in 2 to 3 days, anywhere in the Philippines.",
    small: "May 19 – 21 estimate",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <path d="M3 7h11v9H3z" />
        <path d="M14 10h4l3 3v3h-7" />
      </svg>
    ),
  },
  {
    title: "Flexible payments",
    body: "Pay your way at checkout — every major method accepted, securely processed in pesos.",
    small: "Debit/Credit · GCash · Maya · Bank Account",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    title: "Buyer protection",
    body: "Late shipment? We send a ₱50 coupon. Damaged in transit? Fully covered. Free 6-day returns.",
    small: "Promise · In writing",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <path d="M12 3 4 7v6c0 4.5 3.5 7.5 8 8 4.5-.5 8-3.5 8-8V7l-8-4z" />
      </svg>
    ),
  },
];

export function ShippingPolicies() {
  return (
    <section className="bg-[var(--ivory)] py-[clamp(72px,10vw,120px)]" id="shipping">
      <div className="container-page">
        <header className="mb-14">
          <div className="sec-eyebrow">
            <span className="num">06 / Promises</span>
            <hr />
          </div>
          <h2 className="sec-title">Shipping &amp; <em>care.</em></h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POLICIES.map((p) => (
            <article key={p.title} className="policy">
              <div className="policy-ico" aria-hidden="true">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <small>{p.small}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
