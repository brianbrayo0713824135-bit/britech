import { useEffect, useState } from "react";
import { Lock, LogOut, Trash2, CheckCircle2, Clock, RefreshCw } from "lucide-react";
import { REQUESTS_STORAGE_KEY } from "../components/Wizard";
import { useMeta } from "../lib/meta";

const ADMIN_PASSKEY = "britech2025";
const SESSION_KEY = "britech_admin_auth";

export default function Admin() {
  useMeta({
    title: "Admin Dashboard | BRITECH Technologies",
    description: "Private admin portal for managing BRITECH Technologies service requests.",
    canonical: "https://britech.ispflow.co.ke/admin",
  });

  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [requests, setRequests] = useState([]);

  function loadRequests() {
    try {
      const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
      setRequests(raw ? JSON.parse(raw) : []);
    } catch {
      setRequests([]);
    }
  }

  useEffect(() => {
    let meta = document.head.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "noindex, nofollow");
    return () => {
      meta.remove();
    };
  }, []);

  useEffect(() => {
    if (authed) loadRequests();
  }, [authed]);

  function handleLogin(e) {
    e.preventDefault();
    if (password === ADMIN_PASSKEY) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
      setLoginError("");
      setPassword("");
    } else {
      setLoginError("Incorrect admin passcode. Please try again.");
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
  }

  function toggleStatus(id) {
    const next = requests.map((r) =>
      r.id === id ? { ...r, status: r.status === "Reviewed" ? "New" : "Reviewed" } : r
    );
    setRequests(next);
    localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(next));
  }

  function removeRequest(id) {
    const next = requests.filter((r) => r.id !== id);
    setRequests(next);
    localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(next));
  }

  if (!authed) {
    return (
      <section className="section admin-section">
        <div className="admin-login-card glass-panel reveal-3d">
          <div className="admin-icon">
            <Lock size={22} />
          </div>
          <span className="section-kicker">PRIVATE ACCESS</span>
          <h1>Admin Login</h1>
          <p className="page-hero-lead">
            Sign in to view incoming website creation and service requests submitted through BRITECH Technologies.
          </p>
          <form onSubmit={handleLogin} className="admin-login-form">
            <label>
              Admin passcode
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLoginError("");
                }}
                placeholder="Enter passcode"
                required
              />
            </label>
            {loginError && <p className="wizard-error">{loginError}</p>}
            <button type="submit" className="button button-primary submit-button">
              Sign in to Dashboard
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="section admin-section">
      <div className="admin-header glass-panel">
        <div>
          <span className="section-kicker">BRITECH ADMIN</span>
          <h1>Service Requests</h1>
          <p>
            {requests.length} {requests.length === 1 ? "request" : "requests"} stored in this browser. Connect a
            backend database later to sync requests across all devices.
          </p>
        </div>
        <div className="admin-header-actions">
          <button type="button" className="button button-quiet" onClick={loadRequests}>
            <RefreshCw size={15} /> Refresh
          </button>
          <button type="button" className="button button-quiet" onClick={handleLogout}>
            <LogOut size={15} /> Logout
          </button>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="admin-empty glass-panel">
          <Clock size={28} />
          <h3>No requests yet</h3>
          <p>When a visitor submits the service request wizard, it will appear right here.</p>
        </div>
      ) : (
        <div className="admin-list">
          {requests.map((r) => (
            <article className="admin-request-card glass-panel" key={r.id}>
              <div className="admin-request-top">
                <div>
                  <span className={`admin-status ${r.status === "Reviewed" ? "is-done" : ""}`}>
                    {r.status}
                  </span>
                  <h3>{r.service}</h3>
                  <small>
                    {r.id} &middot; {new Date(r.createdAt).toLocaleString()}
                  </small>
                </div>
                <div className="admin-card-actions">
                  <button
                    type="button"
                    className="button button-quiet"
                    onClick={() => toggleStatus(r.id)}
                    title="Toggle status"
                  >
                    <CheckCircle2 size={15} /> {r.status === "Reviewed" ? "Mark New" : "Mark Reviewed"}
                  </button>
                  <button
                    type="button"
                    className="button button-quiet"
                    onClick={() => removeRequest(r.id)}
                    title="Delete request"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <div className="admin-request-meta">
                <span><strong>Name:</strong> {r.name}</span>
                <span><strong>Phone:</strong> {r.phone}</span>
                <span><strong>Email:</strong> {r.email || "Not provided"}</span>
                <span><strong>Budget:</strong> {r.budget}</span>
                <span><strong>Timeline:</strong> {r.timeline}</span>
              </div>
              <p className="admin-request-desc">
                <strong>Project details:</strong> {r.description || "None provided"}
              </p>
              {r.features && (
                <p className="admin-request-desc">
                  <strong>Features:</strong> {r.features}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
