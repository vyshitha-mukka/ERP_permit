import { useEffect, useState } from "react";

function InchargeHODDashboard() {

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

  const approvePass = async (id) => {

    await fetch(
      `https://erp-epermit.onrender.com/incharge-approve/${id}`,
      {
        method: "PUT"
      }
    );

    fetchPasses();

  };

  const rejectPass = async (id) => {

    await fetch(
      `https://erp-epermit.onrender.com/reject-pass/${id}`,
      {
        method: "PUT"
      }
    );

    fetchPasses();

  };

  const pendingPasses = passes.filter(
    (pass) => pass.status === "Pending at Incharge HOD"
  );

  return (

    <div className="min-h-screen bg-gray-100">

      <div className="bg-orange-600 text-white px-8 py-4 flex justify-between items-center">

        <div>

          <h1 className="text-2xl font-bold">
            Incharge HOD Dashboard
          </h1>

          <p className="text-sm text-orange-100">
            Temporary approval authority during HOD DND mode
          </p>

        </div>

        <button
          onClick={() => window.location.href = "/"}
          className="bg-white text-orange-600 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="p-8">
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

        <div className="bg-gray-100 p-4 rounded-lg text-gray-700">

          {selectedPass.reason}

        </div>

      </div>

    </div>

  </div>

)}
        <div className="bg-white rounded-2xl shadow overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-4 text-left">
                  Student
                </th>

                <th className="p-4 text-left">
                  Roll No
                </th>

                <th className="p-4 text-left">
                  Branch
                </th>
<th className="p-4 text-left">
  Pass Type
</th>
                <th className="p-4 text-left">
                  Days
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {pendingPasses.map((pass) => (

                <tr
                  key={pass._id}
                  className="border-t"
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
                    {pass.days}
                  </td>

                  <td className="p-4 flex gap-3">

                    <button
                      onClick={() => setSelectedPass(pass)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    >
                      View
                    </button>

                    <button
                      onClick={() => rejectPass(pass._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => approvePass(pass._id)}
                      className="bg-green-500 text-white px-4 py-2 rounded-lg"
                    >
                      Approve
                    </button>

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

export default InchargeHODDashboard;