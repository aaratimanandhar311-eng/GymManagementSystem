import { useState } from "react";
import Sidebar from "./Sidebar";

function Trainers({ setPage }) {
  const [trainers, setTrainers] = useState([
    {
      id: 1,
      name: "Ramesh Karki",
      phone: "9800000000",
      specialization: "Weight Training",
    },
    {
      id: 2,
      name: "Suresh Thapa",
      phone: "9811111111",
      specialization: "Cardio",
    },
  ]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialization, setSpecialization] = useState("");

  function addTrainer() {
    if (name === "" || phone === "" || specialization === "") {
      alert("Please fill all fields");
      return;
    }

    const newTrainer = {
      id: trainers.length + 1,
      name: name,
      phone: phone,
      specialization: specialization,
    };

    setTrainers([...trainers, newTrainer]);

    setName("");
    setPhone("");
    setSpecialization("");
  }

  function deleteTrainer(id) {
    setTrainers(
      trainers.filter((trainer) => trainer.id !== id)
    );
  }

  return (
    <div className="dashboard-container">

      <Sidebar setPage={setPage} />

      <div className="members">

        <h1>Trainers</h1>

        <div className="member-form">

          <input
            type="text"
            placeholder="Trainer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Specialization"
            value={specialization}
            onChange={(e) =>
              setSpecialization(e.target.value)
            }
          />

          <button onClick={addTrainer}>
            Add Trainer
          </button>

        </div>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Specialization</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {trainers.map((trainer) => (
              <tr key={trainer.id}>

                <td>{trainer.id}</td>
                <td>{trainer.name}</td>
                <td>{trainer.phone}</td>
                <td>{trainer.specialization}</td>

                <td>
                  <button
                    onClick={() =>
                      deleteTrainer(trainer.id)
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

export default Trainers;