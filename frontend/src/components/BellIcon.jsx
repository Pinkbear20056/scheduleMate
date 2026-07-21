// inline SVG bell with a count badge — no icon library needed
const BellIcon = ({ count = 0 }) => {
  return (
    <span style={{ position: "relative", display: "inline-flex", padding: "4px" }}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
      {count > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-2px",
            right: "-4px",
            minWidth: "16px",
            height: "16px",
            padding: "0 4px",
            borderRadius: "var(--radius-pill)",
            backgroundColor: "var(--pink-accent)",
            color: "#ffffff",
            fontSize: "0.65rem",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </span>
  );
};

export default BellIcon;
