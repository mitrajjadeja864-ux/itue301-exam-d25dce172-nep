
const statusColors = {
  booked: "#2563eb",
  "checked-in": "#0d9488",
  "in-consultation": "#f97316",
  completed: "#16a34a",
  cancelled: "#6b7280"
};

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const formattedDate = new Date(date).toLocaleDateString("en-GB");

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "12px",
      padding: "20px",
      margin: "15px 0",
      background: "white",
      color: "#222"
    }}>
      <h3>{appointmentNo}</h3>

      <p><b>Doctor:</b> {doctorName}</p>
      <p><b>Date:</b> {formattedDate}</p>
      <p><b>Time:</b> {timeSlot}</p>
      <p><b>Visit Type:</b> {visitType}</p>
      <p><b>Fee:</b> ₹{fee}</p>

      <span style={{
        background: statusColors[status] || "#6b7280",
        color: "white",
        padding: "6px 12px",
        borderRadius: "20px",
        fontSize: "13px"
      }}>
        {status}
      </span>

      {visitType === "video" && (
        <span style={{
          background: "#dbeafe",
          color: "#1d4ed8",
          padding: "5px 10px",
          borderRadius: "5px",
          marginLeft: "10px",
          fontSize: "12px"
        }}>
          VIDEO
        </span>
      )}

      {status === "booked" && (
        <div>
          <button
            onClick={() => onCancel(appointmentNo)}
            style={{
              marginTop: "15px",
              padding: "8px 18px",
              background: "#dc2626",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default AppointmentCard;

