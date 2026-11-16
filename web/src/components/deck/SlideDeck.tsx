"use client";
import { Children, isValidElement, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactElement, ReactNode } from "react";
import styles from "./SlideDeck.module.css";

/**
 * Replaces the original <deck-stage> web component (presentation mode only; the
 * thumbnail/editing rail is not ported): a fixed-size canvas scaled to fit the
 * viewport and letterboxed, keyboard + tap navigation, a fading slide counter,
 * a `#N` deep link kept in sync, speaker notes, and one slide per page in print.
 */

type SlideProps = {
  /** Short label, e.g. "Title" (data-label in the original). */
  label: string;
  /** Screen label, e.g. "01 Title" (data-screen-label). */
  screenLabel?: string;
  /** data-speaker-notes */
  notes?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

/** One slide. Must be a direct child of <SlideDeck>. Content is laid out in design px. */
export function Slide({ label, screenLabel, style, children }: SlideProps) {
  return (
    <section className={styles.slide} aria-label={label} data-screen-label={screenLabel} style={style}>
      {children}
    </section>
  );
}

const OVERLAY_HIDE_MS = 1800;
const INTERACTIVE_SEL = "a[href], button, input, select, textarea, summary, label, [role='button'], [tabindex]:not([tabindex^='-'])";
const DECK_EVENT = "hary-deck-change";

/* The URL hash (#N, 1-indexed) is the single source of truth for the current slide. */
function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  window.addEventListener(DECK_EVENT, cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(DECK_EVENT, cb);
  };
}
function readHash(): number {
  const m = window.location.hash.match(/^#(\d+)$/);
  return m ? parseInt(m[1], 10) - 1 : 0;
}

export function SlideDeck({ width = 1920, height = 1080, background = "#171A19", children }: {
  width?: number;
  height?: number;
  /** Letterbox colour around the scaled canvas. */
  background?: string;
  children: ReactNode;
}) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<SlideProps>[];
  const count = slides.length;
  const rawIndex = useSyncExternalStore(subscribeHash, readHash, () => 0);
  const index = Math.max(0, Math.min(count - 1, rawIndex));

  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [overlay, setOverlay] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinned = useRef(false);

  const flash = useCallback(() => {
    setOverlay(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!pinned.current) setOverlay(false);
    }, OVERLAY_HIDE_MS);
  }, [setOverlay]);

  const go = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(count - 1, i));
      if (clamped !== readHash() || window.location.hash !== `#${clamped + 1}`) {
        window.history.replaceState(window.history.state, "", `#${clamped + 1}`);
        window.dispatchEvent(new Event(DECK_EVENT));
      }
      flash();
    },
    [count, flash],
  );
  const advance = useCallback((d: number) => go(Math.max(0, Math.min(count - 1, readHash())) + d), [count, go]);

  // Fit the canvas to the viewport (ResizeObserver fires once on observe).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / width, el.clientHeight / height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, height]);

  // Keyboard navigation.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      let handled = true;
      if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown" || k === " " || k === "Spacebar") advance(1);
      else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") advance(-1);
      else if (k === "Home" || k === "r" || k === "R") go(0);
      else if (k === "End") go(count - 1);
      else if (/^[0-9]$/.test(k)) {
        const n = k === "0" ? 9 : parseInt(k, 10) - 1;
        if (n < count) go(n);
      } else if (k === "n" || k === "N") setNotesOpen((v) => !v);
      else handled = false;
      if (handled) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, go, count]);

  useEffect(() => () => { if (hideTimer.current) clearTimeout(hideTimer.current); }, []);

  // Touch: tap the left/right half of the stage to go back/forward.
  const onStageClick = (e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: fine)").matches) return;
    if ((e.target as HTMLElement).closest(INTERACTIVE_SEL)) return;
    advance(e.clientX < window.innerWidth / 2 ? -1 : 1);
  };

  const current = slides[index];
  const notes = current?.props.notes;

  return (
    <div className={styles.host} style={{ background }} onMouseMove={flash}>
      <style>{`@page { size: ${width}px ${height}px; margin: 0; }`}</style>
      <div ref={stageRef} className={styles.stage} onClick={onStageClick}>
        <div
          className={styles.canvas}
          style={{
            width,
            height,
            transform: `scale(${scale ?? 1})`,
            visibility: scale === null ? "hidden" : undefined,
            ["--deck-w" as string]: `${width}px`,
            ["--deck-h" as string]: `${height}px`,
          }}
        >
          {slides.map((s, i) => (
            <div key={i} className={styles.slot} data-active={i === index ? "" : undefined} aria-hidden={i === index ? undefined : true} inert={i !== index}>
              {s}
            </div>
          ))}
        </div>
      </div>

      <div
        className={styles.overlay}
        data-visible={overlay ? "" : undefined}
        role="toolbar"
        aria-label="Deck controls"
        onMouseEnter={() => { pinned.current = true; setOverlay(true); }}
        onMouseLeave={() => { pinned.current = false; flash(); }}
        onFocus={() => { pinned.current = true; setOverlay(true); }}
        onBlur={() => { pinned.current = false; flash(); }}
      >
        <button type="button" className={styles.btn} aria-label="Previous slide" title="Previous (←)" onClick={() => advance(-1)}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 3L5 8l5 5" /></svg>
        </button>
        <span className={styles.count} aria-live="polite">
          <span>{index + 1}</span><span className={styles.sep}>/</span><span className={styles.total}>{count}</span>
        </span>
        <button type="button" className={styles.btn} aria-label="Next slide" title="Next (→)" onClick={() => advance(1)}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 3l5 5-5 5" /></svg>
        </button>
        <span className={styles.divider} />
        <button type="button" className={`${styles.btn} ${styles.text}`} aria-label="Reset to first slide" title="Reset (R)" onClick={() => go(0)}>
          Reset<span className={styles.kbd}>R</span>
        </button>
        <button type="button" className={`${styles.btn} ${styles.text}`} aria-pressed={notesOpen} title="Speaker notes (N)" onClick={() => setNotesOpen((v) => !v)}>
          Notes<span className={styles.kbd}>N</span>
        </button>
        <button type="button" className={`${styles.btn} ${styles.text}`} title="Print one slide per page" onClick={() => window.print()}>
          Print
        </button>
      </div>

      {notesOpen && (
        <aside className={styles.notes} aria-label="Speaker notes">
          <div className={styles.notesHead}>
            <span>Speaker notes · {current?.props.screenLabel ?? `${index + 1} ${current?.props.label ?? ""}`}</span>
            <button type="button" className={styles.btn} aria-label="Close speaker notes" onClick={() => setNotesOpen(false)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M4 4l8 8M12 4l-8 8" /></svg>
            </button>
          </div>
          <p>{notes || "No notes for this slide."}</p>
        </aside>
      )}
    </div>
  );
}
