import { useState } from "react";
import { registerUser } from "../api/auth";

function Register({ onRegisterSuccess, onShowLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    roleChoice: "Learn",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const role = form.roleChoice === "Teach" ? "admin" : "student";

    try {
      setLoading(true);
      await registerUser(form.name, form.email, form.password, role);
      onRegisterSuccess();
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed.");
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
            <div style={{ fontFamily: "var(--display)", fontSize: 18, fontWeight: 800 }}>
              LearnOS
            </div>
            <div style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase" }}>
              Create Account
            </div>
          </div>
        </div>

        <div className="auth-title">Join LearnOS</div>
        <div className="auth-sub">Start learning or teaching today</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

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
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              className="form-input"
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">I want to</label>
            <select
              className="form-input"
              name="roleChoice"
              value={form.roleChoice}
              onChange={handleChange}
            >
              <option value="Learn">Learn — Study courses</option>
              <option value="Teach">Teach — Upload SCORM courses</option>
            </select>
          </div>

          {error && (
            <div style={{ color: "var(--red)", fontSize: 13, marginBottom: 14 }}>
              {error}
            </div>
          )}

          <button
            className="btn btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: 12 }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <a onClick={onShowLogin}>Sign in</a>
        </div>
      </div>
    </div>
  );
}

export default Register;