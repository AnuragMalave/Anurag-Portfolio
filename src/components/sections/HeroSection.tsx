"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import styles from "./HeroSection.module.css";

const words = ["data", "workflows", "ideas"];
const slides = [
  "/assets/hero-data.svg",
  "/assets/schaeffler-mbd-mockup-4k.png",
  "/assets/hero-ideas.svg",
];

export default function HeroSection() {
  const [ready, setReady] = useState(false);
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [started, setStarted] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const start = setTimeout(() => {
      setStarted(true);
      timer.current = setInterval(() => {
        setIdx((cur) => {
          setPrev(cur);
          return (cur + 1) % slides.length;
        });
      }, 3800);
    }, 2600);
    return () => {
      clearTimeout(start);
      if (timer.current) clearInterval(timer.current);
    };
  }, [ready]);

  return (
    <section
      id="hero"
      className={`${styles.section}${ready ? ` ${styles.ready}` : ""}`}
    >
      <div className={styles.container}>
        <h1 className={styles.heading}>
          <span className={styles.line}>
            <span className={`${styles.lineInner} ${styles.mutedLine}`}>
              Messy is
            </span>
          </span>
          <span className={styles.line}>
            <span className={`${styles.lineInner} ${styles.mutedLine} ${styles.secondLine}`}>
              where I start.
            </span>
          </span>
          <span className={`${styles.line} ${styles.nowrap}`}>
            <span className={`${styles.lineInner} ${styles.thirdLine}`}>
              I turn{" "}
              <span className={styles.wordWindow}>
                <span
                  aria-hidden="true"
                  className={styles.wordSizer}
                >
                  workflows
                </span>
                {prev !== null && (
                  <span
                    key={`p-${prev}-${idx}`}
                    aria-hidden="true"
                    className={`${styles.word} ${styles.wordExit}`}
                  >
                    {words[prev % words.length]}
                  </span>
                )}
                <span
                  key={`c-${idx}`}
                  className={`${styles.word}${started && prev !== null ? ` ${styles.wordEnter}` : ""}`}
                >
                  {words[idx % words.length]}
                </span>
              </span>
            </span>
          </span>

          <span className={styles.mediaFrame}>
            <span className={styles.mediaWrap}>
              {prev !== null && (
                <span
                  key={`s-out-${prev}-${idx}`}
                  className={`${styles.slide} ${styles.slideExit}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slides[prev % slides.length]}
                    alt=""
                    className={`${styles.image}${prev % slides.length === 1 ? ` ${styles.workflowImage}` : ""}`}
                  />
                </span>
              )}
              <span
                key={`s-in-${idx}`}
                className={`${styles.slide} ${styles.slideCurrent}${prev !== null ? ` ${styles.slideEnter}` : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={slides[idx % slides.length]}
                  alt={`Sample ${words[idx % words.length]} interface preview`}
                  className={`${styles.image}${idx % slides.length === 1 ? ` ${styles.workflowImage}` : ""}`}
                />
              </span>
            </span>
          </span>

          <span className={styles.line}>
            <span className={`${styles.lineInner} ${styles.lastLine}`}>
              into simple products.
            </span>
          </span>
        </h1>

        <div className={styles.stats}>
          {[
            ["Experience", profile.experience],
            ["AI-based projects", "Human-in-the-loop"],
            ["Designation", profile.role],
          ].map(([k, v]) => (
            <div className={styles.statColumn} key={k}>
              <span className={styles.statLabel}>{k}</span>
              <span className={styles.statValue}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
