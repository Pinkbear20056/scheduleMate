import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { getFriends, getFriendRequests } from "../api/friends.js";
import { getScheduleByUserId, getUserSemesters, updateSchedule } from "../api/schedules.js";
import { getUser } from "../api/auth.js";
import { randomTone } from "../utils/color.js";
import NotebookPage from "../components/NotebookPage.jsx";
import Navbar from "../components/Navbar.jsx";
import FriendListItem from "../components/FriendListItem.jsx";
import ScheduleGrid from "../components/ScheduleGrid.jsx";
import SemesterPickerForm from "../components/SemesterPickerForm.jsx";
import EditSchedulePanel from "../components/EditSchedulePanel.jsx";
import BlockDetailModal from "../components/BlockDetailModal.jsx";
import AddFriendForm from "../components/AddFriendForm.jsx";
import SfuCourseSearch from "../components/SfuCourseSearch.jsx";
import CustomBlockForm from "../components/CustomBlockForm.jsx";

const MainPage = () => {
  const { user } = useAuth();
  const { friendId } = useParams(); // /friend/:friendId — undefined on "/"
  const navigate = useNavigate();
  const [friends, setFriends] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [schedule, setSchedule] = useState(null);
  const [scheduleLoading, setScheduleLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [detailBlock, setDetailBlock] = useState(null); // {type, index} | null
  const [semesters, setSemesters] = useState([]);
  const [selectedSemester, setSelectedSemester] = useState(null); // null = latest
  const [semesterMenuOpen, setSemesterMenuOpen] = useState(false);
  const [showNewSemester, setShowNewSemester] = useState(false);
  const [addingFriend, setAddingFriend] = useState(false);

  const isOwn = !friendId;
  const viewedUserId = isOwn ? user.id : friendId;

  const loadSchedule = useCallback(async (userId, semester) => {
    setScheduleLoading(true);
    try {
      const data = await getScheduleByUserId(userId, semester);
      setSchedule(data);
    } catch (err) {
      if (err.status === 404) {
        setSchedule(null); // no schedule yet — empty state, not an error
      } else {
        toast.error(err.message);
        setSchedule(null);
      }
    } finally {
      setScheduleLoading(false);
    }
  }, []);

  const loadSemesters = useCallback((userId) => {
    getUserSemesters(userId)
      .then(setSemesters)
      .catch(() => setSemesters([]));
  }, []);

  useEffect(() => {
    getFriends()
      .then((docs) => {
        // each doc has populated requesterId/recipientId; keep the other user
        const others = docs.map((doc) =>
          doc.requesterId._id === user.id ? doc.recipientId : doc.requesterId
        );
        setFriends(others);
      })
      .catch((err) => toast.error(err.message));

    getFriendRequests()
      .then((requests) => setPendingCount(requests.length))
      .catch(() => {});
  }, [user.id]);

  // the URL is the source of truth for whose schedule is shown
  useEffect(() => {
    setSelectedSemester(null);
    setSemesterMenuOpen(false);
    setShowNewSemester(false);
    setEditing(false);
    loadSemesters(viewedUserId);

    if (!friendId) {
      setSelectedFriend(null);
      return;
    }
    const known = friends.find((f) => f._id === friendId);
    if (known) {
      setSelectedFriend(known);
    } else {
      // direct link / refresh before friends[] loads
      getUser(friendId)
        .then(({ user: fetched }) => setSelectedFriend(fetched))
        .catch(() => setSelectedFriend(null));
    }
  }, [friendId, friends, viewedUserId, loadSemesters]);

  useEffect(() => {
    loadSchedule(viewedUserId, selectedSemester);
  }, [viewedUserId, selectedSemester, loadSchedule]);

  const saveBlocks = async (courses, customs) => {
    try {
      await updateSchedule(schedule._id, courses, customs);
      setSchedule({ ...schedule, courses, customs });
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    }
  };

  const handleAddSection = async (blocks) => {
    // the course label includes the section (e.g. "CMPT225 D100 (LEC)") — same label = exact duplicate
    if (blocks.length && schedule.courses.some((b) => b.course === blocks[0].course)) {
      toast.error("This section is already in your schedule");
      return;
    }
    const tone = randomTone(); // one tone shared by all meetings of this section
    const colored = blocks.map((b) => ({ ...b, color: tone }));
    const ok = await saveBlocks([...schedule.courses, ...colored], schedule.customs);
    if (ok) toast.success("Course added!");
  };

  const handleAddCustom = async (block) => {
    const isDuplicate = schedule.customs.some(
      (b) =>
        b.day === block.day &&
        b.title === block.title &&
        b.startTime === block.startTime &&
        b.endTime === block.endTime
    );
    if (isDuplicate) {
      toast.error("That block is already in your schedule");
      return false;
    }
    const ok = await saveBlocks(schedule.courses, [...schedule.customs, { ...block, color: randomTone() }]);
    if (ok) toast.success("Block added!");
    return ok;
  };

  const handleDeleteBlock = async (type, index) => {
    let ok;
    if (type === "course") {
      // courses are added a whole section at a time, so delete at the same unit
      const target = schedule.courses[index];
      ok = await saveBlocks(
        schedule.courses.filter((b) => b.course !== target.course),
        schedule.customs
      );
    } else {
      ok = await saveBlocks(schedule.courses, schedule.customs.filter((_, i) => i !== index));
    }
    if (ok) setDetailBlock(null);
  };

  const handleSaveMemo = async (type, index, text, applyAll) => {
    let ok;
    if (type === "course") {
      const target = schedule.courses[index];
      const courses = schedule.courses.map((b, i) =>
        i === index || (applyAll && b.course === target.course) ? { ...b, memo: text } : b
      );
      ok = await saveBlocks(courses, schedule.customs);
    } else {
      const customs = schedule.customs.map((b, i) => (i === index ? { ...b, content: text } : b));
      ok = await saveBlocks(schedule.courses, customs);
    }
    if (ok) {
      toast.success("Memo saved!");
      setDetailBlock(null);
    }
  };

  const handleSemesterCreated = (semester) => {
    setShowNewSemester(false);
    setSelectedSemester(semester);
    loadSemesters(viewedUserId);
  };

  const detailBlockData =
    detailBlock &&
    (detailBlock.type === "course"
      ? schedule?.courses[detailBlock.index]
      : schedule?.customs[detailBlock.index]);

  return (
    <NotebookPage>
      <Navbar pendingCount={pendingCount} />

      <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
        {/* friend sidebar (hidden on mobile — Friends nav tab takes over) */}
        <aside
          className="card desktop-sidebar"
          style={{
            width: editing ? "400px" : "220px",
            flexShrink: 0,
            transition: "width 0.2s ease",
          }}
        >
          {isOwn && schedule && (
            <EditSchedulePanel
              open={editing}
              onToggle={() => setEditing(!editing)}
              semester={schedule.semester}
              onAddSection={handleAddSection}
              onAddCustom={handleAddCustom}
            />
          )}

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h3 style={{ margin: 0 }}>
              <span className="hl-text" style={{ "--hl-color": "var(--yellow)" }}>
                Friends
              </span>
            </h3>
            <button
              className="btn"
              aria-label="Add friend"
              style={{ padding: "2px 12px", fontSize: "1rem" }}
              onClick={() => setAddingFriend(!addingFriend)}
            >
              +
            </button>
          </div>

          {addingFriend && (
            <div style={{ margin: "10px 0" }}>
              <AddFriendForm />
            </div>
          )}

          <ul style={{ margin: "10px 0 0", padding: 0 }}>
            <FriendListItem label="My Schedule" active={isOwn} onClick={() => navigate("/")} />
            {friends.map((friend) => (
              <FriendListItem
                key={friend._id}
                label={friend.name}
                active={friendId === friend._id}
                onClick={() => navigate(`/friend/${friend._id}`)}
              />
            ))}
          </ul>
          {friends.length === 0 && (
            <p style={{ fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>
              No friends yet. Add one with the + button!
            </p>
          )}
        </aside>

        {/* schedule area */}
        <main style={{ flex: 1, overflowX: "auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "10px",
              flexWrap: "wrap",
              position: "relative",
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: "8px" }}>
              <span className="hl-text" style={{ "--hl-color": isOwn ? "var(--mint)" : "var(--lavender)" }}>
                {isOwn ? "My Timetable" : `${selectedFriend?.name ?? "Friend"}'s Timetable`}
              </span>
            </h2>

            {schedule && (
              <span style={{ position: "relative" }}>
                <button
                  onClick={() => setSemesterMenuOpen(!semesterMenuOpen)}
                  style={{
                    border: "none",
                    background: "transparent",
                    fontFamily: "var(--font-heading)",
                    fontSize: "1rem",
                    color: "var(--color-ink-muted)",
                    cursor: "pointer",
                    padding: "2px 6px",
                  }}
                >
                  {schedule.semester} ▾
                </button>

                {semesterMenuOpen && (
                  <div
                    className="card"
                    style={{
                      position: "absolute",
                      top: "110%",
                      left: 0,
                      zIndex: 50,
                      padding: "8px",
                      minWidth: "160px",
                    }}
                  >
                    {semesters.map((s) => (
                      <div
                        key={s._id}
                        onClick={() => {
                          setSemesterMenuOpen(false);
                          setSelectedSemester(s.semester);
                        }}
                        style={{
                          padding: "6px 10px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontFamily: "var(--font-heading)",
                          fontSize: "0.9rem",
                          whiteSpace: "nowrap",
                          backgroundColor:
                            s.semester === schedule.semester ? "var(--lavender)" : "transparent",
                        }}
                      >
                        {s.semester}
                      </div>
                    ))}
                    {isOwn && (
                      <div
                        onClick={() => {
                          setSemesterMenuOpen(false);
                          setShowNewSemester(true);
                        }}
                        style={{
                          padding: "6px 10px",
                          borderRadius: "8px",
                          cursor: "pointer",
                          fontFamily: "var(--font-heading)",
                          fontSize: "0.9rem",
                          whiteSpace: "nowrap",
                          color: "var(--mint-accent)",
                        }}
                      >
                        + New semester
                      </div>
                    )}
                  </div>
                )}
              </span>
            )}

            <span style={{ flex: 1 }} />

            {/* mobile-only edit toggle (sidebar with the desktop panel is hidden on phones) */}
            {isOwn && schedule && (
              <button
                className="btn mobile-only"
                style={{ "--hl-color": editing ? "var(--yellow)" : "var(--mint)", marginLeft: "auto" }}
                onClick={() => setEditing(!editing)}
              >
                {editing ? "Done" : "Edit Schedule"}
              </button>
            )}
          </div>

          {showNewSemester && (
            <div style={{ marginBottom: "12px" }}>
              <SemesterPickerForm onCreated={handleSemesterCreated} />
            </div>
          )}

          {/* mobile edit forms above the grid */}
          {isOwn && schedule && editing && (
            <div className="mobile-only" style={{ marginBottom: "12px" }}>
              <SfuCourseSearch semester={schedule.semester} onAddSection={handleAddSection} />
              <CustomBlockForm onAdd={handleAddCustom} />
            </div>
          )}

          {scheduleLoading ? (
            <p style={{ color: "var(--color-ink-muted)" }}>Loading...</p>
          ) : schedule ? (
            <ScheduleGrid
              courses={schedule.courses}
              customs={schedule.customs}
              readOnly={!isOwn}
              onBlockClick={(type, index) => setDetailBlock({ type, index })}
              startHour={user.gridStartHour ?? 8}
              endHour={user.gridEndHour ?? 22}
            />
          ) : isOwn ? (
            <>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem" }}>
                No schedule yet. Pick a semester to create one!
              </p>
              <SemesterPickerForm onCreated={handleSemesterCreated} />
            </>
          ) : (
            <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", color: "var(--color-ink-muted)" }}>
              No schedule yet
            </p>
          )}
        </main>
      </div>

      {detailBlock && detailBlockData && (
        <BlockDetailModal
          block={detailBlockData}
          type={detailBlock.type}
          sameCourseCount={
            detailBlock.type === "course"
              ? schedule.courses.filter((b) => b.course === detailBlockData.course).length
              : 1
          }
          onSave={(text, applyAll) => handleSaveMemo(detailBlock.type, detailBlock.index, text, applyAll)}
          onDelete={() => handleDeleteBlock(detailBlock.type, detailBlock.index)}
          onClose={() => setDetailBlock(null)}
        />
      )}
    </NotebookPage>
  );
};

export default MainPage;
