import { useState } from "react";
import toast from "react-hot-toast";
import { DAYS, DAY_LABELS, toMinutes } from "../utils/time.js";

// add a personal (non-SFU) block to customs[]
const CustomBlockForm = ({ onAdd }) => {
  const [day, setDay] = useState("Mon");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) {
      toast.error("Please enter a title");
      return;
    }
    if (toMinutes(endTime) <= toMinutes(startTime)) {
      toast.error("End time must be after start time");
      return;
    }
    const ok = await onAdd({ day, title, content, startTime, endTime });
    if (ok) {
      setTitle("");
      setContent("");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} style={{ marginTop: "12px" }}>
      <h3 style={{ marginTop: 0 }}>
        <span className="hl-text" style={{ "--hl-color": "var(--lavender)" }}>
          Add Personal Block
        </span>
      </h3>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select className="input" style={{ width: "80px" }} value={day} onChange={(e) => setDay(e.target.value)}>
          {DAYS.map((d) => (
            <option key={d} value={d}>
              {DAY_LABELS[d]}
            </option>
          ))}
        </select>
        <input
          className="input"
          style={{ width: "110px" }}
          type="time"
          step={300}
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />
        <input
          className="input"
          style={{ width: "110px" }}
          type="time"
          step={300}
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
        <input
          className="input"
          style={{ flex: 1, minWidth: "120px" }}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input"
          style={{ flex: 1, minWidth: "120px" }}
          placeholder="Note (optional)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          className="btn"
          type="submit"
          style={{ "--hl-color": "var(--lavender)", "--hl-accent": "var(--lavender-accent)" }}
        >
          Add
        </button>
      </div>
    </form>
  );
};

export default CustomBlockForm;
