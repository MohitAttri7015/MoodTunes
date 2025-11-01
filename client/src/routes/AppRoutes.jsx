import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Auth from '../pages/Auth'
import Home from '../pages/Home'
import ForgotPassword from '../pages/ForgotPassword'    
import VerifyOTP from '../pages/VerifyOTP'
import ResetPassword from '../pages/ResetPassword'
import Music from '../pages/Music.jsx'
import ProtectedRoutes from './ProtectedRoutes'



const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Auth />} />
                <Route path="/forgotPassword" element={<ForgotPassword />} />
                <Route path="/verifyOTP" element={<VerifyOTP />} />
                <Route path="/resetPassword" element={<ResetPassword />} />
                <Route path="/home" element={<ProtectedRoutes> <Home /> </ProtectedRoutes>} />
                <Route path="/music" element={<ProtectedRoutes> <Music /> </ProtectedRoutes>} />
            </Routes>
        </Router>
    )
}

export default AppRoutes