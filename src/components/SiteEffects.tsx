"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SiteEffects() {
  const pathname = usePathname();

  // Apple-style inertial smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    if (window.location.hash) return;
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  // Scroll reveals
  useEffect(() => {
    const sr = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const d = el.dataset.srDelay || "0";
            el.style.setProperty("--sr-delay", `${d}ms`);
            el.classList.add("sr-visible");
            sr.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    const curtain = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("curtain-visible");
            curtain.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll("[data-sr]").forEach((el) => sr.observe(el));
    document.querySelectorAll("[data-curtain]").forEach((el) => curtain.observe(el));
    return () => {
      sr.disconnect();
      curtain.disconnect();
    };
  }, [pathname]);

  // Orange follow cursor
  useEffect(() => {
    const el = document.querySelector<HTMLDivElement>(".custom-cursor");
    const label = el?.querySelector("span");
    if (!el || !label || !window.matchMedia("(hover: hover)").matches) return;
    let x = -300,
      y = -300,
      cx = -300,
      cy = -300,
      visible = false,
      raf = 0;

    const update = () => {
      const t = document.elementFromPoint(x, y);
      const contact = t?.closest('[data-cursor="contact"]');
      const listing = !contact && t?.closest("#portfolio .portfolio-listing-image");
      if (contact) {
        if (label.innerHTML !== "Send me<br>a message") label.innerHTML = "Send me<br>a message";
        el.classList.remove("cursor--disabled");
        if (!visible) {
          el.classList.add("cursor--visible");
          visible = true;
        }
      } else if (listing) {
        const soon = !listing.closest(".portfolio-row--link");
        const text = soon ? "Coming soon" : "See more";
        if (label.textContent !== text) label.textContent = text;
        el.classList.toggle("cursor--disabled", soon);
        if (!visible) {
          el.classList.add("cursor--visible");
          visible = true;
        }
      } else if (visible) {
        el.classList.remove("cursor--visible");
        visible = false;
      }
    };
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      update();
    };
    const hide = () => {
      if (visible) {
        el.classList.remove("cursor--visible");
        visible = false;
      }
    };
    const loop = () => {
      cx += (x - cx) * 0.1;
      cy += (y - cy) * 0.1;
      el.style.left = cx + "px";
      el.style.top = cy + "px";
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("mouseleave", hide);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", update);
      document.removeEventListener("mouseleave", hide);
    };
  }, [pathname]);

  // Hide nav on scroll down, reveal on scroll up
  useEffect(() => {
    const nav = document.querySelector("nav.site-nav");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) nav?.classList.remove("nav--hidden");
      else if (y > last + 2) nav?.classList.add("nav--hidden");
      else if (y < last - 2) nav?.classList.remove("nav--hidden");
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <span />
    </div>
  );
}
