import { useEffect, useState } from "react";

function WardenDashboard() {

  const [passes, setPasses] = useState([]);
  const [selectedPass, setSelectedPass] = useState(null);

  useEffect(() => {

    fetchPasses();

  }, []);

  const fetchPasses = async () => {

    const response = await fetch(
      "https://erp-epermit.onrender.com/all-passes"
    );

    const data = await response.json();

    setPasses(data);

  };

  return (

    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}

      <div className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">

        <div>

          <h1 className="font-bold text-2xl">
            Warden Verification Portal
          </h1>

          <p className="text-sm text-blue-100">
            Verify approvals before issuing physical pass
          </p>

        </div>

        <button
          onClick={() => window.location.href = "/"}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="max-w-7xl mx-auto p-8">

        {/* TITLE */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold">
            Warden Dashboard
          </h1>

          <p className="text-gray-500">
            Check approvals and issue physical home pass
          </p>

        </div>

        {/* SUMMARY CARDS */}

        <div className="grid grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Ready To Leave
            </p>

            <h1 className="text-4xl font-bold mt-2 text-green-600">

              {
                passes.filter(
                  (pass) =>
                    pass.status === "Ready To Leave"
                ).length
              }

            </h1>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Waiting Approval
            </p>

            <h1 className="text-4xl font-bold mt-2 text-yellow-500">

              {
                passes.filter(
                  (pass) =>
                    pass.status !== "Ready To Leave" &&
                    pass.status !== "Rejected"
                ).length
              }

            </h1>

          </div>

          <div className="bg-white p-6 rounded-2xl shadow">

            <p className="text-gray-500">
              Rejected Requests
            </p>

            <h1 className="text-4xl font-bold mt-2 text-red-600">

              {
                passes.filter(
                  (pass) =>
                    pass.status === "Rejected"
                ).length
              }

            </h1>

          </div>

        </div>

        {/* DETAILS POPUP */}

        {selectedPass && (

          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

            <div className="bg-white p-8 rounded-2xl w-[750px]">

              <div className="flex justify-between items-center mb-6">

                <h1 className="text-2xl font-bold">
                  Application Details
                </h1>

                <button
                  onClick={() => setSelectedPass(null)}
                  className="text-red-500 text-xl"
                >
                  ✕
                </button>

              </div>

              <div className="grid grid-cols-2 gap-6">

  <div className="space-y-3">

    <p>
      <strong>Student Name:</strong> {selectedPass.name}
    </p>

    <p>
      <strong>Roll Number:</strong> {selectedPass.rollNumber}
    </p>

    <p>
      <strong>Branch:</strong> {selectedPass.branch}
    </p>
<p>
  <strong>Pass Type:</strong> {selectedPass.passType}
</p>
    <p>
      <strong>Section:</strong> {selectedPass.section}
    </p>

  </div>

  <div className="space-y-3">

    <p>
      <strong>Attendance:</strong> {selectedPass.attendance}%
    </p>

    <p>
      <strong>Outgoing Date:</strong> {selectedPass.outgoingDate}
    </p>

    <p>
      <strong>Incoming Date:</strong> {selectedPass.incomingDate}
    </p>

    <p>
      <strong>Parent Phone:</strong> {selectedPass.parentPhone}
    </p>

  </div>

</div>



              <div className="mt-6">

                <h2 className="font-bold mb-2">
                  Leave Reason
                </h2>

                <div className="bg-gray-100 p-4 rounded-lg">

                  {selectedPass.reason}

                </div>

              </div>

            </div>

          </div>

        )}

        {/* TABLE */}

        <div className="bg-white rounded-2xl shadow overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="text-left p-4">
                  Student
                </th>

                <th className="text-left p-4">
                  Roll No
                </th>

                <th className="text-left p-4">
                  Branch
                </th>
                <th className="p-4 text-left">
  Pass Type
</th>

                <th className="text-left p-4">
                  Parent Phone
                </th>

                <th className="text-left p-4">
                  Approval Status
                </th>

                <th className="text-left p-4">
                  Verification
                </th>

              </tr>

            </thead>

            <tbody>

              {passes.map((pass) => (

                <tr
                  key={pass._id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-4">
                    {pass.name}
                  </td>

                  <td className="p-4">
                    {pass.rollNumber}
                  </td>

                  <td className="p-4">
                    {pass.branch}
                  </td>
                  <td className="p-4">
  {pass.passType}
</td>

                  <td className="p-4">
                    {pass.parentPhone}
                  </td>

                  <td className="p-4">

                    {
                      pass.status === "Ready To Leave"
                        ? "HOD Approved & Hostel Approved"
                        : pass.status === "Pending at Hostel Manager"
                        ? "HOD Approved | Waiting Hostel Approval"
                        : pass.status === "Pending at HOD"
                        ? "Waiting HOD Approval"
                        : "Rejected"
                    }

                  </td>

                  <td className="p-4 flex gap-3">

                    <button
                      onClick={() => setSelectedPass(pass)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    >
                      View
                    </button>

                    {
                      pass.status === "Ready To Leave" ? (

                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">

                          Allow Exit

                        </span>

                      ) : (

                        <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm">

                          Do Not Allow

                        </span>

                      )
                    }

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default WardenDashboard;