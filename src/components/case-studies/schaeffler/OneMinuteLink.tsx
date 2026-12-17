"use client";

import type { MouseEvent, ReactNode } from "react";

export default function OneMinuteLink({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("one-minute-version");
    if (!target) return;

    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    history.pushState(null, "", "#one-minute-version");

    if (window.__lenis) {
      window.__lenis.scrollTo(target, reducedMotion ? { immediate: true } : { duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }

    target.focus({ preventScroll: true });
  };

  return (
    <a href="#one-minute-version" className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
