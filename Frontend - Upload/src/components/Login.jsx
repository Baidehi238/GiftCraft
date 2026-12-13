import { toast } from "react-toastify";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

const Login = () => {
  let redirect = useNavigate();

  const [login, setLogin] = useState({
    username: "",
    password: "",
  });
  

  let handleLogin = async () => {
    let loginData = {
      email: login.username,
      password: login.password,
    };


    let resp = await fetch("https://api.skillsvarz.com/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    let res = await resp.json();

    if (resp.status === 200 || resp.status === 201) {
      // console.log(res)
      localStorage.setItem("user_id", JSON.stringify(res.user._id));
      localStorage.setItem("user_token", JSON.stringify(res.token));

      toast.success(res.message);
      setTimeout(() => {
        redirect("/user");
      }, 1000);
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#031b34] to-[#020c1b]">
      <div className="bg-[#0b2545] p-10 rounded-3xl shadow-2xl w-[550px] text-white">
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-5 rounded-full bg-[#163a63] flex items-center justify-center">
            <div className="w-8 h-8 bg-[#2e5c8a] rounded-full"></div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-semibold text-center mb-6">Login</h2>

        {/* Email or Username */}
        <label className="text-sm text-gray-300">Email or Username</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-4">
          <Mail size={18} className="text-gray-300" />
          <input
            type="text"
            placeholder="Enter email or username"
            id="username"
            onChange={(event) => {
              setLogin({ ...login, username: event.target.value });
            }}
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Password */}
        <label className="text-sm text-gray-300">Password</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-2">
          <Lock size={18} className="text-gray-300" />
          <input
            type="password"
            id="password"
            onChange={(event) => {
              setLogin({ ...login, username: event.target.value });
            }}
            placeholder="password"
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Forgot */}
        <div className="text-right mb-6">
          <a href="#" className="text-sm text-blue-400 hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Button */}
        <button
          className="w-full bg-gradient-to-r from-blue-500 to-blue-700 py-3 rounded-xl font-semibold hover:opacity-90"
          onClick={handleLogin}
        >
          Log in
        </button>

        {/* Signup */}
        <p className="text-center mt-6 text-sm text-gray-400">
          Don't have an account?{" "}
          <span className="text-blue-400 cursor-pointer hover:underline">
            <Link to="/signup"> Sign up</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
