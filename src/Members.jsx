import { useState } from "react";
import Sidebar from "./Sidebar";

function Members({ setPage }) {
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Ram Sharma",
      age: 22,
      phone: "9800000000",
      plan: "Monthly",
    },
    {
      id: 2,
      name: "Hari Thapa",
      age: 25,
      phone: "9811111111",
      plan: "Yearly",
    },
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState("Monthly");

  function addMember() {
    if (name === "" || age === "" || phone === "") {
      alert("Please fill all fields");
      return;
    }

    const newMember = {
      id: members.length + 1,
      name: name,
      age: age,
      phone: phone,
      plan: plan,
    };

    setMembers([...members, newMember]);

    setName("");
    setAge("");
    setPhone("");
  }

  function deleteMember(id) {
    setMembers(
      members.filter((member) => member.id !== id)
    );
  }

  return (
    <div className="dashboard-container">

      <Sidebar setPage={setPage} />

      <div className="members">

        <h1>Members</h1>

        <div className="member-form">

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
          >
            <option>Monthly</option>
            <option>3 Months</option>
            <option>6 Months</option>
            <option>Yearly</option>
          </select>

          <button onClick={addMember}>
            Add Member
          </button>

        </div>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Plan</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id}>

                <td>{member.id}</td>
                <td>{member.name}</td>
                <td>{member.age}</td>
                <td>{member.phone}</td>
                <td>{member.plan}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteMember(member.id)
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

export default Members;