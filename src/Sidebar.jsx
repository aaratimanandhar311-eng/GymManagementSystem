function Sidebar({ setPage }) {
  return (
    <div className="sidebar">

      <h2>GYM SYSTEM</h2>

      <p onClick={() => setPage("dashboard")}>
        🏠 Dashboard
      </p>

      <p onClick={() => setPage("members")}>
        👤 Members
      </p>

      <p onClick={() => setPage("trainers")}>
        👨‍🏫 Trainers
      </p>

      <p onClick={() => setPage("payments")}>
        💳 Payments
      </p>

      <p onClick={() => setPage("attendance")}>
        📅 Attendance
      </p>

      <p onClick={() => setPage("login")}>
        🚪 Logout
      </p>

    </div>
  );
}

export default Sidebar;