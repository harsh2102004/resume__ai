import React from "react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/70 bg-white/75 backdrop-blur">
      <div className="mx-auto flex w-[90%] max-w-screen-2xl flex-col gap-2 px-4 py-6 text-center text-slate-500 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-slate-600">
          SmartResume {new Date().getFullYear()}
        </p>
        <p className="mx-auto max-w-2xl text-xs leading-5 text-slate-400">
          AI suggestions are a starting point. Review every resume detail before
          sending it.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
