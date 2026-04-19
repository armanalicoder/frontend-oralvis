import { useEffect, useState } from "react";
import Home from "./Components/Home/Home";
import { Route, Routes } from "react-router-dom";
import AdminLogin from "./Components/Admin/Login";
import PatientLogin from "./Components/Patient/Login";
import Register from "./Components/Patient/Register";
import PatientDashboard from "./Components/Patient/Dashboard";
import AdminDashboard from "./Components/Admin/Dashboard";
import ViewSubmission from "./Components/Admin/ViewSubmission";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./utils/ProtectedRoute";
import AdminProtectedRoute from "./utils/AdminProtectedRoute";
import ViewRecordSubmission from "./Components/Patient/ViewRecordSubmission";
import NotFound from "./Components/NotFound";
function App() {
  useEffect(() => {
    const ping = () => {
      fetch(`${import.meta.env.VITE_BASE_URL}/ping`)
        .then(() => console.log("Backend awake!"))
        .catch(() => console.log("Ping failed"));
    };

    ping(); // first time

    const interval = setInterval(ping, 10 * 60 * 1000); // every 10 min

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>
      <div className="container px-4 mx-auto min-h-screen">
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          limit={1}
        />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/admin-login" element={<AdminLogin />}></Route>
          <Route path="/patient-login" element={<PatientLogin />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route
            path="/patient-dashboard"
            element={
              <ProtectedRoute>
                <PatientDashboard />
              </ProtectedRoute>
            }
          ></Route>
          <Route
            path="/patient-dashboard/view/:submissionId"
            element={
              <ProtectedRoute>
                <ViewRecordSubmission />
              </ProtectedRoute>
            }
          ></Route>
          <Route
            path="/admin-dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          ></Route>
          <Route
            path="/admin-dashboard/view/:submissionId"
            element={
              <AdminProtectedRoute>
                <ViewSubmission />
              </AdminProtectedRoute>
            }
          ></Route>
          <Route path="/*" element={<NotFound />}></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
