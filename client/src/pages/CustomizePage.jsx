import React from "react";
import SmartCustomizeForm from "../components/SmartCustomizeForm";
import { Link } from "react-router-dom";

const HistoryIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 mr-2"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const CustomizePage = () => {
  return (
    <div className="min-h-screen">
      <div className="mx-auto w-[90%] max-w-screen-2xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="animate-fade-up mb-10 rounded-lg border border-slate-200 bg-white/70 p-5 shadow-sm md:flex md:items-center md:justify-between">
          <div className="flex-1 min-w-0">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
              Role matching
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Smart Resume Customizer
            </h1>
            <p className="mt-2 text-lg leading-8 text-slate-600">
              Tailor your resume to any job description in seconds with AI
              assistance.
            </p>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4">
            <Link
              to="/profile"
              className="lift-card flex items-center rounded-lg border border-slate-300 bg-white/90 px-4 py-2 font-semibold text-slate-700 shadow-sm"
            >
              <HistoryIcon />
              View History
            </Link>
          </div>
        </div>

        <SmartCustomizeForm />
      </div>
    </div>
  );
};

export default CustomizePage;
