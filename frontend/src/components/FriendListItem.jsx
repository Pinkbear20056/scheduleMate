// item in the sidebar / friends list; the active one gets a small highlighter dot after the name
const FriendListItem = ({ label, active, onClick }) => {
  return (
    <li
      onClick={onClick}
      style={{
        listStyle: "none",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "6px 10px",
        marginBottom: "4px",
        cursor: "pointer",
        fontFamily: "var(--font-heading)",
        fontSize: "0.95rem",
        fontWeight: active ? 600 : 400,
      }}
    >
      {label}
      {active && (
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            flexShrink: 0,
            backgroundColor: "var(--lavender)",
          }}
        />
      )}
    </li>
  );
};

export default FriendListItem;
