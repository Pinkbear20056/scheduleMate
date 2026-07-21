import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getFriendRequests, acceptFriend } from "../api/friends.js";
import NotebookPage from "../components/NotebookPage.jsx";
import Navbar from "../components/Navbar.jsx";
import FriendRequestItem from "../components/FriendRequestItem.jsx";

const NotificationPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFriendRequests()
      .then(setRequests)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAccept = async (request) => {
    try {
      await acceptFriend(request._id);
      setRequests((prev) => prev.filter((r) => r._id !== request._id));
      toast.success(`You are now friends with ${request.requesterId.name}!`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <NotebookPage>
      <Navbar pendingCount={requests.length} />

      <div className="card" style={{ maxWidth: "560px" }}>
        <h3 style={{ marginTop: 0 }}>
          <span className="hl-text" style={{ "--hl-color": "var(--pink)" }}>
            Friend Requests
          </span>
        </h3>
        {loading ? (
          <p style={{ color: "var(--color-ink-muted)" }}>Loading...</p>
        ) : requests.length === 0 ? (
          <p style={{ color: "var(--color-ink-muted)" }}>No pending friend requests</p>
        ) : (
          requests.map((request) => (
            <FriendRequestItem
              key={request._id}
              request={request}
              onAccept={() => handleAccept(request)}
            />
          ))
        )}
      </div>
    </NotebookPage>
  );
};

export default NotificationPage;
