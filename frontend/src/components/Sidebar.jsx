import { useLocation, useNavigate } from "react-router-dom";

function Sidebar({ user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      section: "Main",
      items: [
        { label: "Dashboard", path: "/home", icon: "🏠" },
        { label: "Courses", path: "/courses", icon: "📚", badge: "12" },
        { label: "Progress", path: "/progress", icon: "📊" },
        { label: "Settings", path: "/settings", icon: "⚙️" },
      ],
    },
  ];

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <div className="logo-mark">🎓</div>
        <div className="logo-text-wrap">
          <div className="logo-name">LearnOS</div>
          <div className="logo-tag">Learning Platform</div>
        </div>
      </div>

      <div className="nav-scroll">
        {navItems.map((section) => (
          <div key={section.section}>
            <div className="nav-section">{section.section}</div>

            {section.items.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <div
                  key={item.path}
                  className={`nav-item ${isActive ? "active" : ""}`}
                  onClick={() => navigate(item.path)}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </div>
              );
            })}
          </div>
        ))}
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
            <div className="u-role">{user?.role || "Student"}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;