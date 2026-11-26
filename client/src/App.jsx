import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import StudentDashboard from "./pages/StudentDashboard";
import HODDashboard from "./pages/HODDashboard";
import HostelDashboard from "./pages/HostelDashboard";
import WardenDashboard from "./pages/WardenDashboard";
import InchargeHODDashboard from "./pages/InchargeHODDashboard";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/student"
          element={<StudentDashboard />}
        />

        <Route
          path="/hod"
          element={<HODDashboard />}
        />
        <Route
  path="/hostel"
  element={<HostelDashboard />}
/>
<Route
  path="/warden"
  element={<WardenDashboard />}
/>
<Route path="/inchargehod" element={<InchargeHODDashboard />} />
      </Routes>

    </BrowserRouter>

  );

}

export default App;