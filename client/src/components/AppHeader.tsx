import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

// Shared top bar for pages after login
function AppHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="app-header">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/dashboard" className="font-bold text-white text-lg">
          learn-auth
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          <Link to="/" className="text-teal-50 hover:text-white">
            Home
          </Link>
          <Link to="/dashboard" className="text-teal-50 hover:text-white">
            Dashboard
          </Link>
          <Link to="/profile" className="text-teal-50 hover:text-white">
            Profile
          </Link>
          <span className="hidden sm:inline text-teal-100">{user?.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="bg-orange-500 text-white px-3 py-1.5 rounded-lg hover:bg-orange-600"
          >
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
}

export default AppHeader;
