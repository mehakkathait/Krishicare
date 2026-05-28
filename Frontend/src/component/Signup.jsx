
import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios" ;
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const Signup = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";
      const res = await axios.post(`${API_BASE}/user/register`, data);

      console.log(res.data);

      //save user
      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Signup Successfully ");
    
navigate("/dashboard");

  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Server not responding");
    }
  }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-green-50 to-green-100 px-4">

      {/* Main Card */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 border border-green-100">

        {/* Logo / Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-green-700">
             KrishiCare
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Smart Farming, Better Future
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>

          {/* Full Name */}
          <div>
            <label className="text-sm text-gray-700 font-medium">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
              {...register("fullname", { required: true })}
            />
            {errors.fullname && (
              <p className="text-red-500 text-xs mt-1">
                Full name is required
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-700 font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                Email is required
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-700 font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full mt-1 px-4 py-2 rounded-xl border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                Password is required
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-green-600 text-white font-semibold shadow-md hover:bg-green-700 hover:scale-[1.02] active:scale-95 transition duration-300"
          >
             Create Account
          </button>

          {/* Footer */}
         <p className="text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-green-600 font-medium cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Signup;