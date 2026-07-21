import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { updateMe } from "../api/auth.js";
import NotebookPage from "../components/NotebookPage.jsx";
import Navbar from "../components/Navbar.jsx";

const HOURS = Array.from({ length: 25 }, (_, i) => i); // 0..24

const MyPage = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user.name || "");
  const [startHour, setStartHour] = useState(user.gridStartHour ?? 8);
  const [endHour, setEndHour] = useState(user.gridEndHour ?? 22);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter a name");
      return;
    }
    if (startHour >= endHour) {
      toast.error("End hour must be after start hour");
      return;
    }
    setSubmitting(true);
    try {
      const { user: saved } = await updateMe({
        name: name.trim(),
        gridStartHour: startHour,
        gridEndHour: endHour,
      });
      updateUser({
        name: saved.name,
        gridStartHour: saved.gridStartHour,
        gridEndHour: saved.gridEndHour,
      });
      toast.success("Profile saved!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <NotebookPage>
      <Navbar />

      <div className="card" style={{ maxWidth: "440px" }}>
        <h3 style={{ marginTop: 0 }}>
          <span className="hl-text" style={{ "--hl-color": "var(--mint)" }}>
            My Page
          </span>
        </h3>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <label style={{ fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>
            Display name
            <input
              className="input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ marginTop: "4px" }}
            />
          </label>

          <label style={{ fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>
            Timetable hours
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "4px" }}>
              <select
                className="input"
                value={startHour}
                onChange={(e) => setStartHour(Number(e.target.value))}
              >
                {HOURS.slice(0, 24).map((h) => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
              <span style={{ color: "var(--color-ink)" }}>~</span>
              <select
                className="input"
                value={endHour}
                onChange={(e) => setEndHour(Number(e.target.value))}
              >
                {HOURS.slice(1).map((h) => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </div>
          </label>

          <button className="btn" type="submit" disabled={submitting}>
            Save
          </button>
        </form>
      </div>
    </NotebookPage>
  );
};

export default MyPage;
