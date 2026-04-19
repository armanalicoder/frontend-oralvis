import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { toast } from "react-toastify";
function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [allSubmission, setAllSubmission] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    pid: "",
    email: "",
    note: "",
    image: [],
  });
  const navigate = useNavigate();
  const handleLogout = async () => {
    const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/logout`, {
      method: "GET",
      credentials: "include",
    });
    const data = await res.json();
    if (data.success) {
      toast.error(data.msg);
      navigate("/");
    }
  };
  useEffect(() => {
    const getPatientData = async () => {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/patient`, {
        method: "GET",
        credentials: "include",
      });
      const submissionResponse = await fetch(
        `${import.meta.env.VITE_BASE_URL}/api/patient/submission`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      const data = await res.json();
      const submissionData = await submissionResponse.json();
      if (submissionData.success) {
        setAllSubmission(submissionData.data);
      }
      if (data.success) {
        setFormData({
          name: data.data.name,
          pid: data.data.pid,
          email: data.data.email,
        });
      }
    };
    getPatientData();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("pid", formData.pid);
    payload.append("email", formData.email);
    payload.append("note", formData.note);

    formData.images.forEach((img) => {
      payload.append("images", img);
    });

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BASE_URL}/api/patient/records/upload`,
        {
          method: "POST",
          body: payload,
          credentials: "include",
        }
      );
      const data = await res.json();
      if (data.success) {
        toast.success(data.msg);
      } else {
        toast.error(data.msg || "Upload failed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-8 min-h-screen bg-gray-50">
      <h1 className="mb-8 text-3xl font-bold text-center text-gray-800">
        Patient Dashboard
      </h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white p-2 rounded-md mb-2 cursor-pointer"
      >
        Logout
      </button>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Upload Form */}
        <div className="w-full lg:w-1/2 bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold text-center mb-6 text-gray-700">
            Upload Form
          </h2>
          {loading && (
            <div className="mb-2 flex justify-center">
              <CircularProgress size={25} />
            </div>
          )}
          <form
            className="space-y-4"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >
            <div>
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Full Name
              </label>
              <input
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                type="text"
                id="name"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={formData.name}
                required
              />
            </div>

            <div>
              <label
                htmlFor="pid"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Patient ID
              </label>
              <input
                type="text"
                id="pid"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={formData.pid}
                readOnly
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={formData.email}
                readOnly
              />
            </div>

            <div>
              <label
                htmlFor="note"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Note
              </label>
              <textarea
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
                type="text"
                id="note"
                placeholder="Enter some note for proper checkup eg - Pain in upper molar"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={formData.note}
                required
              />
            </div>

            <div>
              <label
                htmlFor="image"
                className="block mb-2 text-sm font-medium text-gray-700"
              >
                Upload Image
              </label>
              <input
                multiple
                type="file"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    images: Array.from(e.target.files),
                  })
                }
                id="image"
                className="w-full p-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className={`w-full py-2  ${
                loading ? "bg-blue-500" : "bg-blue-600"
              } text-white rounded-lg transition cursor-pointer`}
            >
              Submit
            </button>
          </form>
        </div>

        {/* Submission Table */}
        <div className="w-full lg:w-1/2 bg-white rounded-xl shadow p-6 overflow-x-auto">
          <h2 className="text-xl font-semibold text-center mb-6 text-gray-700">
            My Submissions
          </h2>
          <table className="w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Sr.No
                </th>
                <th scope="col" className="px-4 py-3">
                  Upload Date
                </th>
                <th scope="col" className="px-4 py-3">
                  Status
                </th>
                <th scope="col" className="px-4 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {allSubmission?.map((submission, i) => {
                return (
                  <tr key={submission._id} className="border-t">
                    <td className="px-4 py-3">{i + 1}</td>
                    <td className="px-4 py-3">
                      {new Date(submission.createdAt).toLocaleDateString(
                        "en-IN"
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-xs">
                        {submission.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-blue-600 hover:underline cursor-pointer">
                      {submission.reportUrl ? <Link target="_blank" to={submission.reportUrl}>Download</Link> : <Link to={`view/${submission._id}`}>View</Link>}
                      
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {allSubmission == null ||
            (allSubmission.length == 0 && (
              <p className="text-center mt-3">No Submission Found.</p>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
