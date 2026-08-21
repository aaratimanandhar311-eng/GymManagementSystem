import Sidebar from "./Sidebar";

function Dashboard({ setPage }) {
  return (
    <div className="dashboard-container">

      <Sidebar setPage={setPage} />

      <div className="dashboard">

        <h1>Dashboard</h1>

        <div className="cards">

          <div className="card">
            <h2>50</h2>
            <p>Total Members</p>
          </div>

          <div className="card">
            <h2>42</h2>
            <p>Active Members</p>
          </div>

          <div className="card">
            <h2>5</h2>
            <p>Total Trainers</p>
          </div>

          <div className="card">
            <h2>Rs. 85,000</h2>
            <p>Total Payments</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;