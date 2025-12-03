"use client";
import { useState } from "react";

export default function SignupTabs() {
  const [mode, setMode] = useState("email");
  return (
    <>
      <h4 className="auth-title">Sign up</h4>
      <div className="auth-tabs">
        <div className={"auth-tab " + (mode === "email" ? "active" : "")} onClick={() => setMode("email")}>Email</div>
        <div className={"auth-tab " + (mode === "mobile" ? "active" : "")} onClick={() => setMode("mobile")}>Mobile Number</div>
      </div>
      <div className="mb-3">
        {mode === "email" ? (
          <input type="email" className="form-control auth-input" placeholder="Enter your Email" />
        ) : (
          <input type="tel" className="form-control auth-input" placeholder="Enter your Mobile Number" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} />
        )}
      </div>
      <a href="/signup/step2" className="btn auth-primary-btn">Get OTP</a>
      <div className="mt-3">
        <a href="#" className="btn auth-outline-btn mb-2">Continue with Google</a>
        <a href="#" className="btn auth-outline-btn">Continue with Facebook</a>
      </div>
      <p className="auth-footer mb-0">Already have an account?
        <a className="ms-1" href="/login.html">Login</a>
      </p>
    </>
  );
}
