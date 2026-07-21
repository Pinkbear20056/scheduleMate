import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import HighlightBadge from "./HighlightBadge.jsx";
import BellIcon from "./BellIcon.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const Navbar = ({ pendingCount = 0 }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "14px",
        paddingBottom: "12px",
        marginBottom: "16px",
      }}
    >
      <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
          <span className="hl-text" style={{ "--hl-color": "var(--mint)" }}>
            scheduleMate
          </span>
        </h1>
      </Link>

      <div style={{ flex: 1 }} />

      <Link to="/me" style={{ textDecoration: "none", color: "inherit" }}>
        <span style={{ fontFamily: "var(--font-heading)", whiteSpace: "nowrap" }}>{user?.name}</span>
      </Link>

      {/* mobile-only: the sidebar friend list is hidden on narrow screens */}
      <Link to="/friends" className="mobile-only" style={{ textDecoration: "none", color: "inherit" }}>
        <HighlightBadge tone="yellow">Friends</HighlightBadge>
      </Link>

      <Link
        to="/notifications"
        aria-label="Notifications"
        style={{ textDecoration: "none", color: "var(--color-ink)", display: "inline-flex" }}
      >
        <BellIcon count={pendingCount} />
      </Link>

      <ThemeToggle />

      <button
        className="btn"
        style={{ "--hl-color": "var(--yellow)" }}
        onClick={handleLogout}
      >
        Log out
      </button>
    </nav>
  );
};

export default Navbar;
