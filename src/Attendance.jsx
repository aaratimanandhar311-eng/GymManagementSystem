import { useState } from "react";
import Sidebar from "./Sidebar";

function Attendance({ setPage }) {
  const [attendance, setAttendance] = useState([
    {
      id: 1,
      member: "Ram Sharma",
      date: "2026-08-21",
      status: "Present",
    },
    {
      id: 2,
      member: "Hari Thapa",
      date: "2026-08-21",
      status: "Absent",
    },
  ]);

  const [member, setMember] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  function addAttendance() {
    if (member === "" || date === "") {
      alert("Please fill all fields");
      return;
    }

    const newAttendance = {
      id: attendance.length + 1,
      member: member,
      date: date,
      status: status,
    };

    setAttendance([...attendance, newAttendance]);

    setMember("");
    setDate("");
  }

  function deleteAttendance(id) {
    setAttendance(
      attendance.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="dashboard-container">

      <Sidebar setPage={setPage} />

      <div className="members">

        <h1>Attendance</h1>

        <div className="member-form">

          <input
            type="text"
            placeholder="Member Name"
            value={member}
            onChange={(e) => setMember(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Present</option>
            <option>Absent</option>
          </select>

          <button onClick={addAttendance}>
            Add Attendance
          </button>

        </div>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Member</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((item) => (
              <tr key={item.id}>

                <td>{item.id}</td>
                <td>{item.member}</td>
                <td>{item.date}</td>
                <td>{item.status}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteAttendance(item.id)
                    }
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Attendance;