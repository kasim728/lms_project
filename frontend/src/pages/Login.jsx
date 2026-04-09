import { useState } from "react";
import { loginUser } from "../api/auth";

function Login({ onAuthSuccess, onShowRegister }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      const data = await loginUser(form.email, form.password);
      onAuthSuccess(data);
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-mark">🎓</div>
          <div>
            <div
              style={{
                fontFamily: "var(--display)",
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              LearnOS
            </div>
            <div
              style={{
                fontSize: 10,
                color: "var(--text3)",
                textTransform: "uppercase",
              }}
            >
              SCORM LMS
            </div>
          </div>
        </div>

        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">
          Sign in to continue your learning journey
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {error && (
            <div
              style={{
                color: "var(--red)",
                fontSize: 13,
                marginBottom: 14,
              }}
            >
              {error}
            </div>
          )}

          <button
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: 12 }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In to LearnOS"}
          </button>
        </form>

        <div className="auth-divider">
          <span>access for</span>
        </div>

        <div
          style={{
            display: "grid",
            gap: 10,
            marginBottom: 8,
          }}
        >
          <div
            className="card"
            style={{
              padding: 12,
              background: "var(--bg3)",
              borderRadius: "var(--r2)",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 4,
                color: "var(--text)",
              }}
            >
              Student
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)" }}>
              Study courses, continue SCORM modules, and track personal progress.
            </div>
          </div>

          <div
            className="card"
            style={{
              padding: 12,
              background: "var(--bg3)",
              borderRadius: "var(--r2)",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 4,
                color: "var(--text)",
              }}
            >
              Admin
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)" }}>
              Upload SCORM packages, manage courses, and track learner progress.
            </div>
          </div>
        </div>

        <div className="auth-footer">
          Don&apos;t have an account?{" "}
          <a onClick={onShowRegister}>Create one free</a>
        </div>
      </div>
    </div>
  );
}

export default Login;