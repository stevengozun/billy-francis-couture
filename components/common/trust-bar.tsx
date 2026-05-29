const ITEMS = [
  {
    title: "Free Shipping",
    sub: "On orders ₱500 and above",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <path d="M3 7h11v9H3z" />
        <path d="M14 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </svg>
    ),
  },
  {
    title: "79+ Happy Customers",
    sub: "Loved across the Philippines",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: "Cash on Delivery",
    sub: "Pay when your parcel arrives",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <path d="M3 7h18v12H3z" />
        <path d="M3 7 12 3l9 4" />
        <path d="M12 3v18" />
      </svg>
    ),
  },
  {
    title: "5.0 Star Rating",
    sub: "Handcrafted, every piece",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5">
        <path d="m12 3 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8L12 3z" />
      </svg>
    ),
  },
];

export function TrustBar() {
  return (
    <section className="trust" aria-label="Customer assurances">
      <div className="container-page grid grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-[14px] font-ui text-[13px] tracking-[0.04em] text-[var(--ink)]">
            <div className="trust-icn" aria-hidden="true">{item.icon}</div>
            <div>
              <strong className="font-medium">{item.title}</strong>
              <small className="block text-[var(--body)] text-[11.5px] tracking-[0.02em]">{item.sub}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
