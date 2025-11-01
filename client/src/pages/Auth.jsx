import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/auth.css";
import { IoIosArrowForward } from "react-icons/io";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL;


const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);


  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = { fullName, email, password };


    try {
      const response = await axios.post(`${API_BASE}/api/auth/signup`, payload, { withCredentials: true, headers: { "Content-Type": "application/json" } });
      setSuccess(response.data.message);
      setError(null);
      setFullName("");
      setEmail("");
      setPassword("");
      setIsSignUp(false);

    } catch (err) {
      setError(err.response?.data?.message || "An error occurred during sign up.");
    } finally {
      setLoading(false);
    }
  };




  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = { email, password };


    try {
      const response = await axios.post(`${API_BASE}/api/auth/login`, payload, { withCredentials: true, headers: { "Content-Type": "application/json" } });
      setEmail("");
      setPassword("");
      if(response.data.success == false) {
        setError(response.data.message);
      }
      else{
        window.location.href = "/home";
      }

    } catch (err) {
      setError(err.response?.data?.message || err.message || "An error occurred during sign up.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if(success || error) {
      const timer = setTimeout(() => {
        setSuccess(null);
        setError(null);
      }, 4000); 
      return () => clearTimeout(timer);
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
        initial={{ x: "-50%" }}
        animate={{ x: isSignUp ? "50%" : "-50%" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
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
          key={isSignUp ? "signup" : "signin"}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-3xl font-semibold text-center mb-6 text-[#58647C]"
        >
          SIGN {isSignUp ? "UP" : "IN"}
        </motion.h1>

        <p className="text-center text-[#58647C] mb-10 text-m">
          "Hello there! Sign {isSignUp ? "up" : "in"} and start managing your bank items."
        </p>

        {/* Form fields */}
        <AnimatePresence mode="wait">
          {isSignUp ? (
            <motion.form
              key="signup"
              className="flex flex-col space-y-4"
              onSubmit={handleSignUpSubmit}
            >
              <label>Full Name</label>
              <input
                type="text"
                // placeholder="Full name"
                className="px-4 py-1 rounded-lg outline-none"
                name="fullName"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                required
              />

              <label>Email</label>
              <input
                type="email"
                // placeholder="Email"
                className="px-4 py-1 rounded-lg outline-none"
                name="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                // placeholder="Password"
                className="px-4 py-1 rounded-lg outline-none"
                name="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Creating Account..." : "SIGN UP NOW"}
                <IoIosArrowForward className="text-[13px] text-pink-500" />
              </button>
            </motion.form>
          ) : (
            <motion.form
              key="signin"
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col space-y-4"
            onSubmit={handleSignInSubmit}
            >

              <label>Email</label>
              <input
                type="email"
                // placeholder="Email"
                className="px-4 py-1 rounded-lg outline-none"
                name="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                // placeholder="Password"
                className="px-4 py-1 rounded-lg outline-none"
                name="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />

              <Link
                to='/forgotPassword'
                className="text-[10px] font-semibold text-gray-500 text-right"
              >
                Forgot your password?
              </Link>

              <button type="submit" disabled={loading}>
                {loading ? "LOGGING..." : "SIGN IN NOW"}
                <IoIosArrowForward className="text-[13px] text-pink-500" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Switch link */}
        <p className="text-center text-gray-500 text-[12px] font-semibold">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <Link
                onClick={() => setIsSignUp(false)}
                className="text-pink-500 font-medium hover:underline"
              >
                Login
              </Link>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <Link
                onClick={() => setIsSignUp(true)}
                className="text-pink-500 font-medium hover:underline"
              >
                Sign up
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Auth;
