"use client";
import { useId, useState } from "react";
import styles from "./InteractiveChecklist.module.css";

/**
 * Ruled checklist (1.2pt Charcoal top rule, 0.5pt Stone row rules) whose 3.6 mm boxes are
 * real checkboxes. Ticks are kept for the session only; they print as ticked/empty boxes.
 */
export function InteractiveChecklist({ items, padding = "2.1mm 0", fontSize = "9.3pt", lineHeight = 1.4, label }: {
  items: string[];
  padding?: string;
  fontSize?: string;
  lineHeight?: number;
  /** accessible name of the list */
  label?: string;
}) {
  const id = useId();
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((c, i) => (
        <li key={i} className={styles.row} style={{ padding, fontSize, lineHeight }}>
          <input
            id={`${id}-${i}`}
            type="checkbox"
            className={styles.box}
            checked={checked[i] ?? false}
            onChange={(e) => setChecked((prev) => prev.map((v, j) => (j === i ? e.target.checked : v)))}
          />
          <label htmlFor={`${id}-${i}`} className={styles.text}>{c}</label>
        </li>
      ))}
    </ul>
  );
}
