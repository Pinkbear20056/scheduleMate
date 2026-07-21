import { DAYS, DAY_INDEX, DAY_LABELS, SLOT_MINUTES, toMinutes } from "../utils/time.js";
import { getTone } from "../utils/color.js";
import ScheduleBlock from "./ScheduleBlock.jsx";

const ScheduleGrid = ({
  courses = [],
  customs = [],
  readOnly,
  onBlockClick,
  emptyMessage,
  startHour = 8,
  endHour = 22,
}) => {
  const gridStart = startHour * 60;
  const slotCount = ((endHour - startHour) * 60) / SLOT_MINUTES;

  // clamp so blocks outside a narrowed range pin to the grid edge instead of breaking the layout
  const blockPosition = (block) => {
    const rawStart = Math.round((toMinutes(block.startTime) - gridStart) / SLOT_MINUTES);
    const rawEnd = Math.round((toMinutes(block.endTime) - gridStart) / SLOT_MINUTES);
    const startSlot = Math.min(Math.max(rawStart, 0), slotCount - 1);
    const endSlot = Math.min(Math.max(rawEnd, startSlot + 1), slotCount);
    return {
      gridColumn: DAY_INDEX[block.day],
      gridRow: `${startSlot + 2} / ${endSlot + 2}`,
    };
  };

  // keep original indices so memo/delete callbacks still address the right block
  const indexed = courses.map((block, index) => ({ block, index }));
  const timedCourses = indexed.filter(({ block }) => block.day);
  const onlineCourses = indexed.filter(({ block }) => !block.day);

  const isEmpty = courses.length === 0 && customs.length === 0;
  const hourLabels = [];
  for (let slot = 0; slot < slotCount; slot += 2) {
    const hour = (gridStart + slot * SLOT_MINUTES) / 60;
    hourLabels.push({ slot, label: `${String(hour).padStart(2, "0")}:00` });
  }

  return (
    <div style={{ position: "relative", minWidth: "480px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "60px repeat(5, 1fr)",
          gridTemplateRows: `auto repeat(${slotCount}, 22px)`,
          background: "var(--color-paper)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-card)",
        }}
      >
        {DAYS.map((day) => (
          <div
            key={day}
            style={{
              gridColumn: DAY_INDEX[day],
              gridRow: 1,
              textAlign: "center",
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "0.85rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "8px 0",
              borderBottom: "1px solid var(--color-border-strong)",
            }}
          >
            {DAY_LABELS[day]}
          </div>
        ))}

        {hourLabels.map(({ slot, label }) => (
          <div
            key={label}
            style={{
              gridColumn: 1,
              gridRow: slot + 2,
              fontSize: "0.7rem",
              color: "var(--color-ink-muted)",
              textAlign: "right",
              paddingRight: "6px",
            }}
          >
            {label}
          </div>
        ))}

        {/* faint hourly divider lines (skip the first, it sits under the header border) */}
        {hourLabels.slice(1).map(({ slot, label }) => (
          <div
            key={`line-${label}`}
            style={{
              gridColumn: "2 / 7",
              gridRow: slot + 2,
              borderTop: "1px solid var(--color-border-faint)",
              pointerEvents: "none",
            }}
          />
        ))}

        {timedCourses.map(({ block, index }) => (
          <ScheduleBlock
            key={`course-${index}`}
            block={block}
            type="course"
            style={blockPosition(block)}
            readOnly={readOnly}
            onClick={() => onBlockClick("course", index)}
          />
        ))}
        {customs.map((block, i) => (
          <ScheduleBlock
            key={`custom-${i}`}
            block={block}
            type="custom"
            style={blockPosition(block)}
            readOnly={readOnly}
            onClick={() => onBlockClick("custom", i)}
          />
        ))}
      </div>

      {onlineCourses.length > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px",
            marginTop: "10px",
            padding: "10px 12px",
            background: "var(--color-paper)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-card)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--color-ink-muted)",
            }}
          >
            Online / No set time
          </span>
          {onlineCourses.map(({ block, index }) => (
            <span
              key={`online-${index}`}
              onClick={readOnly ? undefined : () => onBlockClick("course", index)}
              style={{
                backgroundColor: `var(--${getTone(block, "course")}-block)`,
                borderRadius: "var(--radius-pill)",
                padding: "4px 14px",
                fontSize: "0.8rem",
                cursor: readOnly ? "default" : "pointer",
              }}
            >
              <strong>{block.course}</strong>
              {block.professor && (
                <span style={{ color: "var(--color-ink-muted)" }}> · {block.professor}</span>
              )}
            </span>
          ))}
        </div>
      )}

      {isEmpty && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontFamily: "var(--font-heading)",
            fontSize: "1.2rem",
            color: "var(--color-ink-muted)",
          }}
        >
          {emptyMessage || "Nothing scheduled yet"}
        </div>
      )}
    </div>
  );
};

export default ScheduleGrid;
