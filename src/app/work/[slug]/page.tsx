import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/lib/projects";
import { profile } from "@/lib/profile";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return { title: `${cs.title.join(" ")} — ${profile.name}`, description: cs.intro[0].slice(0, 160) };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();
  const next = caseStudies.find((c) => c.slug === cs.next)!;

  return (
    <div className="cs-page">
      <div className="cs-wrap" style={{ paddingTop: "calc(68px + clamp(48px, 8vw, 120px))" }}>
        <h1 className="cs-title">
          {cs.title.map((line, i) => (
            <span className="hero-line" key={line}>
              <span
                style={{
                  display: "block",
                  animation: `hero-word-in 1.3s var(--ease-out) ${0.1 + i * 0.1}s both`,
                }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div data-sr="true" data-sr-delay="200" className="cs-details">
          {[
            ["Client", cs.client],
            ["Industry", cs.industry],
            ["Year", cs.year],
            ["Services", cs.services],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="cs-detail-label">{k}</div>
              <div className="cs-detail-value">{v}</div>
            </div>
          ))}
        </div>

        <div data-curtain="true" style={{ ["--curtain-bg" as string]: "#1a1a1a", marginTop: "4rem", borderRadius: 6 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cs.cover} alt={cs.title.join(" ")} className="cs-img" />
        </div>

        <div data-sr="true" style={{ marginTop: "5rem" }}>
          {cs.intro.map((t) => (
            <p className="cs-intro-text" key={t} style={{ marginBottom: "1.5rem" }}>
              {t}
            </p>
          ))}
        </div>

        {cs.blocks.map((b, i) => {
          switch (b.type) {
            case "text":
              return (
                <div data-sr="true" className="cs-block" key={i}>
                  <h4>{b.heading}</h4>
                  <div>
                    {b.body.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </div>
              );
            case "images":
              return (
                <div className="cs-img-grid" key={i}>
                  {b.images.map((src) => (
                    <div key={src} data-curtain="true" style={{ ["--curtain-bg" as string]: "#1a1a1a", borderRadius: 6 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="Project screen" className="cs-img" loading="lazy" />
                    </div>
                  ))}
                </div>
              );
            case "phones":
              return (
                <div className="cs-phones" key={i}>
                  {b.images.map((src, j) => (
                    <div
                      key={src}
                      data-sr="true"
                      data-sr-delay={String(j * 120)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="App screen" className="cs-img" loading="lazy" />
                    </div>
                  ))}
                </div>
              );
            case "features":
              return (
                <div key={i} style={{ marginTop: "4rem" }}>
                  {b.items.map((f) => (
                    <div data-sr="true" className="cs-feature" key={f.n}>
                      <span style={{ color: "#909090", fontSize: 13 }}>{f.n}</span>
                      <h3 style={{ fontSize: "1.5rem", fontWeight: 500, letterSpacing: "-0.03em", color: "#fff" }}>{f.title}</h3>
                      <p style={{ color: "#909090", lineHeight: 1.6 }}>{f.body}</p>
                    </div>
                  ))}
                </div>
              );
            case "stats":
              return (
                <div data-sr="true" className="cs-stats" key={i}>
                  {b.items.map((s) => (
                    <div className="cs-stat" key={s.v}>
                      <b>{s.v}</b>
                      <span>{s.l}</span>
                    </div>
                  ))}
                </div>
              );
            case "source":
              return (
                <p key={i} data-sr="true" style={{ color: "#909090", fontSize: 13, marginTop: "1.5rem" }}>
                  {b.text}
                </p>
              );
          }
        })}
      </div>

      <Link href={`/work/${next.slug}`} className="cs-next" data-sr="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={next.cover} alt="" />
        <div className="cs-next-content">
          <span style={{ display: "block", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: 12 }}>
            Next project
          </span>
          <span style={{ display: "block", fontSize: "clamp(1.5rem, 2.5vw, 2.5rem)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1.05, maxWidth: 900 }}>
            {next.title.join(" ")}
          </span>
        </div>
      </Link>
    </div>
  );
}
