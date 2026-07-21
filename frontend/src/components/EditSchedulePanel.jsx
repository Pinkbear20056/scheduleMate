import SfuCourseSearch from "./SfuCourseSearch.jsx";
import CustomBlockForm from "./CustomBlockForm.jsx";

// toggle button + add-course/add-block forms, shown in the sidebar so the grid stays visible while editing
const EditSchedulePanel = ({ open, onToggle, semester, onAddSection, onAddCustom }) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <button
        className="btn"
        style={{ width: "100%", "--hl-color": open ? "var(--yellow)" : "var(--mint)" }}
        onClick={onToggle}
      >
        {open ? "Done Editing" : "Edit Schedule"}
      </button>

      {open && (
        <div style={{ marginTop: "10px" }}>
          <SfuCourseSearch semester={semester} onAddSection={onAddSection} />
          <CustomBlockForm onAdd={onAddCustom} />
        </div>
      )}
    </div>
  );
};

export default EditSchedulePanel;
