
function DoctorPanel() {
  return (
    <div style={{
      maxWidth: "900px",
      margin: "40px auto",
      padding: "30px"
    }}>
      <h1>Doctor Panel</h1>

      <p>Welcome to MediSlot Doctor Dashboard.</p>

      <div style={{
        padding: "25px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        marginTop: "20px"
      }}>
        <h2>Appointment Status Updates</h2>
        <p>Doctors can manage patient appointments here.</p>
        <p>Status management will be connected to the API.</p>
      </div>
    </div>
  );
}

export default DoctorPanel;
