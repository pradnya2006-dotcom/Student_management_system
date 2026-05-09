import React, { useState } from "react";
import axios from "axios";
import { HiMail, HiLockClosed, HiEye, HiEyeOff } from "react-icons/hi";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (!password ) {
      setError("Password must be at least 6 characters.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/login", { email, password });
      setLoading(false);
      onLogin(res.data.user);
    } catch (err) {
      setLoading(false);
      setError(err?.response?.data?.message || "Invalid credentials");
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f4acb7] via-[#e66c88] to-[#5b2a86] p-6">
      <div className="relative max-w-4xl w-full bg-white/80 backdrop-blur rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left: Illustration / welcome */}
        <div className="hidden md:flex flex-col items-center justify-center gap-6 p-10 bg-gradient-to-b from-white/30 to-white/10">
          <div className="w-40 h-40 flex items-center justify-center rounded-full bg-gradient-to-tr from-[#e66c88] to-[#8c5bb0] shadow-md">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4 22v-1a4 4 0 014-4h8a4 4 0 014 4v1" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3 className="text-2xl font-bold ">Welcome to Student Manager</h3>
          <p className=" text-center max-w-xs">Manage students, assignments, and grades quickly. Secure sign in with your account.</p>
        </div>

        {/* Right: Form */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Sign in to your account</h2>
          <p className="text-sm text-slate-600 mb-6">Welcome back — please enter your details.</p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-slate-700 block mb-1">Email</label>
              <div className="relative">
                <HiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 pr-3 py-3 w-full rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#f4acb7] bg-white"
                  placeholder="you@school.edu"
                  autoComplete="email"
                  aria-required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium text-slate-700 block mb-1">Password</label>
              <div className="relative">
                <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 py-3 w-full rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#f4acb7] bg-white"
                  placeholder="Your password"
                  autoComplete="current-password"
                  aria-required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <HiEyeOff size={20} /> : <HiEye size={20} />}
                </button>
              </div>
            </div>

            {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-slate-300 text-[#e66c88] focus:ring-[#f4acb7]" />
                <span className="text-slate-700">Remember me</span>
              </label>

              <button type="button" className="text-sm text-[#5b2a86] hover:underline">Forgot password?</button>
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-[#e66c88] to-[#8c5bb0] text-white font-semibold shadow-md hover:opacity-95 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex-1 h-px bg-slate-200" />
              <span className="text-sm text-slate-500">Or continue with</span>
              <span className="flex-1 h-px bg-slate-200" />
            </div>

            <div className="flex gap-3">
              <button type="button" className="flex-1 py-2 rounded-lg border border-slate-200 bg-white text-sm hover:shadow-sm hover:border-[#e66c88]">Google</button>
              <button type="button" className="flex-1 py-2 rounded-lg border border-slate-200 bg-white text-sm hover:shadow-sm hover:border-[#8c5bb0]">Microsoft</button>
            </div>

            <p className="text-center text-sm text-slate-600">Don't have an account? <button type="button" className="text-sky-600 hover:underline">Create one</button></p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
