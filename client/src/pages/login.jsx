import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [role, setRole] = useState("Student");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

  const credentials = {

    Student: {
      email: "student@epermit.com",
      password: "12345",
      route: "/student"
    },

    HOD: {
      email: "hod@epermit.com",
      password: "12345",
      route: "/hod"
    },

    "Hostel Manager": {
      email: "hostel@epermit.com",
      password: "12345",
      route: "/hostel"
    },

    Warden: {
      email: "warden@epermit.com",
      password: "12345",
      route: "/warden"
    },
    "Incharge HOD": {
  email: "incharge@epermit.com",
  password: "12345",
  route: "/inchargehod"
},

  };

  const selectedUser = credentials[role];

  if (
    email === selectedUser.email &&
    password === selectedUser.password
  ) {

    navigate(selectedUser.route);

  }

  else {

    alert("Invalid Email or Password");

  }

};

  return (

    <div className="relative min-h-screen bg-gradient-to-r from-blue-700 to-blue-500 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-[950px] grid grid-cols-2">

        {/* LEFT SIDE */}

        <div className="bg-blue-700 text-white p-12 flex flex-col justify-center">

          <h1 className="text-5xl font-bold mb-6">
            E-Permit
          </h1>

          <p className="text-lg leading-8 text-blue-100">

            Smart Leave Management System for Students,
            HODs, Hostel Managers and Wardens.

          </p>

          <div className="mt-10 space-y-4 text-blue-100">

            <p>✔ Multi-Level Approval Workflow</p>

            <p>✔ Student Leave Tracking</p>

            <p>✔ Real-Time Status Updates</p>

            <p>✔ ERP-Based Dashboard System</p>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="p-12 flex flex-col justify-center">

          <h1 className="text-5xl font-bold mb-2">
            Welcome Back 👋
          </h1>

          <p className="text-gray-500 mb-8 text-lg">
            Login to continue
          </p>

          {/* EMAIL */}

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-gray-300 p-4 rounded-2xl mb-5 outline-none focus:border-blue-600"
          />

          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border-2 border-gray-300 p-4 rounded-2xl mb-5 outline-none focus:border-blue-600"
          />

          {/* ROLE */}

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border-2 border-gray-300 p-4 rounded-2xl mb-6 outline-none focus:border-blue-600"
          >

            <option>Student</option>

            <option>HOD</option>

            <option>Hostel Manager</option>

            <option>Warden</option>
            <option>Incharge HOD</option>

          </select>

          {/* LOGIN BUTTON */}

          <button
            onClick={handleLogin}
            className="w-full bg-blue-700 hover:bg-blue-800 transition text-white py-4 rounded-2xl text-xl font-semibold"
          >
            Login
          </button>
          <div className="mt-8 bg-gray-100 p-5 rounded-2xl">

  <h2 className="font-bold text-lg mb-3">
    Demo Credentials
  </h2>

  <div className="space-y-2 text-sm text-gray-700">

    <p>
      <strong>Student:</strong>
      student@epermit.com
    </p>

    <p>
      <strong>HOD:</strong>
      hod@epermit.com
    </p>

    <p>
      <strong>Hostel Manager:</strong>
      hostel@epermit.com
    </p>
<p>
    <strong>Incharge HOD:</strong>
    incharge@epermit.com
</p>
    <p>
      <strong>Warden:</strong>
      warden@epermit.com
    </p>


    <p className="mt-3">
      <strong>Password:</strong> 12345
    </p>

  </div>

</div>

        </div>

      </div>

      {/* FOOTER */}

      <div className="fixed bottom-0 left-0 w-full bg-blue-800 text-center text-white text-sm py-3">

        © 2025 E-Permit ERP System | Developed for Campus Leave Management

      </div>

    </div>

  );

}

export default Login;