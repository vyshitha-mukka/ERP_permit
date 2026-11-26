import { useEffect, useState } from "react";

function StudentDashboard() {

  const [passes, setPasses] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [days, setDays] = useState("");

  const [rollNumber, setRollNumber] = useState("");
  const [branch, setBranch] = useState("");
  const [section, setSection] = useState("");
  const [attendance, setAttendance] = useState("");
  const [outgoingDate, setOutgoingDate] = useState("");
  const [incomingDate, setIncomingDate] = useState("");
  const [parentPhone, setParentPhone] = useState("");

  useEffect(() => {

    fetchPasses();

  }, []);

  useEffect(() => {

    if (showForm) {

      document.body.style.overflow = "hidden";

    }

    else {

      document.body.style.overflow = "auto";

    }

  }, [showForm]);

  const fetchPasses = async () => {

    const response = await fetch(
      "https://erp-epermit.onrender.com/all-passes"
    );

    const data = await response.json();

    setPasses(data);

  };

  const handleSubmit = async (e) => {

    e.preventDefault();
const passCount = passes.length + 1;

let passType = "";
if (passCount === 1) {

  passType = "1st Pass";

}

else if (passCount === 2) {

  passType = "2nd Pass";

}

else if (passCount <= 100) {

  passType = "Emergency Pass";

}

else {

  alert("Monthly Pass Limit Exceeded");

  return;

}
    const passData = {

      name,
      rollNumber,
      branch,
      section,
      attendance,
      outgoingDate,
      incomingDate,
      parentPhone,
      reason,
      days,
      passType

    };

    const response = await fetch(
      "https://erp-epermit.onrender.com/apply-pass",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(passData)

      }
    );

    const data = await response.text();

    alert("Leave Application Submitted Successfully");

    fetchPasses();

    setShowForm(false);

    setName("");
    setReason("");
    setDays("");
    setRollNumber("");
    setBranch("");
    setSection("");
    setAttendance("");
    setOutgoingDate("");
    setIncomingDate("");
    setParentPhone("");

  };

  const pendingCount = passes.filter(
    (pass) =>
      pass.status !== "Ready To Leave" &&
      pass.status !== "Rejected"
  ).length;

  const approvedCount = passes.filter(
    (pass) => pass.status === "Ready To Leave"
  ).length;

  const rejectedCount = passes.filter(
    (pass) => pass.status === "Rejected"
  ).length;

  return (

    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}

      <div className="w-64 bg-blue-700 text-white p-6">

        <h1 className="text-3xl font-bold mb-10">
          E-Permit
        </h1>

        <div className="space-y-4">

          <div className="bg-blue-800 p-3 rounded-lg">
            Dashboard
          </div>

          <div className="p-3 hover:bg-blue-800 rounded-lg cursor-pointer">
            Leave Applications
          </div>

          <div className="p-3 hover:bg-blue-800 rounded-lg cursor-pointer">
            Leave History
          </div>

          <div className="p-3 hover:bg-blue-800 rounded-lg cursor-pointer">
            Settings
          </div>
          <div className="mt-10 bg-blue-800 p-4 rounded-xl">

  <h2 className="font-bold mb-2">
    Student Status
  </h2>

  <p className="text-sm text-blue-100 leading-6">
    Apply and track your leave requests in real-time through the E-Permit portal.
  </p>

