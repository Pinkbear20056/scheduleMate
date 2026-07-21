import { useState } from "react";
import toast from "react-hot-toast";
import { getSfuSections } from "../api/sfu.js";

// search real SFU sections for the schedule's semester and add one to courses[]
const SfuCourseSearch = ({ semester, onAddSection }) => {
  const [dept, setDept] = useState("");
  const [number, setNumber] = useState("");
  const [results, setResults] = useState(null);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!dept) {
      toast.error("Please enter a department code (e.g. cmpt)");
      return;
    }
    setSearching(true);
    setResults(null);
    try {
      const data = await getSfuSections(semester.toLowerCase(), dept.trim(), number.trim());
      setResults(data);
    } catch (err) {
      if (err.status === 404) {
        setResults([]);
      } else {
        toast.error(err.message);
      }
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="card" style={{ marginTop: "12px" }}>
      <h3 style={{ marginTop: 0 }}>
        <span className="hl-text" style={{ "--hl-color": "var(--sky)" }}>
          Search SFU Courses
        </span>
      </h3>
      <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
        <input
          className="input"
          placeholder="Dept (e.g. cmpt)"
          value={dept}
          onChange={(e) => setDept(e.target.value)}
        />
        <input
          className="input"
          placeholder="Number (e.g. 225)"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <button
          className="btn"
          type="submit"
          disabled={searching}
          style={{
            whiteSpace: "nowrap",
            "--hl-color": "var(--sky)",
            "--hl-accent": "var(--sky-accent)",
          }}
        >
          Search
        </button>
      </form>

      {results && results.length === 0 && (
        <p style={{ color: "var(--color-ink-muted)" }}>No courses found for this semester</p>
      )}

      {results && results.length > 0 && (
        <div style={{ maxHeight: "260px", overflowY: "auto", marginTop: "10px" }}>
          {results.map((course) => (
            <div key={`${course.dept}${course.number}`} style={{ marginBottom: "10px" }}>
              <strong>
                {course.dept} {course.number}
              </strong>{" "}
              <span style={{ color: "var(--color-ink-muted)" }}>{course.title}</span>
              <ul style={{ margin: "6px 0", paddingLeft: "16px" }}>
                {course.sections.map((section) => (
                  <li key={section.classNumber} style={{ marginBottom: "4px", listStyle: "none" }}>
                    <button
                      className="btn"
                      style={{
                        fontSize: "0.85rem",
                        padding: "3px 10px",
                        marginRight: "8px",
                        "--hl-color": "var(--sky)",
                        "--hl-accent": "var(--sky-accent)",
                      }}
                      onClick={() => onAddSection(section.blocks)}
                    >
                      Add
                    </button>
                    {section.section} · {section.instructors || "TBA"} ·{" "}
                    {section.blocks
                      .map((b) => (b.day ? `${b.day} ${b.startTime}~${b.endTime}` : "Online / No set time"))
                      .join(", ")}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SfuCourseSearch;
