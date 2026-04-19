import React from "react";
import { MdAdminPanelSettings } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { FaBackward } from "react-icons/fa";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/admin`, {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) {
          toast.success("you are already logged in");
          navigate("/admin-dashboard");
        }
      } catch (err) {
        console.error(err);
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/admin-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Login Successfull");
        navigate("/admin-dashboard");
      } else {
        toast.error(data.msg);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setFormData({
        email: "",
        password: "",
      });
      setLoading(false)
    }
  };
  return (
    <div className="h-screen flex flex-col items-center justify-center py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" className="flex items-center mb-6 text-2xl font-semibold">
        <img className="w-20 h-10 mr-2" src="/img/oral_logo_1.png" alt="logo" />
        Healthcare
      </a>

      {loading && <div className="mb-2"><CircularProgress size={25} /></div>}
      <div className="w-full rounded-lg shadow shadow-gray-950 md:mt-0 sm:max-w-md xl:p-0 ">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-center">
            Login to your account
          </h1>
          <form className="space-y-4 md:space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium">
                Admin email
              </label>
              <input
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                type="email"
                name="email"
                id="email"
                value={formData.email}
                className="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                placeholder="admin@oralvishealthcare.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-medium">
                Admin Password
              </label>
              <input
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                type="password"
                name="password"
                value={formData.password}
                id="password"
                placeholder="••••••••"
                className="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                required
              />
            </div>
            <button
            disabled={loading}
              type="submit"
              className="bg-blue-600 text-white w-full p-2 rounded-md hover:bg-blue-700 cursor-pointer"
            >
              Login as Admin{" "}
              <MdAdminPanelSettings className="inline text-2xl" />
            </button>
            <div className="text-center flex justify-center item-center">
              <Link
                to="/"
                className="bg-black text-white p-2 rounded-md font-semibold w-full"
              >
                <FaBackward className="inline mb-0.5" /> Go Back
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
