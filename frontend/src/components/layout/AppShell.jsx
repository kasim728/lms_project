import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function AppShell({ page, user, onLogout, children }) {
  return (
    <div className="app-shell">
      <Sidebar user={user} />
      <div className="main-area">
        <Topbar page={page} onLogout={onLogout} />
        <div className="content">{children}</div>
      </div>
    </div>
  );
}

export default AppShell;