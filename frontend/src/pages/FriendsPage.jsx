import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { getFriends } from "../api/friends.js";
import NotebookPage from "../components/NotebookPage.jsx";
import Navbar from "../components/Navbar.jsx";
import FriendListItem from "../components/FriendListItem.jsx";
import AddFriendForm from "../components/AddFriendForm.jsx";

// mobile nav destination — the desktop sidebar is hidden on narrow screens
const FriendsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingFriend, setAddingFriend] = useState(false);

  useEffect(() => {
    getFriends()
      .then((docs) => {
        const others = docs.map((doc) =>
          doc.requesterId._id === user.id ? doc.recipientId : doc.requesterId
        );
        setFriends(others);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [user.id]);

  return (
    <NotebookPage>
      <Navbar />

      <div className="card" style={{ maxWidth: "440px" }}>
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
          <FriendListItem label="My Schedule" onClick={() => navigate("/")} />
          {friends.map((friend) => (
            <FriendListItem
              key={friend._id}
              label={friend.name}
              onClick={() => navigate(`/friend/${friend._id}`)}
            />
          ))}
        </ul>

        {loading ? (
          <p style={{ color: "var(--color-ink-muted)" }}>Loading...</p>
        ) : (
          friends.length === 0 && (
            <p style={{ fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>
              No friends yet. Add one with the + button!
            </p>
          )
        )}
      </div>
    </NotebookPage>
  );
};

export default FriendsPage;
