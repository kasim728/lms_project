import { useEffect, useRef, useState } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import "./styles/learnos.css";

import AppShell from "./components/layout/AppShell";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Catalog from "./pages/Catalog";
import Player from "./pages/Player";
import Upload from "./pages/Upload";

function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className="toast">
      <span>{toast.icon}</span>
      <span>{toast.message}</span>
    </div>
  );
}

function PlaceholderPage({ title, text }) {
  return (
    <div className="page">
      <div className="card">
        <div className="section-hdr-title">{title}</div>
        <div style={{ marginTop: 12, color: "var(--text2)" }}>{text}</div>
      </div>
    </div>
  );
}

function ProtectedAdminRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/home" replace />;
  return children;
}

function AppRoutes({ user, onLaunchCourse, onLogout, showToast }) {
  const location = useLocation();

  const pageMap = {
    "/home": "dashboard",
    "/courses": "catalog",
    "/player": "player",
    "/upload": "upload",
    "/progress": "progress",
    "/settings": "settings",
  };

  const currentPage = pageMap[location.pathname] || "dashboard";

  return (
    <AppShell page={currentPage} user={user} onLogout={onLogout}>
      <Routes>
        <Route
          path="/home"
          element={<Home onLaunchCourse={onLaunchCourse} user={user} />}
        />

        <Route
          path="/courses"
          element={
            <Catalog
              onLaunchCourse={onLaunchCourse}
              onToast={showToast}
              user={user}
            />
          }
        />

        <Route path="/player" element={<Player />} />

        <Route
          path="/upload"
          element={
            <ProtectedAdminRoute user={user}>
              <Upload user={user} onToast={showToast} />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/progress"
          element={
            <PlaceholderPage
              title="PROGRESS"
              text="Student progress tracking page will be added next using the LearnOS design system."
            />
          }
        />

        <Route
          path="/settings"
          element={
            <PlaceholderPage
              title="SETTINGS"
              text="Settings page will be added next using the LearnOS design system."
            />
          }
        />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </AppShell>
  );
}

export default function App() {
  const navigate = useNavigate();

  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
  }, []);

  const showToast = (message, icon = "✅") => {
    setToast({ message, icon });

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const buildUserFromResponse = (data) => {
    const token = data?.token;
    const backendUser = data?.user || {};

    const finalUser = {
      name: backendUser.name || "User",
      email: backendUser.email || "",
      role: backendUser.role || "student",
      initials:
        backendUser.name
          ?.split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase() || "U",
    };

    return { token, finalUser };
  };

  const handleLoginSuccess = (data) => {
    const { token, finalUser } = buildUserFromResponse(data);

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(finalUser));
    setUser(finalUser);

    showToast("Login successful!", "✅");
    navigate("/home");
  };

  const handleRegisterSuccess = () => {
    showToast("Account created successfully! Please login now.", "✅");
    navigate("/login");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    showToast("Signed out successfully", "👋");
    navigate("/login");
  };

  const handleLaunchCourse = (course) => {
    showToast(`Launching "${course.title}" · Resuming from ${course.progress}%`, "▶");
    navigate("/player", { state: { course } });
  };

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/home" replace />
            ) : (
              <Login
                onAuthSuccess={handleLoginSuccess}
                onShowRegister={() => navigate("/register")}
              />
            )
          }
        />

        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/home" replace />
            ) : (
              <Register
                onRegisterSuccess={handleRegisterSuccess}
                onShowLogin={() => navigate("/login")}
              />
            )
          }
        />

        <Route
          path="/*"
          element={
            user ? (
              <AppRoutes
                user={user}
                onLaunchCourse={handleLaunchCourse}
                onLogout={handleLogout}
                showToast={showToast}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>

      <Toast toast={toast} />
    </>
  );
}