"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { profile } from "@/lib/profile";

const contactHref = profile.email ? `mailto:${profile.email}` : "/#contact";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#portfolio", label: "Work" },
];

export default function Nav() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const onWork = pathname.startsWith("/work/");

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    const id = href.split("#")[1];
    setOpen(false);
    if (pathname === "/" && id) {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        window.__lenis?.start();
        window.__lenis?.scrollTo(target, { offset: -68, duration: 1.6 });
        history.replaceState(null, "", `/#${id}`);
      }
    } else if (id) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <>
      <nav className="site-nav">
        <Link href="/" className="flex items-center gap-2.5" style={{ textDecoration: "none" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={`${profile.name} placeholder profile icon`}
            width={38}
            height={38}
            className="rounded-full object-cover"
            style={{ width: 38, height: 38 }}
          />
          <span
            className="nav-text"
            style={{ display: "inline-block", minWidth: 120 }}
          >
            {profile.name}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {onWork ? (
            <Link href="/" className="nav-link nav-text">
              <span className="nav-back-arrow">←</span> Back
            </Link>
          ) : null}
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="nav-link nav-text">
              <span className="nav-link-plus">+</span> {l.label}
            </a>
          ))}
        </div>

        <a href={contactHref} onClick={(e) => go(e, contactHref)} className="nav-link nav-text hidden md:block">
          <span className="nav-link-plus">+</span> Get in touch
        </a>

        <button
          className="md:hidden nav-text"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          + Menu
        </button>
      </nav>

      <div className={`menu-overlay${open ? " open" : ""}`} aria-hidden={!open}>
        <div
          style={{
            height: 68,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5"
            style={{ textDecoration: "none" }}
            onClick={() => setOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt={`${profile.name} placeholder profile icon`}
              width={38}
              height={38}
              className="rounded-full object-cover"
              style={{ width: 38, height: 38 }}
            />
            <span className="nav-text">{profile.name}</span>
          </Link>
          <button
            className="nav-text"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            + Close
          </button>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          {[...links, { href: contactHref, label: "Get in touch" }].map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => (l.href.startsWith("mailto") ? setOpen(false) : go(e, l.href))}
              className="nav-link menu-item"
              style={
                {
                  "--i": i,
                  color: "#030712",
                  textDecoration: "none",
                  fontSize: "clamp(2.5rem, 12vw, 5rem)",
                  fontWeight: 500,
                  lineHeight: 1.1,
                  letterSpacing: "-0.045em",
                  display: "block",
                } as React.CSSProperties
              }
            >
              <span className="nav-link-plus">+</span> {l.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
