import { useLocation, useNavigate } from "react-router-dom";

function Sidebar({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const commonItems = [
    { label: "Dashboard", path: "/home", icon: "🏠" },
    { label: "Courses", path: "/courses", icon: "📚" },
    { label: "Progress", path: "/progress", icon: "📊" },
    { label: "Settings", path: "/settings", icon: "⚙️" },
  ];

  const adminItems = [
    { label: "Upload SCORM", path: "/upload", icon: "⬆️" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <div className="logo-mark">🎓</div>
        <div className="logo-text-wrap">
          <div className="logo-name">LearnOS</div>
          <div className="logo-tag">SCORM LMS</div>
        </div>
      </div>

      <div className="nav-scroll">
        <div className="nav-section">Main</div>

        {commonItems.map((item) => (
          <div
            key={item.path}
            className={`nav-item ${isActive(item.path) ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}

        {user?.role === "admin" && (
          <>
            <div className="nav-section">Admin</div>

            {adminItems.map((item) => (
              <div
                key={item.path}
                className={`nav-item ${isActive(item.path) ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="sidebar-bottom">
        <div className="user-chip">
          <div
            className="u-avatar"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              color: "#fff",
            }}
          >
            {user?.initials || "U"}
          </div>

          <div>
            <div className="u-name">{user?.name || "User"}</div>
            <div className="u-role" style={{ textTransform: "capitalize" }}>
              {user?.role || "student"}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;