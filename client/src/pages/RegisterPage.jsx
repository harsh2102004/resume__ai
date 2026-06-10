import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { getApiUrl } from "../utils/api";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(getApiUrl("/api/auth/register"), {
        name,
        email,
        password,
      });
      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.request
            ? "Cannot reach the backend. Start the server and check the MongoDB connection."
            : "Registration failed. Please try again.")
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_440px]">
        <section className="animate-fade-up">
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
            Resume workspace
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Build a sharper resume with a calmer workflow.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
            Create an account to save resume reviews, tailored drafts, and
            feedback history in one focused workspace.
          </p>

          <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
            {["Instant scoring", "Job matching", "Saved history"].map(
              (item, index) => (
                <div
                  key={item}
                  className={`glass-panel animate-slide-in rounded-lg p-4 delay-${
                    (index + 1) * 100
                  }`}
                >
                  <div className="h-1.5 w-10 rounded-full bg-blue-600" />
                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    {item}
                  </p>
                </div>
              )
            )}
          </div>
        </section>

        <section className="glass-panel animate-fade-up delay-200 rounded-lg p-6 sm:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-black tracking-tight text-slate-950">
              Create Account
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Start improving your resume in a few seconds.
            </p>
          </div>

          {error && (
            <div
              className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white/90 px-3 py-3 text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white/90 px-3 py-3 text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-slate-700"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white/90 px-3 py-3 text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full rounded-lg px-4 py-3 text-sm font-bold">
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-blue-700 hover:text-teal-700">
              Sign In
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default RegisterPage;
