import { getTone } from "../utils/color.js";

// type: "course" | "custom"
const ScheduleBlock = ({ block, type, style, readOnly, onClick }) => {
  const tone = getTone(block, type);

  return (
    <div
      onClick={readOnly ? undefined : onClick}
      style={{
        ...style,
        backgroundColor: `var(--${tone}-block, var(--${tone}))`,
        borderRadius: "10px",
        padding: "4px 8px",
        margin: "1px",
        overflow: "hidden",
        fontSize: "0.75rem",
        lineHeight: 1.25,
        cursor: readOnly ? "default" : "pointer",
      }}
    >
      <div style={{ fontWeight: 600 }}>
        {type === "course" ? block.course : block.title}
      </div>
      {type === "course" && (block.room || block.professor) && (
        <div style={{ color: "var(--color-ink-muted)" }}>
          {[block.room, block.professor].filter(Boolean).join(" · ")}
        </div>
      )}
      {type === "custom" && block.content && (
        <div style={{ color: "var(--color-ink-muted)" }}>{block.content}</div>
      )}
    </div>
  );
};

export default ScheduleBlock;
