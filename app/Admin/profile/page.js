"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";

const AdminProfile = () => {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "Gnana Ruban",
        email: "ruban0063@gmail.com",
        password: "",
        otp: "",
    });

    const [serverOtp, setServerOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [updateMessage, setUpdateMessage] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setUpdateMessage("");
    };

    const sendOtp = () => {
        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
        setServerOtp(generatedOtp);
        setOtpSent(true);
        alert(`Dummy OTP sent to email: ${generatedOtp}`);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password && formData.otp !== serverOtp) {
            setUpdateMessage("❌ Invalid OTP. Please try again.");
            return;
        }

        setUpdateMessage("✅ Profile updated successfully.");
        setOtpSent(false);
        setServerOtp("");
    };

    // ✅ Logout Function
    const handleLogout = () => {
        // Clear any localStorage/sessionStorage/token
        localStorage.clear();
        sessionStorage.clear();

        // Redirect to login page
        router.replace("/Admin/login");
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-sm-12">
                    <div className="card shadow-sm">
                        <div className="card-header bg-warning text-dark text-center fw-bold">
                            Admin Profile
                        </div>
                        <div className="card-body bg-light">
                            <h4 className="text-center mb-4">Edit Profile</h4>

                            {updateMessage && (
                                <div className={`alert ${updateMessage.startsWith("✅") ? "alert-success" : "alert-danger"}`}>
                                    {updateMessage}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-control"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        readOnly
                                        className="form-control bg-light"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">New Password (optional)</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="form-control"
                                    />
                                </div>

                                {formData.password && !otpSent && (
                                    <div className="mb-3 text-center">
                                        <button type="button" onClick={sendOtp} className="btn btn-sm btn-warning">
                                            Send OTP
                                        </button>
                                    </div>
                                )}

                                {otpSent && (
                                    <div className="mb-3">
                                        <label className="form-label">Enter OTP</label>
                                        <input
                                            type="text"
                                            name="otp"
                                            value={formData.otp}
                                            onChange={handleChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                )}

                                <div className="d-grid gap-2 mb-2">
                                    <button type="submit" className="btn btn-warning">
                                        Update Profile
                                    </button>
                                </div>

                                <div className="d-grid gap-2">
                                    <button type="button" className="btn btn-danger">
                                        Delete Account
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="text-center mt-3">
                        <Link href="/Admin/dashboards" className="text-decoration-none me-3">
                            ← Back
                        </Link>
                        <button onClick={handleLogout} className="btn btn-outline-secondary btn-sm">
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
