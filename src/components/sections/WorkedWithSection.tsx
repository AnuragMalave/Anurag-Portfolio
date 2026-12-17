import { clients } from "@/lib/projects";

const small: React.CSSProperties = {
  fontSize: 15,
  fontWeight: 500,
  lineHeight: 1.5,
  letterSpacing: "-0.3px",
  color: "#030712",
  margin: 0,
};

export default function WorkedWithSection() {
  return (
      <section className="clients-section" style={{ background: "white", paddingBottom: "clamp(48px, 8vw, 120px)", overflow: "hidden" }}>
        <div className="clients-section-inner">
          <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "clamp(80px, 8vw, 120px)" }}>
            <p data-sr="true" data-sr-delay="0" style={small}>
              Worked with
            </p>
            <div data-sr="true" data-sr-delay="100" className="clients-grid" style={{ display: "flex", flexWrap: "wrap" }}>
              {clients.map((c) => (
                <div
                  key={c.name}
                  className="clients-cell"
                  style={{ height: 120, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/assets/clients/${c.file}`}
                    alt={c.name}
                    loading="lazy"
                    height={80}
                    style={{ height: 80, width: "auto", maxWidth: "75%", objectFit: "contain", filter: "grayscale(1)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div data-sr="true" data-sr-delay="100" className="clients-marquee">
          <div className="clients-marquee-track">
            {[...clients, ...clients, ...clients].map((c, i) => (
              <div className="clients-marquee-item" key={`${c.name}-${i}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/assets/clients/${c.file}`}
                  alt={c.name}
                  loading="lazy"
                  height={92}
                  style={{ height: 92, width: "auto", objectFit: "contain", filter: "grayscale(1)" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
