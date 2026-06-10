import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { getApiUrl } from "../utils/api";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(getApiUrl("/api/auth/login"), {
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
            : "Login failed. Please try again")
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[440px_1fr]">
        <section className="glass-panel animate-fade-up rounded-lg p-6 sm:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-black tracking-tight text-slate-950">
              Welcome Back
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Pick up your resume work where you left off.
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
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white/90 px-3 py-3 text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full rounded-lg px-4 py-3 text-sm font-bold">
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New here?{" "}
            <Link to="/register" className="font-bold text-blue-700 hover:text-teal-700">
              Create an account
            </Link>
          </p>
        </section>

        <section className="animate-fade-up delay-200 hidden lg:block">
          <div className="max-w-xl">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
              Resume command center
            </span>
            <h1 className="mt-5 text-5xl font-black tracking-tight text-slate-950">
              Analyze. Tailor. Send with confidence.
            </h1>
            <div className="mt-8 grid gap-4">
              {[
                "Track every resume review",
                "Turn job posts into sharper bullets",
                "Keep improvements organized",
              ].map((item) => (
                <div key={item} className="lift-card rounded-lg border border-slate-200 bg-white/80 p-4">
                  <p className="font-semibold text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
