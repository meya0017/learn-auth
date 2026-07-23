import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import AppHeader from "../components/AppHeader";

function DashboardPage() {
  const { user } = useAuth();

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "—";

  return (
    <div className="page-shell">
      <AppHeader />

      <main className="max-w-3xl mx-auto p-6 space-y-6">
        <section className="card section-tint p-6 bg-gradient-to-r from-teal-50 to-sky-50">
          <h1 className="brand-title text-2xl font-bold mb-2">Dashboard</h1>
          <p className="text-slate-600">
            Welcome back, <span className="font-semibold text-teal-700">{user?.name}</span>.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold text-sky-800 mb-4">Account overview</h2>

          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-teal-100 pb-2">
              <dt className="text-slate-500">Name</dt>
              <dd className="text-slate-800 font-medium">{user?.name}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-teal-100 pb-2">
              <dt className="text-slate-500">Email</dt>
              <dd className="text-slate-800 font-medium">{user?.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Joined</dt>
              <dd className="text-slate-800 font-medium">{joinedDate}</dd>
            </div>
          </dl>
        </section>

        <section className="card p-6 bg-amber-50 border-amber-200">
          <h2 className="text-lg font-semibold text-amber-900 mb-2">Quick links</h2>
          <p className="text-slate-600 text-sm mb-4">
            Edit your name or email on the profile page.
          </p>
          <Link to="/profile" className="btn-accent inline-block px-4 py-2">
            Go to profile
          </Link>
        </section>
      </main>
    </div>
  );
}

export default DashboardPage;
