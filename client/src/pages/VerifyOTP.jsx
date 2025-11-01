import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import '../styles/auth.css';


const API_BASE = import.meta.env.VITE_API_URL;


const CodeSphereIcon = () => (
  <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-50 mb-4">
    <circle cx="100" cy="100" r="98" stroke="white" strokeWidth="1" strokeOpacity="0.3" />
    <circle cx="100" cy="100" r="8" fill="white" />
    <text x="105" y="105" fill="black" fontSize="10" fontFamily="monospace" textAnchor="middle">5</text>
    <text x="130" y="80" fill="white" fontSize="10" fontFamily="monospace" textAnchor="middle">9</text>
    <text x="90" y="70" fill="white" fontSize="10" fontFamily="monospace" textAnchor="middle">6</text>
    <text x="70" y="110" fill="white" fontSize="10" fontFamily="monospace" textAnchor="middle">2</text>
    <text x="40" y="60" fill="white" fontSize="8" fontFamily="monospace" textAnchor="middle">38</text>
    <text x="160" y="55" fill="white" fontSize="8" fontFamily="monospace" textAnchor="middle">7</text>
  </svg>
);

const VerifyOTP = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  // ✅ Function to call API
  const VerifyOtp = async () => {
    setLoading(true);
    const finalOtp = otp.join('');
    const payload = { otp: finalOtp };

    try {
      const response = await axios.post(`${API_BASE}/api/auth/OTP`, payload, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" }
      });

      setError(null);
      setOtp(['', '', '', '', '', '']);

      if (response.data.success === false) {
        setError(response.data.message);
      } else {
        window.location.href = '/resetPassword';
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "An error occurred while verifying OTP.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Auto-submit when OTP is fully filled
  useEffect(() => {
    if (otp.every(num => num !== '')) {
      VerifyOtp();
    }
  }, [otp]);

  // ✅ Handle input change
  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input using ref
    if (value && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  // ✅ Handle backspace navigation
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center p-4">
      {/* Notification Popup */}
      <AnimatePresence>
        {error && (
          <motion.div
            key={"error"}
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className="fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg text-white text-sm font-medium z-50 bg-red-500"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-sm flex flex-col items-center">

        <CodeSphereIcon />

        {/* Text Section */}
        <div className="text-center my-8">
          <h1 className="text-white text-3xl md:text-4xl">Enter the code</h1>
          <p className="text-gray-400 mt-2 text-sm md:text-base mb-2">
            We sent you a code to your email, please enter to verify your address.
          </p>
        </div>

        {/* OTP Inputs */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              className="otp-inp w-12 h-14 sm:w-16 sm:h-20 bg-[#1a1a1a] border outline-none border-gray-700 text-white text-2xl sm:text-3xl text-center rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onFocus={(e) => e.target.select()}
              ref={(el) => (inputRefs.current[index] = el)}
            />
          ))}
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/30 backdrop-blur-sm z-50">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-white text-base font-medium">Loading...</p>
          </div>
        )}

        {/* Help Link */}
        <div className="text-center">
          <p className="text-gray-500 text-[10px]">
            GO BACK TO -{" "}
            <Link to="/forgotPassword" className="text-white underline hover:text-gray-300 tracking-[1px]">
              Forgot Password
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;