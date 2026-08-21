import { useState } from "react";

import Login from "./Login";
import Dashboard from "./Dashboard";
import Members from "./Members";
import Trainers from "./Trainers";
import Payments from "./Payment";
import Attendance from "./Attendance";

function App() {
  const [page, setPage] = useState("login");

  if (page === "login") {
    return <Login setPage={setPage} />;
  }

  if (page === "dashboard") {
    return <Dashboard setPage={setPage} />;
  }

  if (page === "members") {
    return <Members setPage={setPage} />;
  }

  if (page === "trainers") {
    return <Trainers setPage={setPage} />;
  }

  if (page === "payments") {
    return <Payments setPage={setPage} />;
  }

  if (page === "attendance") {
    return <Attendance setPage={setPage} />;
  }

  return null;
}

export default App;