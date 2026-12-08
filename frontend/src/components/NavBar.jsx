
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      background: "#123b65",
      color: "white"
    }}>
      <h2>MediSlot</h2>

      <div style={{
        display: "flex",
        gap: "20px",
        alignItems: "center"
      }}>
        {token && (
          <>
            {user?.role === "doctor" ? (
              <Link to="/doctor" style={{ color: "white" }}>
                Doctor Panel
              </Link>
            ) : (
              <>
                <Link to="/book" style={{ color: "white" }}>
                  Book Appointment
                </Link>

                <Link to="/my-appointments" style={{ color: "white" }}>
                  My Appointments
                </Link>
              </>
            )}

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
