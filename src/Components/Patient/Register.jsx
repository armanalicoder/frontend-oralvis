import React, { useEffect } from "react";
import { useState } from "react";
import { FaBackward } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    cpassword: "",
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

  const handleRegisterForm = async (e) => {
    e.preventDefault();
    if (
      formData.fullname != "" &&
      formData.email != "" &&
      formData.password != "" &&
      formData.cpassword != ""
    ) {
      if (formData.password == formData.cpassword) {
        setLoading(true);
        try {
          const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/register`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          });
          const data = await res.json();
          if (data.success) {
            toast.success("Registered Successfully!");
            navigate("/patient-login");
          } else {
            toast.error(data.msg);
          }
        } catch (err) {
          console.log(err);
        } finally {
          setFormData({
            fullname: "",
            email: "",
            password: "",
            cpassword: "",
          });
          setLoading(false);
        }
      } else {
        toast.error("Confirm password not match!");
      }
    } else {
      toast.error("Please Fill all the details");
    }
  };
  return (
    <div className="h-screen flex flex-col items-center justify-center py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" className="flex items-center mb-2 text-2xl font-semibold">
        <img className="w-20 h-10 mr-2" src="/img/oral_logo_1.png" alt="logo" />
        Healthcare
      </a>

      {loading && <div className="mb-2"><CircularProgress size={20} /></div>}

      <div className="w-full rounded-lg shadow shadow-gray-950 md:mt-0 sm:max-w-md xl:p-0 ">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight md:text-2xl text-center">
            Create your account
          </h1>
          <form
            className="space-y-4 md:space-y-6"
            onSubmit={handleRegisterForm}
          >
            <div>
              <label htmlFor="name" className="block mb-2 text-sm font-medium">
                Full Name
              </label>
              <input
                onChange={(e) =>
                  setFormData({ ...formData, fullname: e.target.value })
                }
                type="text"
                name="fullname"
                id="name"
                className="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                placeholder="Arman Ali"
                required
              />
            </div>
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
                type="password"
                name="password"
                id="password"
                placeholder="••••••••"
                className="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                required
              />
            </div>
            <div>
              <label
                htmlFor="cpassword"
                className="block mb-2 text-sm font-medium"
              >
                Confirm Password
              </label>
              <input
                onChange={(e) =>
                  setFormData({ ...formData, cpassword: e.target.value })
                }
                type="password"
                name="cpassword"
                id="cpassword"
                placeholder="••••••••"
                className="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                required
              />
            </div>
            <button
            disabled={loading}
              type="submit"
              className={`${loading ? 'bg-blue-500' : 'bg-blue-600'} text-white w-full p-2 rounded-md cursor-pointer`}
            >
              {loading ? "Wait...." : "Register as Patient"}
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
              Already have an account yet?{" "}
              <Link
                to="/patient-login"
                className="font-medium text-primary-600 hover:underline dark:text-primary-500"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
