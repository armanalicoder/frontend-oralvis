import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function Dashboard() {
  const navigate = useNavigate();
  const [submissions, setSubmission] = useState(null);

  useEffect(() => {
    const getPatientData = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/patient`, {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) {
          setSubmission(data.submissions);
        } else {
          toast.error(data.msg);
        }
      } catch (err) {
        console.log(err);
      }
    };
    getPatientData();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/logout`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        toast.error(data.msg);
        navigate("/");
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Admin Dashboard</h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white p-2 rounded-md mb-2 cursor-pointer"
      >
        Logout
      </button>

      {/*Added wrapper for responsiveness */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2">Patient ID</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Upload Date</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {submissions?.map((s, i) => (
              <tr key={i} className="text-center border-b">
                <td className="px-4 py-2">{s?.patient.patientID}</td>
                <td className="px-4 py-2">{s?.patient.name}</td>
                <td className="px-4 py-2">
                  {new Date(s.createdAt).toLocaleDateString("en-IN")}
                </td>
                <td className="px-4 py-2">
                  <span className="bg-green-200 py-1 px-2 rounded-full">
                    {s.status}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <Link
                    to={`/admin-dashboard/view/${s._id}`}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {submissions == null ||
        (submissions.length == 0 && (
          <p className="text-center mt-2">No Data Found.</p>
        ))}
    </div>
  );
}

export default Dashboard;
