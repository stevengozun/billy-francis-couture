export function About() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] text-[#EAE4DA] py-[clamp(80px,12vw,140px)]" id="about">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(40% 30% at 12% 20%, rgba(201,168,124,0.18), transparent 70%), radial-gradient(40% 30% at 90% 80%, rgba(212,144,154,0.10), transparent 70%)",
        }}
      />
      <div className="container-page relative grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-20 items-center">
        <div>
          <div className="sec-eyebrow">
            <span className="num" style={{ color: "var(--gold)" }}>05 / Our Story</span>
            <hr style={{ borderColor: "var(--gold)" }} />
          </div>
          <h2 className="font-display italic text-[clamp(40px,5.4vw,68px)] text-white leading-[1.02] mb-6">
            A small house, <em>made by hand.</em>
          </h2>
          <p className="max-w-[520px] text-[#C7C0B4]">
            Billy Francis Couture is a small, passionate Philippine workshop making handcrafted fashion accessories and considered lifestyle finds. Our signature handmade veils are sewn one by one — from a plain ribbon to a full cathedral length — and our scarves quietly find their way around handbags and into hair across the country.
          </p>
          <p className="max-w-[520px] text-[#C7C0B4] mt-3">
            Whether you&apos;re dressing up for a once-in-a-lifetime moment or adding a little couture to your Tuesday, there&apos;s something here made just for you.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-10 pt-7 border-t border-white/10">
            {[
              ["79", "Pieces sold"],
              ["12", "Shipping coupons"],
              ["5.0", "Customer rating"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display italic text-white text-[clamp(40px,4.8vw,56px)] leading-none">{n}</div>
                <div className="font-ui text-[11px] tracking-[0.22em] uppercase text-[var(--gold)] mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-white/10 rounded-[14px] p-9 bg-white/[0.02] backdrop-blur-md">
          <span className="block font-display italic text-[88px] text-[var(--gold)] leading-[0.5] -mb-2">&ldquo;</span>
          <div className="font-display italic text-[clamp(22px,2.4vw,30px)] leading-snug text-[#F5EFE2] mb-6">
            My veil arrived wrapped in tissue, tied with a tiny gold ribbon. It felt like opening a letter, not a parcel.
          </div>
          <div className="flex items-center gap-3 font-ui text-[12px] text-[#C7C0B4] tracking-[0.06em]">
            <div
              className="w-10 h-10 rounded-full border border-white/20"
              style={{ background: "linear-gradient(135deg, #C9A87C, #D4909A)" }}
              aria-hidden="true"
            />
            <div>
              <div className="text-white tracking-[0.04em]">Mariane R.</div>
              <div className="text-[#9C9685] text-[11px] tracking-[0.18em] uppercase">Cathedral veil · QC</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
