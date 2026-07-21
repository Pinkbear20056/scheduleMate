import { useState } from "react";
import { getTone } from "../utils/color.js";
import { DAY_LABELS } from "../utils/time.js";

// centered overlay showing a block's details, with a memo editor and delete
const BlockDetailModal = ({ block, type, sameCourseCount = 1, onSave, onDelete, onClose }) => {
  const [memo, setMemo] = useState((type === "course" ? block.memo : block.content) || "");
  const [applyAll, setApplyAll] = useState(true);
  const tone = getTone(block, type);
  const title = type === "course" ? block.course : block.title;
  const showApplyAll = type === "course" && sameCourseCount > 1;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--color-scrim)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 100,
      }}
    >
      <div
        className="card"
        onClick={(e) => e.stopPropagation()}
        style={{ width: "min(400px, 90vw)" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "4px",
              backgroundColor: `var(--${tone}-block, var(--${tone}))`,
              border: `1px solid var(--${tone}-accent)`,
              flexShrink: 0,
            }}
          />
          <strong style={{ fontFamily: "var(--font-heading)" }}>{title}</strong>
        </div>

        <p style={{ margin: "8px 0", fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>
          {block.day ? `${DAY_LABELS[block.day]} ${block.startTime}~${block.endTime}` : "Online / No set time"}
          {type === "course" && (block.room || block.professor)
            ? ` · ${[block.room, block.professor].filter(Boolean).join(" · ")}`
            : ""}
        </p>

        <textarea
          className="input"
          rows={3}
          placeholder="Memo"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          style={{ resize: "vertical", border: "1px solid var(--color-border-input)", borderRadius: "8px" }}
        />

        {showApplyAll && (
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "10px",
              fontSize: "0.85rem",
              color: "var(--color-ink-muted)",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={applyAll}
              onChange={(e) => setApplyAll(e.target.checked)}
              style={{ accentColor: "var(--lavender-accent)", width: "15px", height: "15px" }}
            />
            Apply memo to all {sameCourseCount} blocks of this course
          </label>
        )}

        <div style={{ display: "flex", gap: "10px", marginTop: "14px", justifyContent: "flex-end" }}>
          <button
            className="btn"
            style={{ "--hl-color": "var(--pink)" }}
            onClick={onDelete}
          >
            {type === "course" ? "Delete course" : "Delete"}
          </button>
          <button className="btn" style={{ "--hl-color": "var(--yellow)" }} onClick={onClose}>
            Close
          </button>
          <button className="btn" onClick={() => onSave(memo, showApplyAll && applyAll)}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlockDetailModal;
