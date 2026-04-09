function Topbar({ page, onLogout }) {
  const pageTitles = {
    dashboard: "Dashboard",
    catalog: "Course Catalog",
    player: "SCORM Player",
    progress: "Progress",
    settings: "Settings",
  };

  const currentTitle = pageTitles[page] || "Dashboard";

  return (
    <header className="topbar">
      <div>
        <div className="page-title">{currentTitle}</div>
        <div className="breadcrumb">LearnOS / {currentTitle}</div>
      </div>

      <div className="topbar-right">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search courses, lessons..."
          />
        </div>

        <button className="icon-btn" type="button" title="Notifications">
          🔔
          <span className="notif-pip"></span>
        </button>

        <button className="icon-btn" type="button" title="Help">
          ❔
        </button>

        <button className="btn btn-ghost btn-sm" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;