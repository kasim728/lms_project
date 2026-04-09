import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // ❌ remove token
    navigate("/login"); // 🔁 redirect
  };

  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>🎓 LMS</h2>

      <div style={styles.right}>
        <div style={styles.avatar}>👤</div>

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#111",
    color: "#fff",
    alignItems: "center",
  },
  logo: {
    margin: 0,
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  avatar: {
    fontSize: "20px",
    background: "#333",
    padding: "8px",
    borderRadius: "50%",
  },
  logout: {
    background: "red",
    border: "none",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Navbar;