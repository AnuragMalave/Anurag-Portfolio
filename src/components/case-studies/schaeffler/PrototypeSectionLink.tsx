"use client";

import type { MouseEvent, ReactNode } from "react";

export default function PrototypeSectionLink({ className, children }: { className: string; children: ReactNode }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById("interactive-prototype");
    if (!target) return;

    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector<HTMLElement>("nav.site-nav");
    const offset = (header?.getBoundingClientRect().height ?? 68) + 16;
    if (window.location.hash !== "#interactive-prototype") {
      history.pushState(null, "", "#interactive-prototype");
    }

    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -offset, ...(reducedMotion ? { immediate: true } : { duration: 1.25 }) });
    } else {
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - offset, behavior: reducedMotion ? "auto" : "smooth" });
    }
    target.focus({ preventScroll: true });
  };

  return <a href="#interactive-prototype" className={className} onClick={handleClick}>{children}</a>;
}
