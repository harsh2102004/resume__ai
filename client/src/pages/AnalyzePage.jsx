import React from "react";
import SmartAnalyzeForm from "../components/SmartAnalyzeForm";

const AnalyzePage = () => {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-up text-center mb-10">
          <span className="inline-flex rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-sm font-semibold text-teal-700 shadow-sm">
            Resume intelligence
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Smart Resume Analyzer
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg leading-8 text-slate-600">
            Get instant, data-driven feedback on your resume's strengths and weaknesses.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
           <SmartAnalyzeForm />
        </div>

      </div>
    </div>
  );
};

export default AnalyzePage;
