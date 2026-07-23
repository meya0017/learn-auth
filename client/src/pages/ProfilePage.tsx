import { useEffect, useState, type FormEvent } from "react";
import { updateProfile } from "../api";
import { useAuth } from "../auth";
import AppHeader from "../components/AppHeader";

function ProfilePage() {
  const { user, token, setUser } = useAuth();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("Please log in again");
      return;
    }

    if (!name.trim() || !email.trim()) {
      setError("Name and email cannot be empty");
      return;
    }

    setLoading(true);

    try {
      const data = await updateProfile(token, name.trim(), email.trim());
      setUser(data.user);
      setSuccess(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-shell">
      <AppHeader />

      <main className="max-w-3xl mx-auto p-6">
        <section className="card section-tint p-6 max-w-md">
          <h1 className="brand-title text-2xl font-bold mb-1">Profile</h1>
          <p className="text-slate-600 mb-6">Update your account details.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-700 mb-1" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-700 mb-1" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-field"
              />
            </div>

            {error && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            {success && (
              <p className="text-sm text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                {success}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-2 px-4">
              {loading ? "Saving..." : "Save changes"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default ProfilePage;
