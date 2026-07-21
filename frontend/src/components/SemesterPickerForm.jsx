import { useState } from "react";
import toast from "react-hot-toast";
import { createSchedule } from "../api/schedules.js";

const TERMS = ["Spring", "Summer", "Fall"];

const SemesterPickerForm = ({ onCreated }) => {
  const now = new Date().getFullYear();
  const years = [now - 1, now, now + 1];
  const [year, setYear] = useState(now);
  const [term, setTerm] = useState("Fall");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const semester = `${year}-${term}`;
    setSubmitting(true);
    try {
      await createSchedule(semester);
      toast.success(`Created your ${term} ${year} schedule!`);
      onCreated(semester);
    } catch (err) {
      toast.error(err.status === 409 ? "You already have a schedule for that semester" : err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card"
      style={{ display: "flex", gap: "12px", alignItems: "center", maxWidth: "420px" }}
    >
      <select className="input" value={year} onChange={(e) => setYear(Number(e.target.value))}>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
      <select className="input" value={term} onChange={(e) => setTerm(e.target.value)}>
        {TERMS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <button className="btn" type="submit" disabled={submitting} style={{ whiteSpace: "nowrap" }}>
        Create
      </button>
    </form>
  );
};

export default SemesterPickerForm;
