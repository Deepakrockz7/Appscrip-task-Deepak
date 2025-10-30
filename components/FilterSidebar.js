"use client";

import { useState } from "react";
import styles from "../styles/Filter-sidebar.module.css";

// Demo data (add/rename as you wish)
const IDEAL_FOR = [
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Baby & Kids" },
];

const SUITABLE_FOR = [
  { id: "casual", label: "Casual" },
  { id: "formal", label: "Formal" },
];

const RAW_MATERIALS = [
  { id: "wool", label: "Wool" },
  { id: "silk", label: "Silk" },
];

const PATTERN = [
  { id: "printed", label: "Printed" },
  { id: "solid", label: "Solid" },
];

export default function FilterSidebar() {
  // show/hide entire sidebar content
  const [visible, setVisible] = useState(true);

  // open/close states per section
  const [open, setOpen] = useState({
    ideal: true,        // open by default
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitable: false,
    raw: false,
    pattern: false,
  });

  const toggleOpen = (key) => setOpen((s) => ({ ...s, [key]: !s[key] }));

  // simple checkbox state (for demo)
  const [checks, setChecks] = useState({
    customizable: false,
    men: false, women: false, kids: false,
    casual: false, formal: false,
    wool: false, silk: false,
    printed: false, solid: false,
  });

  const toggleCheck = (key) => setChecks((s) => ({ ...s, [key]: !s[key] }));

  const unselect = (ids) =>
    setChecks((s) => {
      const next = { ...s };
      ids.forEach((id) => (next[id] = false));
      return next;
    });

  return (
    <aside
      className={`${styles.sidebar} ${!visible ? styles.collapsed : ""}`}
      aria-label="Filters"
    >
      {/* Top row */}
      <div className={styles.topRow}>
        <span className={styles.count}>3425 ITEMS</span>
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={() => setVisible((v) => !v)}
          aria-expanded={visible}
        >
          <span className={styles.leftCaret}>{visible ? "‹" : "›"}</span>
          {visible ? "HIDE FILTER" : "SHOW FILTER"}
        </button>
      </div>

      {/* Collapsible content */}
      <div className={styles.content} aria-hidden={!visible}>
        <div className={styles.rule} />

        {/* CUSTOMIZBLE */}
        <label className={`${styles.row} ${styles.boldRow}`}>
          <input
            type="checkbox"
            className={styles.squareCheck}
            checked={checks.customizable}
            onChange={() => toggleCheck("customizable")}
          />
          <span className={styles.boldText}>CUSTOMIZBLE</span>
        </label>

        {/* Sections */}
        <Section
          title="IDEAL FOR"
          open={open.ideal}
          onToggle={() => toggleOpen("ideal")}
        >
          <div className={styles.metaRow}>
            <span className={styles.allText}>All</span>
            <button
              type="button"
              className={styles.unselectBtn}
              onClick={() => unselect(IDEAL_FOR.map((o) => o.id))}
            >
              Unselect all
            </button>
          </div>
          <div className={styles.options}>
            {IDEAL_FOR.map((o) => (
              <label key={o.id} className={styles.option}>
                <input
                  type="checkbox"
                  className={styles.smallCheck}
                  checked={!!checks[o.id]}
                  onChange={() => toggleCheck(o.id)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </Section>

        <Section
          title="OCCASION"
          open={open.occasion}
          onToggle={() => toggleOpen("occasion")}
        >
          <span className={styles.allText}>All</span>
        </Section>

        <Section
          title="WORK"
          open={open.work}
          onToggle={() => toggleOpen("work")}
        >
          <span className={styles.allText}>All</span>
        </Section>

        <Section
          title="FABRIC"
          open={open.fabric}
          onToggle={() => toggleOpen("fabric")}
        >
          <span className={styles.allText}>All</span>
        </Section>

        <Section
          title="SEGMENT"
          open={open.segment}
          onToggle={() => toggleOpen("segment")}
        >
          <span className={styles.allText}>All</span>
        </Section>

        <Section
          title="SUITABLE FOR"
          open={open.suitable}
          onToggle={() => toggleOpen("suitable")}
        >
          <div className={styles.metaRow}>
            <span className={styles.allText}>All</span>
            <button
              type="button"
              className={styles.unselectBtn}
              onClick={() => unselect(SUITABLE_FOR.map((o) => o.id))}
            >
              Unselect all
            </button>
          </div>
          <div className={styles.options}>
            {SUITABLE_FOR.map((o) => (
              <label key={o.id} className={styles.option}>
                <input
                  type="checkbox"
                  className={styles.smallCheck}
                  checked={!!checks[o.id]}
                  onChange={() => toggleCheck(o.id)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </Section>

        <Section
          title="RAW MATERIALS"
          open={open.raw}
          onToggle={() => toggleOpen("raw")}
        >
          <div className={styles.metaRow}>
            <span className={styles.allText}>All</span>
            <button
              type="button"
              className={styles.unselectBtn}
              onClick={() => unselect(RAW_MATERIALS.map((o) => o.id))}
            >
              Unselect all
            </button>
          </div>
          <div className={styles.options}>
            {RAW_MATERIALS.map((o) => (
              <label key={o.id} className={styles.option}>
                <input
                  type="checkbox"
                  className={styles.smallCheck}
                  checked={!!checks[o.id]}
                  onChange={() => toggleCheck(o.id)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </Section>

        <Section
          title="PATTERN"
          open={open.pattern}
          onToggle={() => toggleOpen("pattern")}
        >
          <div className={styles.metaRow}>
            <span className={styles.allText}>All</span>
            <button
              type="button"
              className={styles.unselectBtn}
              onClick={() => unselect(PATTERN.map((o) => o.id))}
            >
              Unselect all
            </button>
          </div>
          <div className={styles.options}>
            {PATTERN.map((o) => (
              <label key={o.id} className={styles.option}>
                <input
                  type="checkbox"
                  className={styles.smallCheck}
                  checked={!!checks[o.id]}
                  onChange={() => toggleCheck(o.id)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </Section>
      </div>
    </aside>
  );
}

/** Reusable section wrapper */
function Section({ title, open, onToggle, children }) {
  return (
    <div className={styles.section}>
      <button
        type="button"
        className={styles.sectionHeader}
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className={styles.sectionTitle}>{title}</span>
        <span className={`${styles.chev} ${open ? styles.chevOpen : ""}`} />
      </button>
      {open && <div className={styles.sectionBody}>{children}</div>}
    </div>
  );
}
