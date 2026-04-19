import { useEffect, useRef, useState } from "react";
import Annotator from "./Annotator";
import { useNavigate, useParams } from "react-router-dom";
import jsPDF from "jspdf";
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";

function ViewSubmission() {
    const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { submissionId } = useParams();
  const [submission, setSubmission] = useState(null);
  const stageRefs = useRef([]);

  const handleGeneratePDF = async () => {
    setLoading(true)
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.setFontSize(16);
    pdf.setFillColor(128, 0, 128); // purple header
    pdf.rect(0, 0, 210, 30, "F"); // rectangle fill
    pdf.setTextColor(255, 255, 255); // white text
    pdf.setFontSize(20);
    pdf.text("Oral Health Screening Report", 105, 20, { align: "center" });
    pdf.setTextColor(0, 0, 0); // reset for body
    pdf.setFontSize(14);

    if (submission?.patient) {
      pdf.setFontSize(12);
      pdf.text(`Name: ${submission?.patient.name}`, 20, 40);
      pdf.text(`ID: ${submission.patient.patientID}`, 20, 50);
      pdf.text(`Email: ${submission.patient.email}`, 20, 60);
      pdf.text(`Notes: ${submission.note || "-"}`, 20, 70);
      pdf.text(
        `Upload Date & Time: ${
          new Date(submission.createdAt).toLocaleString() || "-"
        }`,
        20,
        80
      );
    }

    let x = 20;
    let y = 90;
    const imgWidth = 60;
    const imgHeight = 60;
    const margin = 10;

    submission?.imageUrl.forEach((_, i) => {
      const stage = stageRefs.current[i];
      if (stage) {
        const uri = stage.toDataURL({ pixelRatio: 2 });
        pdf.addImage(uri, "PNG", x, y, imgWidth, imgHeight);

        x += imgWidth + margin; // next image horizontally

        // agar page width exceed ho jaye to next row
        if (x + imgWidth > 200) {
          x = 20;
          y += imgHeight + margin;
        }
      }
    });

    // PDF ko blob me convert karo
    const pdfBlob = pdf.output("blob");

    // FormData me dalke backend ko bhejo
    const formData = new FormData();
    formData.append("file", pdfBlob, "report.pdf");
    formData.append("recordId", submission._id);

    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/admin/upload-report`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Report Generated Successfully!")
      } else {
        toast.error("Failed to generate report ! try again later.")
      }
    } catch (err) {
      console.log(err);
    }finally{
      setLoading(false)
    }
  };

  const handleSave = async () => {
    for (let i = 0; i < stageRefs.current.length; i++) {
      const stage = stageRefs.current[i];
      if (stage) {
        const imageUri = stage.toDataURL({
          mimeType: "image/jpeg",
          quality: 0.7,
        });

        const shapes = stage.find("Rect").map((rect) => ({
          x: rect.x(),
          y: rect.y(),
          width: rect.width(),
          height: rect.height(),
          label: rect.getAttr("label") || "unknown",
        }));
        try {
          const res = await fetch(
            `${import.meta.env.VITE_BASE_URL}/api/admin/save-annotation`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                recordId: submission._id,
                index: i,
                annotationJSON: shapes,
                annotatedImage: imageUri,
              }),
              credentials: "include",
            }
          );
          const data = await res.json();
          if (data.success) {
            toast.success(data.msg);
          } else {
            toast.error(data.msg);
          }
        } catch (err) {
          console.log(err);
        }
      }
    }
  };

  useEffect(() => {
    const getPatientData = async () => {
      try {
        const submissionResponse = await fetch(
          `${import.meta.env.VITE_BASE_URL}/api/admin/submission/${submissionId}`,
          {
            method: "GET",
            credentials: "include",
          }
        );
        const submissionData = await submissionResponse.json();
        if (submissionData.success) {
          setSubmission(submissionData.data);
        } else {
          toast.error(submissionData.msg || "Error fetching data");
        }
      } catch (err) {
        toast.error("Server error");
      }
    };
    getPatientData();
  }, [submissionId]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="border max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-3">
          🧾 Patient Details
        </h2>
        <div className="grid md:grid-cols-1 gap-8">
          {/* Left info */}
          <div className="w-full flex justify-around">
            <p>
              <b>Name:</b> {submission?.patient.name}
            </p>
            <p>
              <b>ID:</b> {submission?.patient.patientID}
            </p>
            <p>
              <b>Email:</b> {submission?.patient.email}
            </p>
            <p>
              <b>Notes:</b> {submission?.note}
            </p>
          </div>
          {loading && <div className="mb-2 flex justify-center"><CircularProgress size={20} /></div>}
          <div className="mt-6 flex gap-4">
            <button
              onClick={handleSave}
              className="cursor-pointer px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Save Annotation
            </button>
            <button
              onClick={handleGeneratePDF}
              className="px-5 py-2 cursor-pointer bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Generate PDF
            </button>
          </div>

          {/* Multiple Annotators */}
          <div className="flex justify-between flex-wrap">
            {submission?.imageUrl.map((img, i) => {
              const annotated = submission.annotations?.[i]?.annotatedImage;
              return (
                <Annotator
                  key={i}
                  imgUrl={annotated || img} // agar annotated available hai toh use karo
                  ref={(el) => (stageRefs.current[i] = el)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewSubmission;
