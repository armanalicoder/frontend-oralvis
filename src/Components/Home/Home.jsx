import React from "react";
import { Link } from "react-router-dom";
import { MdAdminPanelSettings } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
function Home() {
  return (
    <div className="h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md sm:max-w-lg p-6 sm:p-10 md:p-20 rounded-lg shadow shadow-fuchsia-600">
        <h1 className="text-center text-lg sm:text-xl md:text-2xl font-mono mb-4">
          Healthy Teeth,{" "}
          <span className="font-semibold text-fuchsia-600">Happy Life</span>
        </h1>

        <div className="flex justify-center gap-3 mb-5 flex-wrap">
          <img src="/img/oral_logo_1.png" className="h-16 sm:h-20" />
          <img src="/img/teeth.png" className="h-12 sm:h-16 my-auto" />
        </div>

        <div className="flex flex-col sm:flex-row w-full gap-3">
          <Link
            to="/admin-login"
            className="bg-black text-white p-2 rounded-md font-semibold flex items-center justify-center gap-2"
          >
            <MdAdminPanelSettings className="text-2xl" /> Admin Login
          </Link>
          <Link
            to="/patient-login"
            className="bg-black text-white p-2 rounded-md font-semibold flex items-center justify-center gap-2"
          >
            <FaUserCircle className="text-xl" /> Patient Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
