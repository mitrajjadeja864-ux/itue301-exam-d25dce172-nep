
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import AppointmentCard from "../components/AppointmentCard";

function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");

  useEffect(() => {
    const getAppointments = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/appointments/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setAppointments(res.data.appointments || []);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate("/");
        } else {
          setError("Unable to load your appointments. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    getAppointments();
  }, [token, logout, navigate]);

  const handleCancel = async (appointmentNo) => {
    const selected = appointments.find(
      (a) => a.appointmentNo === appointmentNo
    );

    if (!selected) return;

    try {
      const res = await axios.patch(
        `${import.meta.env.VITE_API_URL}/appointments/${selected._id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updated = res.data.appointment;

      setAppointments((prev) =>
        prev.map((a) =>
          a._id === selected._id ? updated : a
        )
      );

    } catch (err) {
      alert(err.response?.data?.message || "Cancellation failed");
    }
  };

  const filteredAppointments = appointments.filter(
    (a) =>
      (status === "All" || a.status === status) &&
      (type === "All" || a.visitType === type)
  );

  if (loading) {
    return <h2>Loading appointments...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto", padding: "20px" }}>
      <h1>My Appointments</h1>

      <div style={{
        display: "flex",
        gap: "15px",
        margin: "20px 0",
        flexWrap: "wrap"
      }}>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="All">All Status</option>
          <option value="booked">Booked</option>
          <option value="checked-in">Checked-in</option>
          <option value="in-consultation">In-consultation</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="All">All Visit Types</option>
          <option value="in-person">In-person</option>
          <option value="video">Video</option>
        </select>
      </div>

      {filteredAppointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        filteredAppointments.map((a) => (
          <AppointmentCard
            key={a._id}
            appointmentNo={a.appointmentNo}
            doctorName={a.doctorId?.name || "Doctor"}
            date={a.date}
            timeSlot={a.timeSlot}
            visitType={a.visitType}
            status={a.status}
            fee={a.fee}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
}

export default MyAppointmentsPage;

