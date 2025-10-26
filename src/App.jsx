import React, { useState, useEffect } from "react";

const SESSION_KEY = "ticketapp_session";
const TICKETS_KEY = "ticketapp_tickets";
const VALID_STATUSES = ["open", "in_progress", "closed"];

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerText = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function saveTickets(t) {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(t));
}
function loadTickets() {
  try {
    return JSON.parse(localStorage.getItem(TICKETS_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function Layout({ children }) {
  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <h2>TicketApp</h2>
          <div style={{ opacity: 0.7 }}>Manage issues across teams</div>
        </div>
        <nav className="nav">
          <a href="#/">Home</a>
          <a href="#/dashboard">Dashboard</a>
          <a href="#/tickets">Tickets</a>
          <a href="#/auth/login">Login</a>
        </nav>
      </header>
      {children}
      <footer className="footer">© TicketApp — sample implementation</footer>
    </div>
  );
}

function Landing() {
  return (
    <Layout>
      <div className="hero">
        <div className="decor-circle small" aria-hidden></div>
        <h1>Organize. Track. Resolve.</h1>
        <p>
          Simple ticket management for teams. Built as sample apps in React, Vue
          and Twig.
        </p>
        <div className="cta">
          <a className="btn" href="#/auth/login">
            Login
          </a>{" "}
          <a
            className="btn"
            href="#/auth/signup"
            style={{ background: "#fff", color: "#123" }}
          >
            Get Started
          </a>
        </div>
        <img
          className="wave"
          src="/assets/wave.svg"
          alt="wave"
          onError={(e) => {
            console.error("Failed to load wave SVG");
            e.target.style.display = "none";
          }}
        />
      </div>
      <div className="card-grid">
        <div className="card">
          <h3>Features</h3>
          <p>Ticket CRUD, auth, responsive layout.</p>
        </div>
        <div className="card">
          <h3>Accessible</h3>
          <p>Semantic HTML and focus states.</p>
        </div>
        <div className="card">
          <h3>Offline-friendly</h3>
          <p>Uses localStorage for demo auth and tickets.</p>
        </div>
      </div>
    </Layout>
  );
}

function Auth({ mode }) {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password");
  const [errors, setErrors] = useState({});
  function validate() {
    const e = {};
    if (!email) e.email = "Email is required";
    if (!password || password.length < 6)
      e.password = "Password must be at least 6 chars";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  function submit(ev) {
    ev.preventDefault();
    if (!validate()) {
      toast("Check form errors");
      return;
    }
    const user = { email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    toast("Login successful");
    window.location.hash = "#/dashboard";
  }
  return (
    <div className="auth-form card">
      <h3>{mode === "login" ? "Login" : "Sign up"}</h3>
      <form onSubmit={submit} aria-live="polite">
        <div className="form-row">
          <label>
            Email
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {errors.email && <div className="field-error">{errors.email}</div>}
        </div>
        <div className="form-row">
          <label>
            Password
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {errors.password && (
            <div className="field-error">{errors.password}</div>
          )}
        </div>
        <button className="btn">
          {mode === "login" ? "Login" : "Create account"}
        </button>
      </form>
    </div>
  );
}

function Dashboard() {
  const [tickets, setTickets] = useState(loadTickets());
  useEffect(() => {
    setTickets(loadTickets());
  }, []);
  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "open").length;
  const closed = tickets.filter((t) => t.status === "closed").length;
  return (
    <Layout>
      <div className="card stats">
        <h3>Dashboard</h3>
        <div style={{ display: "flex", gap: 12 }}>
          <div className="card">
            <div className="count">{total}</div>
            <div>Total tickets</div>
          </div>
          <div className="card">
            <div className="count">{open}</div>
            <div>Open</div>
          </div>
          <div className="card">
            <div className="count">{closed}</div>
            <div>Resolved</div>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <button
            className="btn"
            onClick={() => {
              localStorage.removeItem(SESSION_KEY);
              window.location.hash = "#/auth/login";
              toast("Logged out");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </Layout>
  );
}

function Tickets() {
  const [tickets, setTickets] = useState(loadTickets());
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "open",
  });
  const [errors, setErrors] = useState({});
  useEffect(() => {
    setTickets(loadTickets());
  }, []);
  function validate(f) {
    const e = {};
    if (!f.title) e.title = "Title required";
    if (!VALID_STATUSES.includes(f.status)) e.status = "Status invalid";
    if (f.description && f.description.length > 1000)
      e.description = "Description too long";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  function create() {
    if (!validate(form)) {
      toast("Form errors");
      return;
    }
    const nt = [...tickets, { id: Date.now(), ...form }];
    saveTickets(nt);
    setTickets(nt);
    setForm({ title: "", description: "", status: "open" });
    toast("Ticket created");
  }
  function remove(id) {
    if (!confirm("Delete ticket?")) return;
    const nt = tickets.filter((t) => t.id !== id);
    saveTickets(nt);
    setTickets(nt);
    toast("Deleted");
  }
  function startEdit(t) {
    setEditing(t.id);
    setForm({ title: t.title, description: t.description, status: t.status });
  }
  function saveEdit() {
    if (!validate(form)) {
      toast("Form errors");
      return;
    }
    const nt = tickets.map((t) => (t.id === editing ? { ...t, ...form } : t));
    saveTickets(nt);
    setTickets(nt);
    setEditing(null);
    setForm({ title: "", description: "", status: "open" });
    toast("Saved");
  }
  return (
    <Layout>
      <div className="card">
        <h3>Tickets</h3>
        <div className="form-row">
          <input
            className="input"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>
        {errors.title && <div className="field-error">{errors.title}</div>}
        <div className="form-row">
          <textarea
            className="input"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          ></textarea>
        </div>
        <div className="form-row">
          <select
            className="input"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            {VALID_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        {editing ? (
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" onClick={saveEdit}>
              Save
            </button>
            <button
              className="small-btn"
              onClick={() => {
                setEditing(null);
                setForm({ title: "", description: "", status: "open" });
              }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button className="btn" onClick={create}>
            Create Ticket
          </button>
        )}
      </div>
      <div className="ticket-list" style={{ marginTop: 12 }}>
        {tickets.map((t) => (
          <div className="ticket" key={t.id}>
            <div style={{ fontWeight: 700 }}>{t.title}</div>
            <div style={{ fontSize: 13, opacity: 0.7 }}>{t.description}</div>
            <div className={`status ${t.status}`}>
              {t.status.replace("_", " ")}
            </div>
            <div className="toolbar">
              <button className="small-btn" onClick={() => startEdit(t)}>
                Edit
              </button>
              <button className="small-btn" onClick={() => remove(t.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}

function Router() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const path = (route || "#/").replace("#", "") || "/";
  const session = localStorage.getItem(SESSION_KEY);
  if (path.startsWith("/dashboard") || path.startsWith("/tickets")) {
    if (!session) {
      toast("Please login");
      window.location.hash = "#/auth/login";
      return null;
    }
  }
  if (path === "/") return <Landing />;
  if (path.startsWith("/auth/login")) return <Auth mode="login" />;
  if (path.startsWith("/auth/signup")) return <Auth mode="signup" />;
  if (path.startsWith("/dashboard")) return <Dashboard />;
  if (path.startsWith("/tickets")) return <Tickets />;
  return <Landing />;
}

export default function App() {
  return <Router />;
}
