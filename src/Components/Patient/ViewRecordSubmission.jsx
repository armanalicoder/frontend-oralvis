import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function ViewRecordSubmission() {
  const navigate = useNavigate();
  const { submissionId } = useParams();
  const [submission, setSubmission] = useState(null);
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const getPatientData = async () => {
      const submissionResponse = await fetch(
        `${import.meta.env.VITE_BASE_URL}/api/patient/submission/${submissionId}`,
        {
          method: "GET",
          credentials: "include",
        }
      );
      const submissionData = await submissionResponse.json();
      if (submissionData.success) {
        setSubmission(submissionData.data);
        setPatient(submissionData.patientData);
      } else {
        toast.error(data.msg);
      }
    };
    getPatientData();
  }, [navigate]);

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="border max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-4 sm:p-6">
        <h2 className="text-center text-xl sm:text-2xl font-bold mb-6 text-gray-800 border-b pb-3">
          🧾 Your Submission Detail
        </h2>

        <div className="grid gap-6">
          {/* Patient info */}
          <div className="w-full flex flex-col sm:flex-row sm:flex-wrap sm:justify-around gap-3 sm:gap-6 text-sm sm:text-base">
            <p>
              <b>Name:</b> {patient?.name}
            </p>
            <p>
              <b>ID:</b> {patient?.pid}
            </p>
            <p>
              <b>Email:</b> {patient?.email}
            </p>
            <p className="break-words">
              <b>Notes:</b> {submission?.note}
            </p>
          </div>

          {/* Images */}
          <div className="flex flex-wrap justify-center gap-8">
            {submission?.annotations.length != 0
              ? submission?.annotations.map((image, i) => (
                  <img
                    key={i}
                    src={image.annotatedImage}
                    height={200}
                    width={200}
                    alt={`submission-${i}`}
                    className="border rounded-lg shadow"
                  />
                ))
              : submission?.imageUrl.map((image, i) => (
                  <img
                    key={i}
                    src={image}
                    height={200}
                    width={200}
                    alt={`submission-${i}`}
                    className="border rounded-lg shadow"
                  />
                ))}
          </div>
        </div>
        <Link
          to={"/patient-dashboard"}
          className="bg-black text-white p-2 rounded-md w-full flex items-center justify-center text-center mt-4"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default ViewRecordSubmission;
