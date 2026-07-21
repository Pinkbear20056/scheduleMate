import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { login as apiLogin } from "../api/auth.js";
import { useAuth } from "../context/AuthContext.jsx";
import NotebookPage from "../components/NotebookPage.jsx";

const LoginPage = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter your email and password");
      return;
    }
    setSubmitting(true);
    try {
      const { token } = await apiLogin(email, password);
      login(token);
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <NotebookPage>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <div className="card" style={{ width: "340px" }}>
          <h1 style={{ textAlign: "center", fontSize: "1.8rem" }}>
            <span className="hl-text" style={{ "--hl-color": "var(--mint)" }}>
              scheduleMate
            </span>
          </h1>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <input
              className="input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button className="btn" type="submit" disabled={submitting}>
              Log in
            </button>
          </form>
          <p style={{ textAlign: "center", fontSize: "0.9rem" }}>
            No account yet? <Link to="/register">Sign up</Link>
          </p>
        </div>
      </div>
    </NotebookPage>
  );
};

export default LoginPage;
