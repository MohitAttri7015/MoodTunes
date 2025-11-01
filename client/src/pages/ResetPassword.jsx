import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/auth.css";
import { IoIosArrowForward } from "react-icons/io";
import axios from "axios";


const API_BASE = import.meta.env.VITE_API_URL;


const ResetPassword = () => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");




  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = { newPassword, confirmPassword };


    try {
      const response = await axios.post(`${API_BASE}/api/auth/resetPassword`, payload, { withCredentials: true, headers: { "Content-Type": "application/json" } });
      setError(null);
      setNewPassword("");
      setConfirmPassword("");
      if (response.data.success == false) {
        setError(response.data.message);
      } else {
        setSuccess(response.data.message);
      }

    } catch (err) {
      setError(err.response?.data?.message || err.message || "An error occurred during resetting password.");
    } finally {
      setLoading(false);
    }
  };



  useEffect(() => {
    if (success || error) {
      if (success) {
        const timer = setTimeout(() => {
          setSuccess(null);
          setError(null);
          window.location.href = '/';
        }, 1000);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setSuccess(null);
          setError(null);
        }, 4000);
        return () => clearTimeout(timer);
      }
    }
  }, [success, error]);


  return (
    <div className="relative flex items-center justify-center min-h-screen bg-white overflow-hidden flex-col">

      {/* ✅ Notification Popup */}
      <AnimatePresence>
        {(success || error) && (
          <motion.div
            key={success ? "success" : "error"}
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className={`fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg text-white text-sm font-medium z-50 ${success ? "bg-green-500" : "bg-red-500"
              }`}
          >
            {success || error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated background shape */}
      <motion.div
        initial={{ x: "50%" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                 w-[1100px] h-[1100px]
                 bg-[#F7F8FD] rounded-full shadow-[inset_0_0_10px_rgba(0,0,0,0.09)]"
      ></motion.div>


      {/* Animated pink circle */}
      <motion.div
        className="flex items-center justify-center w-18 h-18 rounded-full border-[15px] border-white 
                 shadow-[0_0_20px_1px_rgba(0,0,0,0.1)] z-10 relative"
        animate={{
          background: [
            "linear-gradient(45deg, #ff0077, #ff77ff)",
            "linear-gradient(45deg, #ff77ff, #ff0077)",
            "linear-gradient(45deg, #ff0077, #ff77ff)",
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        <div className="w-7 h-7 bg-white rounded-full shadow-inner" />
      </motion.div>


      {/* Auth form container */}
      <div className="relative z-10 w-[90%] max-w-md p-8 rounded-2xl ">
        {/* Title */}
        <motion.h1
          key={"ResetPassword"}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl font-semibold text-center mb-6 text-[#58647C]"
        >
          Reset Password
        </motion.h1>

        <p className="text-center text-[#58647C] mb-10 text-m">
          Enter your new password below"
        </p>


        <form
          className="flex flex-col space-y-4"
          onSubmit={handleResetPassword}
        >

          <label>New Password</label>
          <input
            type="password"
            className="px-4 py-1 rounded-lg outline-none"
            name="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            className="px-4 py-1 rounded-lg outline-none"
            name="confirmPassword"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Changing..." : "CHNAGE PASSWORD"}
            <IoIosArrowForward className="text-[13px] text-pink-500" />
          </button>
        </form>

        {/* Switch link */}
        <p className="text-center text-gray-500 text-[12px] font-semibold">
          Go Back To?{" "}
          <Link
            to='/'
            className="text-pink-500 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div >
  )
}

export default ResetPassword