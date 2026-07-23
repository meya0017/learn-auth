import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import LoadingScreen from "../components/LoadingScreen";

function HomePage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingScreen message="Loading learn-auth..." />;
  }

  return (
    <main className="page-shell flex items-center justify-center p-6">
      <div className="card w-full max-w-md p-8 text-center">
        <p className="text-sm text-teal-700 font-medium mb-1">Student project</p>
        <h1 className="brand-title text-3xl font-bold mb-2">learn-auth</h1>
        <p className="text-slate-600 mb-6">
          Practice project for signup, login, a dashboard, and a profile page —
          with data saved in SQL.
        </p>

        {user ? (
          <div className="space-y-3">
            <p className="text-slate-700">
              Logged in as <span className="font-semibold text-teal-700">{user.name}</span>
            </p>
            <Link to="/dashboard" className="btn-primary inline-block w-full py-2 px-4">
              Go to dashboard
            </Link>
            <Link to="/profile" className="btn-secondary inline-block w-full py-2 px-4">
              Edit profile
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <Link to="/login" className="btn-primary py-2 px-4">
              Log in
            </Link>
            <Link to="/signup" className="btn-secondary py-2 px-4">
              Create account
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default HomePage;
