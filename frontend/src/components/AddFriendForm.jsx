import { useState } from "react";
import toast from "react-hot-toast";
import { searchFriend, requestFriend } from "../api/friends.js";

const AddFriendForm = () => {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter an email");
      return;
    }
    setSearching(true);
    setResult(null);
    try {
      const user = await searchFriend(email);
      setResult(user);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSearching(false);
    }
  };

  const handleRequest = async () => {
    try {
      await requestFriend(result._id);
      toast.success(`Friend request sent to ${result.name}!`);
      setResult(null);
      setEmail("");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>
        <span className="hl-text" style={{ "--hl-color": "var(--mint)" }}>
          Add Friend
        </span>
      </h3>
      <form onSubmit={handleSearch} style={{ display: "flex", gap: "10px" }}>
        <input
          className="input"
          type="email"
          placeholder="Search by friend's email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn" type="submit" disabled={searching} style={{ whiteSpace: "nowrap" }}>
          Search
        </button>
      </form>

      {result && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginTop: "12px",
            padding: "8px 14px",
            borderRadius: "12px",
            backgroundColor: "var(--mint)",
          }}
        >
          <div style={{ flex: 1 }}>
            <strong>{result.name}</strong>
            <div style={{ fontSize: "0.85rem", color: "var(--color-ink-muted)" }}>{result.email}</div>
          </div>
          <button className="btn" onClick={handleRequest}>
            Send Request
          </button>
        </div>
      )}
    </div>
  );
};

export default AddFriendForm;
