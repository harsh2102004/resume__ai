import { Link } from "react-router-dom";

const AnalyzeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.7}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const CustomizeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.7}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.472-2.472a3.375 3.375 0 0 0-4.773-4.773L4.5 15.75l9.077-4.436z"
    />
  </svg>
);

const actions = [
  {
    to: "/analyze",
    title: "Analyze Resume",
    description: "Upload a resume and get a structured review with scoring.",
    icon: <AnalyzeIcon />,
    accent: "bg-blue-600 text-white",
  },
  {
    to: "/customize",
    title: "Tailor to Job",
    description: "Convert a job description into stronger, targeted resume copy.",
    icon: <CustomizeIcon />,
    accent: "bg-teal-600 text-white",
  },
];

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-8rem)] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="animate-fade-up grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-blue-200 bg-white/85 px-3 py-1 text-sm font-semibold text-blue-700 shadow-sm">
              AI resume studio
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Make every resume feel made for the role.
            </h1>
          </div>
          <p className="max-w-xl rounded-lg border border-slate-200 bg-white/62 p-5 text-lg leading-8 text-slate-600 shadow-sm">
            Review your resume, tune it to a job post, and keep your best work
            organized without leaving the flow.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {actions.map((action, index) => (
            <Link
              key={action.to}
              to={action.to}
              className={`group lift-card glass-panel animate-fade-up rounded-lg p-6 sm:p-7 delay-${
                (index + 1) * 100
              }`}
            >
              <div className="flex items-start gap-5">
                <div className={`rounded-lg p-3 shadow-lg ${action.accent}`}>
                  {action.icon}
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-950">
                    {action.title}
                  </h2>
                  <p className="mt-2 leading-7 text-slate-600">
                    {action.description}
                  </p>
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
                <span className="text-sm font-semibold text-slate-500">
                  Open workspace
                </span>
                <span className="rounded-full bg-slate-950 px-3 py-1 text-sm font-bold text-white transition group-hover:bg-blue-700">
                  Start
                </span>
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-6 grid gap-5 sm:grid-cols-3">
          {["Clear scoring", "Role-aware edits", "Saved results"].map(
            (item, index) => (
              <div
                key={item}
                className={`animate-fade-up rounded-lg border border-slate-200 bg-white/78 p-5 shadow-sm delay-${
                  (index + 1) * 100
                }`}
              >
                <div className="mb-4 h-1.5 w-12 rounded-full bg-amber-400" />
                <p className="font-bold text-slate-800">{item}</p>
              </div>
            )
          )}
        </section>
      </div>
    </div>
  );
}
