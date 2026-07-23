import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="page-shell flex items-center justify-center p-6">
      <div className="card text-center p-8">
        <h1 className="brand-title text-2xl font-bold mb-2">Page not found</h1>
        <p className="text-slate-600 mb-4">That URL does not exist in this app.</p>
        <Link to="/" className="btn-primary inline-block px-4 py-2">
          Go back home
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
