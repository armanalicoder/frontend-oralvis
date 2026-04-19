import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { FaBackward } from "react-icons/fa";
import CircularProgress from "@mui/material/CircularProgress";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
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
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/check`, {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) {
          toast.success("you are already logged in");
          navigate("/patient-dashboard");
        }
      } catch (err) {
        console.error(err);
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/patient-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      const data = await res.json();
      if (data.success) {
        toast.success("Login Successfull");
        navigate("/patient-dashboard");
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
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" className="flex items-center mb-6 text-2xl font-semibold">
        <img className="w-20 h-10 mr-2" src="/img/oral_logo_1.png" alt="logo" />
        Healthcare
      </a>

      {loading && (
        <div className="mb-2">
          <CircularProgress size={25} />
        </div>
      )}
      <div className="w-full rounded-lg shadow shadow-gray-950 md:mt-0 sm:max-w-md xl:p-0 ">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-center">
            Login to your account
          </h1>
          <form className="space-y-4 md:space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-medium">
                Your email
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
                placeholder="abc@example.com"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium"
              >
                Password
              </label>
              <input
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                value={formData.password}
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                className="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                required
              />
            </div>
            <button
              disabled={loading}
              type="submit"
              className={`${
                loading ? "bg-blue-500" : "bg-blue-600"
              } text-white w-full p-2 rounded-md cursor-pointer`}
            >
              {loading ? "Wait..." : "Login as Patient"}
            </button>
            <div className="text-center flex justify-center item-center">
              <Link
                to="/"
                className="bg-black text-white p-2 rounded-md font-semibold w-full"
              >
                <FaBackward className="inline mb-0.5" /> Go Back
              </Link>
            </div>
            <p className="text-sm text-center font-semibold">
              Don’t have an account yet?{" "}
              <Link
                to="/register"
                className="font-medium text-primary-600 hover:underline dark:text-primary-500"
              >
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
