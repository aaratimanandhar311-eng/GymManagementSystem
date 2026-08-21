import { useState } from "react";
import Sidebar from "./Sidebar";

function Payments({ setPage }) {
  const [payments, setPayments] = useState([
    {
      id: 1,
      member: "Ram Sharma",
      amount: 2000,
      date: "2026-08-18",
      status: "Paid",
    },
    {
      id: 2,
      member: "Hari Thapa",
      amount: 5000,
      date: "2026-08-17",
      status: "Paid",
    },
  ]);

  const [member, setMember] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  function addPayment() {
    if (member === "" || amount === "" || date === "") {
      alert("Please fill all fields");
      return;
    }

    const newPayment = {
      id: payments.length + 1,
      member: member,
      amount: amount,
      date: date,
      status: "Paid",
    };

    setPayments([...payments, newPayment]);

    setMember("");
    setAmount("");
    setDate("");
  }

  function deletePayment(id) {
    setPayments(
      payments.filter((payment) => payment.id !== id)
    );
  }

  return (
    <div className="dashboard-container">

      <Sidebar setPage={setPage} />

      <div className="members">

        <h1>Payments</h1>

        <div className="member-form">

          <input
            type="text"
            placeholder="Member Name"
            value={member}
            onChange={(e) => setMember(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={addPayment}>
            Add Payment
          </button>

        </div>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Member</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>

                <td>{payment.id}</td>
                <td>{payment.member}</td>
                <td>Rs. {payment.amount}</td>
                <td>{payment.date}</td>
                <td>{payment.status}</td>

                <td>
                  <button
                    onClick={() =>
                      deletePayment(payment.id)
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

export default Payments;