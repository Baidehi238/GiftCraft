import React, {useState} from 'react'
import { User, Mail, Phone, Lock } from "lucide-react";
import { Link } from 'react-router-dom'

const SignUp = () => {
  const [signup, setSignup] = useState({
    uname:"",
    uemail:"",
    umobile:"",
    upass:"",
    cpass:""
  })
  let handleChange = (event) => {
    setSignup({...signup,[event.target.name]:event.target.value})
  }
  let handleSignup = async()=>{
    let newData ={
      email:signup.uemail,
      name:signup.uname,
      password:signup.upassword,
      phone:signup.pass
    }
    
  }
  return (
    <div>
       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#031b34] to-[#020c1b]">
      <div className="bg-[#0b2545] px-12 rounded-3xl shadow-2xl w-[650px] text-white">

        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[#163a63] flex items-center justify-center">
            <div className="w-8 h-8 bg-[#2e5c8a] rounded-full"></div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-semibold text-center mb-6">
          Sign Up
        </h2>

        {/* Username */}
        <label className="text-sm text-gray-300">Username</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-4">
          <User size={18} className="text-gray-300" />
          <input
            type="text"
            placeholder="Enter yourname"
            name="uname"
            id="uname"
            onChange={handleChange}
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Email */}
        <label className="text-sm text-gray-300">Email</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-4">
          <Mail size={18} className="text-gray-300" />
          <input
            type="email"
            name="uemail"
            id="uemail"
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Phone */}
        <label className="text-sm text-gray-300">Phone Number</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-4">
          <Phone size={18} className="text-gray-300" />
          <input
            type="text"
            id="umobile"
            name="umobile"
            placeholder="Enter phone number"
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Password */}
        <label className="text-sm text-gray-300">Password</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-4">
          <Lock size={18} className="text-gray-300" />
          <input
            type="password"
            id="upass"
            name="upass"
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Confirm Password */}
        <label className="text-sm text-gray-300">Confirm Password</label>
        <div className="flex items-center bg-[#163a63] rounded-xl px-3 mt-2 mb-6">
          <Lock size={18} className="text-gray-300" />
          <input
            type="password"
            id="cpass"
            name="cpass"
            onChange={handleChange}
            placeholder="Confirm password"
            className="w-full bg-transparent p-3 outline-none text-white placeholder-gray-400"
          />
        </div>

        {/* Button */}
        <button className="w-full bg-gradient-to-r from-blue-500 to-blue-700 py-3 rounded-xl font-semibold hover:opacity-90"
        onClick={handleSignup}>
          Sign Up
        </button>

        {/* Login Link */}
        <p className="text-center mt-6 text-sm text-gray-400">
          Already have an account?{' '}
          <span className="text-blue-400 cursor-pointer hover:underline">
           <Link to="/login"> Log in </Link>
          </span>
        </p>
      </div>
    </div>
    </div>
  )
}

export default SignUp
