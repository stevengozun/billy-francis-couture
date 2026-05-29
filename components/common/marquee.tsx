export function Marquee() {
  const line = (
    <span>
      Handcrafted veils <span className="star">✦</span> Silk scarves{" "}
      <span className="star">✦</span> Filipiniana sleeves{" "}
      <span className="star">✦</span> Cathedral lengths{" "}
      <span className="star">✦</span> Made in the Philippines{" "}
      <span className="star">✦</span>
    </span>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {line}
        {line}
      </div>
    </div>
  );
}