</div>

        </div>

        <button
          onClick={() => window.location.href = "/"}
          className="mt-10 bg-white text-blue-700 px-4 py-2 rounded"
        >
          Logout
        </button>

      </div>

      {/* MAIN CONTENT */}

      <div className="flex-1">

        {/* NAVBAR */}

        <div className="bg-white px-8 py-4 shadow flex justify-between items-center">

          <div>

            <h1 className="text-2xl font-bold text-gray-800">
              Welcome Back 👋
            </h1>

            <p className="text-gray-500">
              Student Leave Management System
            </p>

          </div>

          <div className="flex items-center gap-4">

            <div className="text-right">

              <h2 className="font-bold">
                {name || "Student"}
              </h2>

              <p className="text-sm text-gray-500">
                Student
              </p>

            </div>

            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

              {name ? name.charAt(0).toUpperCase() : "S"}

            </div>

          </div>

        </div>

        {/* POPUP FORM */}

        {showForm && (

          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

            <div className="bg-white p-8 rounded-2xl w-[850px] max-h-[90vh] overflow-y-auto shadow-2xl">

              <div className="flex justify-between items-center mb-6">

                <h1 className="text-2xl font-bold">
                  Apply Leave
                </h1>

                <button
                  onClick={() => setShowForm(false)}
                  className="text-red-500 text-xl"
                >
                  ✕
                </button>

              </div>

              <form onSubmit={handleSubmit}>

                <h2 className="text-lg font-semibold mb-4 text-blue-700">
                  Student Information
                </h2>

                <div className="grid grid-cols-2 gap-4">

                  <div>

                    <label className="text-sm text-gray-600">
                      Student Name
                    </label>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border p-3 rounded"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Roll Number
                    </label>

                    <input
                      type="text"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      className="w-full border p-3 rounded"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Branch
                    </label>

                    <select
  value={branch}
  onChange={(e) => setBranch(e.target.value)}
  className="w-full border p-3 rounded"
>

  <option value="">Select Branch</option>

  <option>CSE</option>

  <option>CSD</option>

  <option>CSM</option>

  <option>IT</option>

  <option>ECE</option>

  <option>EEE</option>

</select>

                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Section
                    </label>

                    <input
                      type="text"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      className="w-full border p-3 rounded"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Attendance Percentage
                    </label>

                    <input
  type="number"
  min="0"
  max="100"
  placeholder="Enter Attendance"
  value={attendance}
  onChange={(e) => setAttendance(e.target.value)}
  className="w-full border p-3 rounded"
/>
                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Parent Phone
                    </label>

                    <input
  type="tel"
  pattern="[0-9]{10}"
  maxLength="10"
  placeholder="Enter Parent Phone"
  value={parentPhone}
  onChange={(e) => setParentPhone(e.target.value)}
  className="w-full border p-3 rounded"
/>

                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Outgoing Date
                    </label>

                    <input
                      type="date"
                      value={outgoingDate}
                      onChange={(e) => setOutgoingDate(e.target.value)}
                      className="w-full border p-3 rounded"
                    />

                  </div>

                  <div>

                    <label className="text-sm text-gray-600">
                      Incoming Date
                    </label>

                    <input
                      type="date"
                      value={incomingDate}
                      onChange={(e) => setIncomingDate(e.target.value)}
                      className="w-full border p-3 rounded"
                    />

                  </div>

                </div>

                <h2 className="text-lg font-semibold mt-6 mb-4 text-blue-700">
                  Leave Information
                </h2>

                <textarea
                  placeholder="Enter Leave Reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full border p-3 rounded"
                />

                <div className="mt-4">

                  <label className="text-sm text-gray-600">
                    Number of Days
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full border p-3 rounded mt-1"
                  />

                </div>

                <div className="flex justify-end gap-4 mt-6">

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-6 py-3 rounded-lg border"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                  >
                    Submit Application
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

        <div className="p-8">

          {/* TOP BAR */}

          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-3xl font-bold">
                Student Dashboard
              </h1>

              <p className="text-gray-500">
                Manage your leave applications and track status
              </p>

            </div>

            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Apply For Leave
            </button>

          </div>

          {/* SEARCH */}

          <div className="mb-6">

            <input
              type="text"
              placeholder="Search leave applications..."
              className="w-full bg-white border p-4 rounded-xl shadow-sm"
            />

          </div>

          {/* STATS */}

         {/* STATS */}

<div className="grid grid-cols-3 gap-6 mb-8">

  {/* TOTAL PASSES */}

  <div className="bg-white p-6 rounded-xl shadow">

    <p className="text-gray-500">
      Passes Used This Month
    </p>

    <h1 className="text-4xl font-bold mt-2 text-blue-600">

      {passes.length}

    </h1>

  </div>

  {/* MONTHLY LIMIT */}

  <div className="bg-white p-6 rounded-xl shadow">

    <p className="text-gray-500">
      Monthly Pass Limit
    </p>

    <h1 className="text-4xl font-bold mt-2 text-green-600">

      2

    </h1>

  </div>

  {/* EMERGENCY PASS */}

  <div className="bg-white p-6 rounded-xl shadow">

    <p className="text-gray-500">
      Emergency Pass
    </p>

    <h1 className="text-2xl font-bold mt-4 text-orange-500">

      Available

    </h1>

  </div>

</div>

          {/* PROFILE + APPLICATIONS */}

          <div className="grid grid-cols-2 gap-6">

            {/* PROFILE */}

            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="text-2xl font-bold mb-6">
                Your Profile
              </h2>

              <div className="space-y-4 text-gray-700">

  <p>
    <strong>Name:</strong> {name}
  </p>

  <p>
    <strong>Branch:</strong> {branch}
  </p>

  <p>
    <strong>Roll No:</strong> {rollNumber}
  </p>

  <p>
    <strong>Attendance:</strong> {attendance}%
  </p>

</div>

            </div>

            {/* APPLICATIONS */}

            <div className="bg-white p-6 rounded-xl shadow">

              <h2 className="text-2xl font-bold mb-6">
                Recent Applications
              </h2>

              <div className="space-y-4 max-h-[500px] overflow-y-auto">

                {passes.length === 0 ? (

                  <div className="text-center text-gray-500 py-10">

                    No Leave Applications Yet

                  </div>

                ) : (

                  passes.map((pass) => (

                    <div
                      key={pass._id}
                      className="border rounded-xl p-5 hover:shadow-md transition"
                    >

                      <div className="flex justify-between items-start">

                        <div>

                          <h3 className="font-bold text-lg">
                            {pass.reason}
                          </h3>

                          <p className="text-gray-500 mt-1">
                            {pass.days} Days Leave
                          </p>

                          <p className="text-sm text-gray-500 mt-1">
                            Roll No: {pass.rollNumber}
                          </p>

                          <p className="text-sm text-gray-500">
                            Branch: {pass.branch}
                          </p>

                          <p className="text-sm text-gray-500">
                            Outgoing: {pass.outgoingDate}
                          </p>

                          <p className="text-sm text-gray-500">
                            Incoming: {pass.incomingDate}
                          </p>

                        </div>

                        <div className="flex flex-col items-end gap-2">

                          <span
                            className={
                              pass.status === "Ready To Leave"
                                ? "bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm"
                                : pass.status === "Rejected"
                                ? "bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm"
                                : "bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm"
                            }
                          >
                            {pass.status}
                          </span>

                          <div className="flex gap-2 text-xs">

                            <div
                              className={
                                pass.status === "Pending at HOD" ||
                                pass.status === "Pending at Hostel Manager" ||
                                pass.status === "Ready To Leave"
                                  ? "w-3 h-3 rounded-full bg-green-500"
                                  : "w-3 h-3 rounded-full bg-gray-300"
                              }
                            />

                            <div
                              className={
                                pass.status === "Pending at Hostel Manager" ||
                                pass.status === "Ready To Leave"
                                  ? "w-3 h-3 rounded-full bg-green-500"
                                  : "w-3 h-3 rounded-full bg-gray-300"
                              }
                            />

                            <div
                              className={
                                pass.status === "Ready To Leave"
                                  ? "w-3 h-3 rounded-full bg-green-500"
                                  : "w-3 h-3 rounded-full bg-gray-300"
                              }
                            />

                          </div>

                        </div>

                      </div>

                    </div>

                  ))

                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default StudentDashboard;