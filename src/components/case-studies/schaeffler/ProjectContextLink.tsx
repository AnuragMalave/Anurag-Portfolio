"use client";

import type { MouseEvent, ReactNode } from "react";

export default function ProjectContextLink({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("project-context");
    if (!target) return;

    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    history.pushState(null, "", "#project-context");

    if (window.__lenis) {
      window.__lenis.scrollTo(target, reducedMotion ? { immediate: true } : { duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }

    target.focus({ preventScroll: true });
  };

  return (
    <a
      href="#project-context"
      className={className}
      data-sr="true"
      data-sr-delay="100"
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
