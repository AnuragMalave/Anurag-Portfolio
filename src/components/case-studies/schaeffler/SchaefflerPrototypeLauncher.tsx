"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { SchaefflerPrototype } from "@/lib/schaeffler-prototype";
import styles from "./SchaefflerInteractivePrototypeSection.module.css";

function ExternalLinkIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3h6v6m0-6L11 13M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" /></svg>;
}

function InteractionIcon() {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10 9 13 9-6 1-3 6-4-16Zm-4-5L4 2m11 2 1-3M5 13l-4 1M8 5V1" /></svg>;
}

function PrototypeDialog({ prototype, onClose }: { prototype: SchaefflerPrototype; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [loadState, setLoadState] = useState<"loading" | "loaded" | "slow" | "error">("loading");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement;
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    const lenis = window.__lenis;
    const wasStopped = lenis?.isStopped ?? true;

    // Native modal dialog supplies focus containment and makes the page inert.
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenis?.stop();
    closeRef.current?.focus();

    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
      if (!wasStopped) lenis?.start();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setLoadState((current) => current === "loading" ? "slow" : current);
    }, 15000);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.prototypeDialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClose={(event) => { if (!event.currentTarget.open) onClose(); }}
      data-lenis-prevent="true"
    >
      <header className={styles.dialogHeader}>
        <h2 id={titleId}>Schaeffler AI MBD <span>Interactive Prototype</span></h2>
        <div className={styles.dialogActions}>
          <a href={prototype.url} target="_blank" rel="noopener noreferrer">Open in New Tab <ExternalLinkIcon /><span className={styles.srOnly}> (opens in a new tab)</span></a>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close prototype">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
            Close
          </button>
        </div>
      </header>
      <div className={styles.embedViewport} aria-busy={loadState === "loading" || loadState === "slow"}>
        <iframe
          className={styles.prototypeEmbed}
          src={prototype.embedUrl ?? undefined}
          title="Schaeffler AI MBD interactive Figma prototype"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoadState("loaded")}
          onError={() => setLoadState("error")}
        />
        {loadState !== "loaded" && (
          <div className={styles.embedStatus} role={loadState === "error" ? "alert" : "status"}>
            {loadState === "loading" && <progress aria-label="Loading Figma prototype" />}
            <p>{loadState === "loading" ? "Loading Figma prototype…" : loadState === "slow" ? "Figma is taking longer than expected. You can continue in a new tab." : "The embedded prototype couldn’t load. Open it in a new tab to check access."}</p>
            <a href={prototype.url} target="_blank" rel="noopener noreferrer">Open in New Tab <ExternalLinkIcon /><span className={styles.srOnly}> (opens in a new tab)</span></a>
          </div>
        )}
      </div>
      {/* Cross-origin sharing restrictions cannot reliably be detected by iframe
          events, so keep the original-link fallback available in every state. */}
      <p id={descriptionId} className={styles.dialogHint}>Use Tab to navigate. Press Escape or Close to return. If Figma cannot display the prototype here, use Open in New Tab.</p>
    </dialog>
  );
}

function LaunchControl({ prototype, onOpen, statusId, circular = false }: {
  prototype: SchaefflerPrototype | null;
  onOpen: () => void;
  statusId: string;
  circular?: boolean;
}) {
  const className = circular ? styles.interactionButton : styles.launchButton;
  const content = circular ? <><InteractionIcon /><span className={styles.srOnly}>Launch Interactive Prototype</span></> : <>Launch Interactive Prototype <ExternalLinkIcon /></>;

  if (!prototype) {
    return <button type="button" className={className} disabled aria-describedby={statusId}>{content}</button>;
  }
  if (prototype.embedUrl) {
    return <button type="button" className={className} onClick={onOpen} aria-haspopup="dialog">{content}</button>;
  }
  return <a className={className} href={prototype.url} target="_blank" rel="noopener noreferrer">{content}<span className={styles.srOnly}> (opens in a new tab)</span></a>;
}

export default function SchaefflerPrototypeLauncher({ prototype, children, compact = false }: {
  prototype: SchaefflerPrototype | null;
  children?: ReactNode;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const statusId = useId();

  if (compact && prototype) {
    if (!prototype.embedUrl) {
      return <a href={prototype.url} target="_blank" rel="noopener noreferrer">Open prototype ↗</a>;
    }
    return (
      <>
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">Open prototype ↗</button>
        {open && createPortal(<PrototypeDialog prototype={prototype} onClose={() => setOpen(false)} />, document.body)}
      </>
    );
  }

  return (
    <>
      <div className={styles.previewArea} data-sr="true" data-sr-delay="100">
        {children}
        <div className={styles.previewOverlay}>
          <LaunchControl prototype={prototype} onOpen={() => setOpen(true)} statusId={statusId} circular />
          <span className={styles.previewBadge}>Dashboard preview</span>
        </div>
      </div>
      <div className={styles.launchArea}>
        <LaunchControl prototype={prototype} onOpen={() => setOpen(true)} statusId={statusId} />
        {!prototype && <p id={statusId} className={styles.unavailableMessage}>Interactive prototype currently unavailable.</p>}
        {prototype?.embedUrl && <a className={styles.newTabLink} href={prototype.url} target="_blank" rel="noopener noreferrer">Open in New Tab <ExternalLinkIcon /><span className={styles.srOnly}> (opens in a new tab)</span></a>}
        <p className={styles.desktopRecommendation}>For the best experience, use a desktop or laptop.</p>
      </div>
      {open && prototype?.embedUrl && createPortal(<PrototypeDialog prototype={prototype} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
