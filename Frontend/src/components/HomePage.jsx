import { Link } from "react-router-dom";

function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

const IconLogin = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
  </svg>
);

const IconStudents = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const IconDashboard = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const IconLogout = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4" />
  </svg>
);

function handleLogout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");
  window.location.href = "/";
}

export default function HomePage() {
  const loggedIn = isLoggedIn();

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.25),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_50%,rgba(34,197,94,0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_20%_80%,rgba(251,191,36,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2394a3b8\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />

      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 sm:p-8">
        {/* Badge */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-sm font-medium tracking-wide uppercase mb-8 animate-fade-in border border-blue-500/30">
          Attendance Management System
        </span>

        {/* Hero */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-white mb-3 tracking-tight max-w-4xl animate-slide-up">
          Root International Public School
        </h1>
        <p className="text-slate-400 text-center text-base sm:text-lg max-w-md mb-12 animate-slide-up animation-delay-100">
          Nabi Nagar Kakrar Hussainabad Road<br />Sheikhpura 811105, Bihar
        </p>

        {/* Action cards */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full max-w-3xl animate-slide-up animation-delay-200">
          {!loggedIn && (
            <Link
              to="/login"
              className="group flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:flex-1 min-h-[132px] sm:min-h-[112px] px-6 py-6 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-900 font-bold text-lg shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border-0 ring-2 ring-amber-300/50 hover:ring-amber-200/60"
            >
              <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/30 text-slate-900 group-hover:bg-white/40 group-hover:scale-110 transition-all duration-300 shadow-inner">
                <IconLogin />
              </span>
              <span>Login Teacher</span>
            </Link>
          )}

          <Link
            to={loggedIn ? "/students" : "/login?redirect=/students"}
            className="group flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:flex-1 min-h-[132px] sm:min-h-[112px] px-6 py-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 hover:from-emerald-400 hover:to-emerald-600 text-white font-bold text-lg shadow-xl shadow-emerald-900/40 hover:shadow-2xl hover:shadow-emerald-500/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border-0 ring-2 ring-emerald-400/40 hover:ring-emerald-300/50"
          >
            <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 text-white group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 shadow-inner">
              <IconStudents />
            </span>
            <span className="text-center sm:text-left">Add and Delete Student</span>
          </Link>

          <Link
            to={loggedIn ? "/dashboard" : "/login?redirect=/dashboard"}
            className="group flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:flex-1 min-h-[132px] sm:min-h-[112px] px-6 py-6 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 text-white font-bold text-lg shadow-xl shadow-blue-900/40 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border-0 ring-2 ring-blue-400/40 hover:ring-blue-300/50"
          >
            <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/20 text-white group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 shadow-inner">
              <IconDashboard />
            </span>
            <span className="text-center sm:text-left">Main Dashboard</span>
          </Link>

          {loggedIn && (
            <button
              type="button"
              onClick={handleLogout}
              className="group flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:flex-1 min-h-[132px] sm:min-h-[112px] px-6 py-6 rounded-2xl bg-slate-800/80 hover:bg-slate-700/90 text-slate-200 hover:text-white font-bold text-lg shadow-xl shadow-black/20 hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-slate-600 hover:border-slate-500 ring-2 ring-slate-600/50 hover:ring-red-500/30"
            >
              <span className="flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 text-slate-300 group-hover:text-red-300 group-hover:scale-110 transition-all duration-300 shadow-inner">
                <IconLogout />
              </span>
              <span>Logout</span>
            </button>
          )}
        </div>

        {/* Footer accent */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 h-px w-32 bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.5s ease-out forwards; opacity: 0; }
        .animation-delay-100 { animation-delay: 0.1s; }
        .animation-delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
}
