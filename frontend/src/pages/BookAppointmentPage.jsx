
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function BookAppointmentPage() {
  const { token } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const slots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

  useEffect(() => {
    const getDoctors = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/doctors`
        );

        setDoctors(res.data.doctors || res.data);
      } catch (error) {
        setMessage("Unable to load doctors");
      }
    };

    getDoctors();
  }, []);

  const selectedDoctor = doctors.find(
    (d) => d._id === doctor
  );

  const payableFee = selectedDoctor
    ? Math.round(
        visitType === "video"
          ? selectedDoctor.consultationFee * 0.8
          : selectedDoctor.consultationFee
      )
    : 0;

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/appointments`,
        {
          doctorId: doctor,
          date,
          timeSlot,
          visitType
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        `Appointment booked successfully! Appointment No: ${res.data.appointment.appointmentNo}`
      );

      setDoctor("");
      setDate("");
      setTimeSlot("");
      setVisitType("in-person");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Booking failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "40px auto",
      padding: "30px",
      border: "1px solid #ddd",
      borderRadius: "12px"
    }}>
      <h1>Book Appointment</h1>
      <p>Choose your doctor and preferred time slot.</p>

      <form onSubmit={handleBooking}>

        <label>Select Doctor</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        >
          <option value="">Choose Doctor</option>

          {doctors.filter(d => d.isAvailable).map(d => (
            <option key={d._id} value={d._id}>
              {d.name} - {d.specialization} (₹{d.consultationFee})
            </option>
          ))}
        </select>

        <label>Select Date</label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        />

        <label>Select Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          required
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        >
          <option value="">Choose Time</option>

          {slots.map(slot => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <label>Visit Type</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
          style={{ width: "100%", padding: "12px", margin: "10px 0" }}
        >
          <option value="in-person">In-person</option>
          <option value="video">Video</option>
        </select>

        <h2>Payable fee: ₹{payableFee}</h2>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            background: "#123b65",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          {loading ? "Booking..." : "Book Appointment"}
        </button>

      </form>

      {message && (
        <p style={{ marginTop: "20px", color: "green" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default BookAppointmentPage;

