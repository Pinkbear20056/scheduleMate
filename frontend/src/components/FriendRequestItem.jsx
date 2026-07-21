// one pending friend request row; `request` has populated requesterId
const FriendRequestItem = ({ request, onAccept }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px 14px",
        marginBottom: "8px",
        borderRadius: "12px",
        backgroundColor: "var(--pink)",
      }}
    >
      <div style={{ flex: 1 }}>
        <strong>{request.requesterId.name}</strong>
        <div style={{ fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>
          {request.requesterId.email}
        </div>
      </div>
      <button
        className="btn"
        onClick={onAccept}
        style={{ "--hl-color": "var(--pink)", "--hl-accent": "var(--pink-accent)" }}
      >
        Accept
      </button>
    </div>
  );
};

export default FriendRequestItem;
