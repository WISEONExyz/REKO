import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Award,
  Bell,
  Bot,
  Camera,
  CheckCircle2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Home,
  Landmark,
  LockKeyhole,
  Mail,
  Map,
  MapPin,
  Menu,
  Navigation,
  MessageCircle,
  MoreVertical,
  PackageCheck,
  Phone,
  Recycle,
  Send,
  ShieldCheck,
  Settings,
  Star,
  TrendingUp,
  User,
  XCircle,
  Truck,
  Users,
  Leaf,
  WalletCards,
  X,
} from "lucide-react";
import "./styles.css";
import { api } from "./lib/api.js";
import { materials } from "./data/materials.js";

const green = "#007a45";

function Logo({ compact = false }) {
  return (
    <div className={`logo ${compact ? "compact" : ""}`}>
      REKO <Recycle size={compact ? 18 : 26} strokeWidth={3} />
      <small>Powered by Wema ALAT</small>
    </div>
  );
}
function TypingLogo() {
  const frames = [
    "R",
    "RY",
    "RYO",
    "RYOU",
    "RYO",
    "RY",
    "R",
    "RM",
    "RME",
    "RM",
    "R",
    "RE",
    "REK",
    "REKO",
    "REK",
    "RE",
    "R",
    "RY",
    "RYO",
    "RYOU",
  ];
  const [step, setStep] = useState(0);
  useEffect(() => {
    const delay =
      step === frames.length - 1
        ? 2200
        : step === 0 || step === 6 || step === 10 || step === 16
          ? 650
          : 240;
    const timer = setTimeout(() => setStep((step + 1) % frames.length), delay);
    return () => clearTimeout(timer);
  }, [step]);
  return (
    <div className="landing-logo">
      <span>{frames[step]}</span>
      <span className="landing-emoji">
        {String.fromCodePoint(0x267b, 0xfe0f)}
      </span>
    </div>
  );
}
const landingNavLinks = [["how", "How it works"], ["collectors", "For Collectors"], ["stations", "Drop Stations"], ["pricing", "Pricing"], ["about", "About Us"]];
const landingBenefits = [[Truck, "Easy", "Pickup", "We come to you"], [ShieldCheck, "Fair &", "Transparent", "Best prices always"], [Users, "Impactful", "Community", "Cleaner communities"]];
const landingStats = [[Leaf, "10K+", "Happy Users"], [Recycle, "250K+", "Tons of Scrap Recycled"], [MapPin, "500+", "Active Drop Stations"], [null, "&#x20A6;50M+", "Value Returned to Users"]];
const landingPartners = ["ALAT", "WEMA BANK", "LAGOS RECYCLES", "GREENPOINT", "ecosystem"];
function EarnArt() {
  return <svg viewBox="0 0 600 630" role="img" aria-label="Recycling turns into earnings"><defs><radialGradient id="earnBg"><stop offset="0%" stopColor="#1f6b46"/><stop offset="100%" stopColor="#06201a"/></radialGradient><linearGradient id="coinGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffe29a"/><stop offset="100%" stopColor="#e8b64a"/></linearGradient></defs><rect width="600" height="630" fill="url(#earnBg)"/><circle cx="480" cy="110" r="140" fill="#3a9c68" opacity=".35"/><circle cx="190" cy="300" r="78" fill="#ffffff" opacity=".08" stroke="#8fe0b6" strokeWidth="3"/><text x="190" y="322" fontSize="60" textAnchor="middle" fill="#8fe0b6">&#x267B;</text><path d="M268 300 C320 258 348 258 396 288" stroke="#ffd27a" strokeWidth="4" fill="none" strokeDasharray="1 12"/><polygon points="390,276 410,288 390,301" fill="#ffd27a"/><ellipse cx="430" cy="316" rx="72" ry="23" fill="#c98f2e"/><ellipse cx="430" cy="300" rx="72" ry="23" fill="url(#coinGrad)"/><ellipse cx="430" cy="284" rx="72" ry="25" fill="url(#coinGrad)" stroke="#fff4d6" strokeWidth="2"/><text x="430" y="295" fontSize="32" fontWeight="800" textAnchor="middle" fill="#7a4e12">&#x20A6;</text><rect y="470" width="600" height="160" fill="#000" opacity=".38"/><text x="40" y="560" fontSize="42" fontWeight="800" fill="#fff">Earn as you</text><text x="40" y="606" fontSize="42" fontWeight="800" fill="#8fe0b6">recycle</text></svg>;
}
const heroSlides = [{ key: "reko", alt: "REKO logo on a stone slab", render: () => <img src="/reko-side.png" alt="REKO logo on a stone slab"/> }, { key: "earn", alt: "Recycling turns into earnings", render: () => <EarnArt/> }];
function HeroCarousel() {
  const [active, setActive] = useState(0); const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return; const timer = setTimeout(() => setActive((value) => (value + 1) % heroSlides.length), 5000); return () => clearTimeout(timer); }, [active, paused]);
  return <div className="landing-art-frame" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>{heroSlides.map((slide, index) => <div className={`carousel-slide ${index === active ? "is-active" : ""}`} key={slide.key} aria-hidden={index !== active}>{slide.render()}</div>)}<button className="carousel-arrow prev" onClick={() => setActive((value) => (value - 1 + heroSlides.length) % heroSlides.length)} aria-label="Previous slide"><ChevronLeft size={18}/></button><button className="carousel-arrow next" onClick={() => setActive((value) => (value + 1) % heroSlides.length)} aria-label="Next slide"><ChevronRight size={18}/></button><div className="carousel-dots">{heroSlides.map((slide, index) => <button key={slide.key} className={index === active ? "is-active" : ""} onClick={() => setActive(index)} aria-label={`Show ${slide.alt}`}/>)}</div></div>;
}
function Opening({ onEnter, onNavigate }) {
  return (
    <main className="landing-page">
      <div className="coded-visual">
        <div className="leaf leaf-a" />
        <div className="leaf leaf-b" />
        <div className="leaf leaf-c" />
        <div className="slab">
          <div className="coded-wordmark">
            <span>R</span>
            <span>E</span>
            <span>K</span>
            <span>O</span>
            <span className="recycle-mark">&#x267B;</span>
          </div>
        </div>
      </div>
      <header className="landing-nav">
        <TypingLogo />
        <span className="landing-powered">
          <ShieldCheck size={15} /> Powered by Wema ALAT
        </span>
        <nav>
          <a onClick={() => onNavigate?.("how")}>How it works</a>
          <a onClick={() => onNavigate?.("collectors")}>For Collectors</a>
          <a onClick={() => onNavigate?.("stations")}>Drop Stations</a>
          <a onClick={() => onNavigate?.("pricing")}>Pricing</a>
          <a onClick={() => onNavigate?.("about")}>About Us</a>
        </nav>
        <button className="primary landing-start" onClick={onEnter}>
          Get Started <ArrowRight />
        </button>
      </header>
      <section className="landing-copy">
        <span className="eyebrow">&#x267B; Recycle Today, Reap Tomorrow</span>
        <h1>
          Turn your scrap
          <br />
          into <em>value</em> <Recycle size={42} />
        </h1>
        <p>
          REKO connects you to trusted collectors,
          <br />
          fair prices, and a cleaner tomorrow.
        </p>
        <div className="landing-actions">
          <button className="primary" onClick={onEnter}>
            Request a Pickup <Truck size={17} />
          </button>
          <button className="outline" onClick={() => onNavigate?.("stations")}>
            Find Drop Stations <MapPin size={17} />
          </button>
        </div>
        <div className="landing-benefits">
          <span>
            <Truck />{" "}
            <b>
              Easy
              <br />
              Pickup
            </b>
            <small>We come to you</small>
          </span>
          <span>
            <ShieldCheck />{" "}
            <b>
              Fair &<br />
              Transparent
            </b>
            <small>Best prices always</small>
          </span>
          <span>
            <Recycle />{" "}
            <b>
              Impactful
              <br />
              Community
            </b>
            <small>Cleaner communities</small>
          </span>
        </div>
      </section>
      <section className="landing-stats">
        <span>
          <LeafIcon />
          <b>10K+</b>
          <small>Happy Users</small>
        </span>
        <span>
          <Recycle />
          <b>250K+</b>
          <small>Tons of Scrap Recycled</small>
        </span>
        <span>
          <MapPin />
          <b>500+</b>
          <small>Active Drop Stations</small>
        </span>
        <span>
          <span className="naira">&#x20A6;</span>
          <b>&#x20A6;50M+</b>
          <small>Value Returned to Users</small>
        </span>
      </section>
      <footer>
        Trusted by leading communities and organizations
        <br />
        <small>
          ALATã€€ã€€WEMA BANKã€€ã€€LAGOS RECYCLESã€€ã€€GREENPOINTã€€ã€€ecosystem
        </small>
      </footer>
    </main>
  );
}
function LeafIcon() {
  return <span className="leaf-icon">&#x267B;</span>;
}

function Auth({ onEnter }) {
  const [mode, setMode] = useState("email");
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("test.customer@reko.local");
  const [name, setName] = useState("Test Customer");
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Logo compact />
        <div className="auth-copy">
          <h1>
            Welcome back! <span>&#x1F44B;</span>
          </h1>
          <p>Sign in to continue making impact</p>
        </div>
        <div className="auth-switch">
          <button
            className={mode === "email" ? "active" : ""}
            onClick={() => setMode("email")}
          >
            <Mail />
            <b>Email</b>
          </button>
          <button
            className={mode === "phone" ? "active" : ""}
            onClick={() => setMode("phone")}
          >
            <Phone />
            <b>Phone Number</b>
          </button>
        </div>
        <div className="fields">
          <label>
            <span>{mode === "email" ? <Mail /> : <Phone />}</span>
            <input
              value={mode === "email" ? email : ""}
              onChange={(e) => mode === "email" && setEmail(e.target.value)}
              placeholder={mode === "email" ? "Email" : "Phone number"}
            />
          </label>
          <label>
            <span>
              <LockKeyhole />
            </span>
            <input type={show ? "text" : "password"} placeholder="Password" />
            <button className="icon-button" onClick={() => setShow(!show)}>
              {show ? <EyeOff /> : <Eye />}
            </button>
          </label>
        </div>
        <input
          className="demo-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Display name (demo)"
        />
        <button
          className="primary full"
          onClick={() => onEnter({ name, email })}
        >
          Continue
        </button>
        <div className="or">
          <i />
          or
          <i />
        </div>
        <button className="google" onClick={() => onEnter({ name, email })}>
          <strong>G</strong> Continue with Google
        </button>
        <p className="signup">
          Don't have an account?{" "}
          <button onClick={() => onEnter({ name, email })}>Sign up</button>
        </p>
        <small className="demo-hint">
          Hackathon demo: use a different email to create another saved user
          wallet.
        </small>
      </section>
    </main>
  );
}
const initialRequests = [
  {
    id: "#REKO-1024",
    type: "Metal",
    weight: "25 kg",
    status: "Collector assigned",
    date: "May 25, 2025 &middot; 10:00 AM",
    payout: "&#x20A6;5,250.00",
  },
  {
    id: "#REKO-1023",
    type: "Plastic",
    weight: "18 kg",
    status: "Weighed",
    date: "May 22, 2025 &middot; 4:00 PM",
    payout: "&#x20A6;2,340.00",
  },
  {
    id: "#REKO-1022",
    type: "E-Waste",
    weight: "12 kg",
    status: "Paid",
    date: "May 19, 2025 &middot; 11:30 AM",
    payout: "&#x20A6;1,560.00",
  },
];

function NotificationBell({ onMessage }) {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const ref = React.useRef(null);
  async function loadNotifications() { try { const result = await api("/notifications"); setNotifications(result.notifications || []); } catch {} }
  useEffect(() => { function closeOutside(event) { if (ref.current && !ref.current.contains(event.target)) setOpen(false); } document.addEventListener("mousedown", closeOutside); return () => document.removeEventListener("mousedown", closeOutside); }, []);
  useEffect(() => { if (!open) return; loadNotifications(); const interval = setInterval(loadNotifications, 4000); return () => clearInterval(interval); }, [open]);
  function toggle() { const next = !open; setOpen(next); if (next) loadNotifications(); }
  async function read(notification) { try { await api(`/notifications/${notification.id}/read`, { method: "PATCH" }); } catch {} setNotifications((items) => items.map((item) => item.id === notification.id ? { ...item, read: true } : item)); onMessage?.(notification.message); setOpen(false); }
  return (<div className="notification-wrap" ref={ref}><button className="bell" onClick={toggle} aria-label="Notifications" aria-expanded={open}><Bell />{notifications.some((item) => !item.read) && <i />}</button>{open && <div className="notification-dropdown" role="dialog" aria-label="Notifications"><div className="notification-dropdown-head"><b>Notifications</b><small>{notifications.length} update{notifications.length === 1 ? "" : "s"}</small></div>{notifications.length === 0 ? <p className="notification-empty">Welcome back! You have no new notifications.</p> : notifications.map((notification) => <button className={`notification-item ${notification.read ? "read" : ""}`} key={notification.id} onClick={() => read(notification)}><span className="notification-dot" /><span><b>{notification.title}</b><small>{notification.message}</small></span></button>)}</div>}</div>);
}function Dashboard({ onSignOut, onNavigate, walletId }) {
  const [requests, setRequests] = useState(initialRequests);
  const [type, setType] = useState("Metal");
  const [weight, setWeight] = useState("25");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState(false);
  const [wallet, setWallet] = useState(null);
  useEffect(() => {
    let active = true;
    const loadPickups = () => api("/pickups").then(({ pickups }) => { if (active) setRequests(pickups.map((p) => ({ id: p.id, type: p.material, weight: `${p.weight} kg`, status: p.status.replaceAll("_", " "), date: new Date(p.createdAt).toLocaleString(), payout: `₦${Number(p.collectorEstimate ?? p.estimatedPayout).toLocaleString("en-NG", { minimumFractionDigits: 2 })}` }))); }).catch(() => {});
    loadPickups();
    const interval = setInterval(loadPickups, 4000);
    return () => { active = false; clearInterval(interval); };
  }, []);
  const payout = (
    Number(weight || 0) *
    (type === "Metal"
      ? 210
      : type === "Plastic"
        ? 130
        : type === "E-Waste"
          ? 180
          : 100)
  ).toLocaleString("en-NG", { minimumFractionDigits: 2 });
  useEffect(() => {
    if (!walletId) return;
    let active = true;
    const loadWallet = () => api(`/wallets/${walletId}`).then(({ wallet: next }) => { if (active) setWallet(next); }).catch(() => setMessage("Start the API with npm run server to load wallet data."));
    loadWallet();
    const interval = setInterval(loadWallet, 4000);
    return () => { active = false; clearInterval(interval); };
  }, [walletId]);
  async function refreshWallet() {
    if (!walletId) return;
    try {
      const result = await api(`/wallets/${walletId}`);
      setWallet(result.wallet);
    } catch (error) {
      setMessage(error.message);
    }
  }
  async function simulatePayout() {
    try {
      await api(`/wallets/${walletId}/credit`, {
        method: "POST",
        body: JSON.stringify({
          amount: Number(payout.replace(/,/g, "")),
          description: `${type} recycling payout`,
        }),
      });
      await refreshWallet();
      setMessage(`Demo payout of &#x20A6;${payout} credited to your wallet.`);
    } catch (error) {
      setMessage(error.message);
    }
  }
  async function schedule() {
    const numericWeight = Number(weight || 0);
    try {
      const result = await api("/pickups", {
        method: "POST",
        body: JSON.stringify({
          material: type,
          weight: numericWeight,
          location: "12, Allen Avenue, Ikeja, Lagos",
          estimatedPayout: Number(payout.replace(/,/g, "")),
        }),
      });
      const p = result.pickup;
      setRequests((rows) => [{ id: p.id, type: p.material, weight: `${p.weight} kg`, status: p.status.replaceAll("_", " "), date: new Date(p.createdAt).toLocaleString(), payout: `₦${Number(p.estimatedPayout).toLocaleString("en-NG", { minimumFractionDigits: 2 })}` }, ...rows]);
      setMessage("Pickup request created and sent to the collector queue.");
    } catch (error) {
      setMessage(error.message);
    }
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <Logo />
        <nav>
          <button
            className="selected"
            onClick={() => onNavigate?.("dashboard")}
          >
            <Home />
            Dashboard
          </button>
          <button onClick={() => onNavigate?.("requests")}>
            <FileText />
            My Requests
          </button>
          <button onClick={() => onNavigate?.("wallet")}>
            <WalletCards />
            Wallet
          </button>
          <button onClick={() => onNavigate?.("rates")}>
            <CircleHelp />
            Rates
          </button>
          <button onClick={() => onNavigate?.("help")}>
            <CircleHelp />
            Help
          </button>
        </nav>
        <div className="top-actions">
          <NotificationBell onMessage={setMessage} />
          <button className="user-menu">
            <span>U</span>User <ChevronDown size={16} />
          </button>
          <button className="mobile-menu">
            <Menu />
          </button>
        </div>
      </header>
      <main className="dashboard">
        <section className="welcome-banner">
          <div>
            <h1>
              Welcome, User! <span>&#x1F44B;</span>
            </h1>
            <p>
              Turn your scrap into value and
              <br />
              help build a cleaner tomorrow. <Recycle size={18} />
            </p>
          </div>
          <div className="balance">
            <small>
              Wallet balance <EyeOff size={15} />
            </small>
            <strong>
              &#x20A6;
              {wallet
                ? Number(wallet.balance).toLocaleString("en-NG", {
                    minimumFractionDigits: 2,
                  })
                : "0.00"}
            </strong>
            <button
              className="primary small"
              onClick={() => onNavigate?.("wallet")}
            >
              Open Wallet
            </button>
            <button className="wallet-demo-button" onClick={simulatePayout}>
              Credit demo payout
            </button>
          </div>
          <button className="history" onClick={() => onNavigate?.("wallet")}>
            <FileText />
            <span>
              <b>Transaction history</b>
              <small>View all your transactions</small>
            </span>
            <ChevronRight />
          </button>
        </section>
        <div className="content-grid">
          <div className="main-column">
            <section className="panel pickup">
              <div className="panel-heading">
                <div className="heading-icon">
                  <Truck />
                </div>
                <span>
                  <h2>Request a Pickup</h2>
                  <p>Schedule a collector to come to you</p>
                </span>
                <ArrowRight />
              </div>
              <div className="pickup-body">
                <div className="form-area">
                  <h3>
                    <span>&#x265F;</span> Let's get your pickup details
                  </h3>
                  <p>
                    Provide a few details about your scrap and we'll handle the
                    rest.
                  </p>
                  <div className="material-row">
                    {materials.map((m) => (
                      <button
                        key={m.name}
                        className={type === m.name ? "chosen" : ""}
                        onClick={() => setType(m.name)}
                      >
                        <span>{m.icon}</span>
                        {type === m.name && <Check />}
                        <b>{m.name}</b>
                      </button>
                    ))}
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <h3>2. Estimated weight</h3>
                      <div className="weight-input">
                        <input
                          value={weight}
                          onChange={(e) => setWeight(e.target.value)}
                        />
                        <span>kg</span>
                      </div>
                      <small>Not sure? Our team will weigh it on pickup.</small>
                    </div>
                    <button className="photo-button">
                      <Camera /> Snap a photo
                    </button>
                  </div>
                  <div className="form-group">
                    <h3>3. Pickup location</h3>
                    <label className="location">
                      <MapPin />
                      <b>12, Allen Avenue, Ikeja, Lagos</b>
                      <Map />
                    </label>
                  </div>
                </div>
                <div className="estimate">
                  <h3>4. Estimated payout</h3>
                  <div className="estimate-box">
                    <p>You'll earn approximately</p>
                    <strong>&#x20A6;{payout}</strong>
                    <p>Based on current market rates</p>
                    <a>View price list</a>
                  </div>
                  <div className="note">
                    &#x24D8; Final payout may vary after
                    <br /> weighing your scrap.
                  </div>
                  <button className="primary full" onClick={schedule}>
                    Confirm & Schedule Pickup <ArrowRight />
                  </button>
                </div>
              </div>
            </section>
            <Requests requests={requests} />
          </div>
          <aside>
            <Stations />
            <Assistant open={chat} setOpen={setChat} />
          </aside>
        </div>
        {message && (
          <button className="toast" onClick={() => setMessage("")}>
            {message}
            <X size={16} />
          </button>
        )}
      </main>
      <button className="signout" onClick={onSignOut}>
        Sign out
      </button>
    </div>
  );
}
function Requests({ requests }) {
  return (
    <section className="panel requests">
      <div className="section-title">
        <h2>Recent Requests</h2>
        <a>View all</a>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Scrap type</th>
              <th>Weight</th>
              <th>Status</th>
              <th>Pickup date</th>
              <th>Estimated payout</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.slice(0, 4).map((r) => (
              <tr key={r.id}>
                <td>
                  <b>{r.id}</b>
                </td>
                <td>{r.type}</td>
                <td>{r.weight}</td>
                <td>
                  <span
                    className={`status ${r.status.replace(" ", "-").toLowerCase()}`}
                  >
                    {r.status}
                  </span>
                </td>
                <td>{r.date}</td>
                <td>{r.payout}</td>
                <td>
                  <ChevronRight size={17} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
function Stations() {
  return (
    <section className="panel stations">
      <div className="section-title">
        <h2>Nearby Drop Stations</h2>
        <a>View all</a>
      </div>
      <StationMap compact />
      {[
        ["REKO Recycling Center", "0.6 km away"],
        ["GreenPoint Drop-off Hub", "1.2 km away"],
        ["EcoDrop Station", "2.1 km away"],
      ].map((s) => (
        <div className="station" key={s[0]}>
          <MapPin />
          <span>
            <b>{s[0]}</b>
            <small>{s[1]}</small>
          </span>
          <em>Open</em>
          <ChevronRight size={17} />
        </div>
      ))}
      <button className="view-stations">
        <Map />
        View all drop stations
      </button>
    </section>
  );
}
function StationMap({ compact = false }) {
  const stations = [
    { name: "REKO", top: "26%", left: "22%" },
    { name: "GreenPoint", top: "47%", left: "69%" },
    { name: "EcoDrop", top: "69%", left: "38%" },
  ];
  return (
    <div className={`station-map-visual ${compact ? "compact" : ""}`}>
      <div className="map-water" />
      <div className="map-road road-one" />
      <div className="map-road road-two" />
      <div className="map-road road-three" />
      <div className="map-route" />
      {stations.map((station) => (
        <span className="map-marker" style={{ top: station.top, left: station.left }} key={station.name}>
          &#x267B;<small>{station.name}</small>
        </span>
      ))}
      <span className="map-user" title="Your location" />
      {!compact && <b className="map-label">Lagos drop station network</b>}
    </div>
  );
}function Assistant({ open, setOpen }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "We are always here to help with recycling and sustainability." },
    { from: "bot", text: "How can we help today?" },
  ]);
  const [loading, setLoading] = useState(false);
  async function ask(nextQuestion = question) {
    const prompt = nextQuestion.trim();
    if (!prompt || loading) return;
    setMessages((current) => [...current, { from: "user", text: prompt }]);
    setQuestion("");
    setLoading(true);
    try {
      const result = await api("/chat/sustainability", {
        method: "POST",
        body: JSON.stringify({ question: prompt }),
      });
      setMessages((current) => [...current, { from: "bot", text: result.answer }]);
    } catch (error) {
      setMessages((current) => [...current, { from: "bot", text: error.message || "Fashola is unavailable right now." }]);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      {!open && (
        <button className="chat-launcher" onClick={() => setOpen(true)} aria-label="Open Fashola chatbot">
          <Bot />
        </button>
      )}
      {open && (
        <section className="assistant floating-assistant" aria-label="Fashola sustainability chatbot">
          <div className="assistant-head fashola-head">
            <button className="chat-back" onClick={() => setOpen(false)} aria-label="Close Fashola">&lsaquo;</button>
            <span>
              <Bot />
              <b>Fashola</b>
              <small>The REKO sustainability team can also help</small>
            </span>
            <button onClick={() => setMessages([])} aria-label="Clear conversation"><MoreVertical /></button>
            <button onClick={() => setOpen(false)} aria-label="Close assistant">&times;</button>
          </div>
          <div className="chat-body fashola-body">
            {messages.map((item, index) => (
              <div className={`fashola-message ${item.from}`} key={`${item.from}-${index}`}>{item.text}</div>
            ))}
            {loading && <div className="fashola-message bot typing">Fashola is typing...</div>}
          </div>
          <form className="fashola-compose" onSubmit={(event) => { event.preventDefault(); ask(); }}>
            <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Message..." disabled={loading} />
            <button type="submit" disabled={loading || !question.trim()} aria-label="Send message"><Send size={17} /></button>
          </form>
        </section>
      )}
    </>
  );
}function ReferenceLanding({ onEnter, onNavigate }) {
  return (
    <main className="landing-page">
      <div className="landing-glow" aria-hidden="true" />
      <header className="landing-nav">
        <div className="landing-logo"><Recycle size={20} strokeWidth={2.75} />REKO</div>
        <nav aria-label="Primary">{landingNavLinks.map(([key, label]) => <button key={key} onClick={() => onNavigate?.(key)}>{label}</button>)}</nav>
        <div className="landing-nav-actions"><button className="primary" onClick={onEnter}>Get Started <ArrowRight size={16} /></button></div>
      </header>
      <section className="landing-hero">
        <div className="landing-copy"><span className="landing-eyebrow"><Leaf size={13} /> Recycle Today, Reap Tomorrow</span><h1>Turn your scrap into <em>value</em></h1><p>REKO connects you to trusted collectors, fair prices, and a cleaner tomorrow.</p><div className="landing-actions"><button className="primary" onClick={onEnter}>Request a Pickup <Truck size={17} /></button><button className="outline" onClick={() => onNavigate?.("stations")}>Find Drop Stations <MapPin size={17} /></button></div></div>
        <div className="landing-art"><HeroCarousel /></div>
      </section>
      <section className="landing-stats" aria-label="REKO impact so far">{landingStats.map(([Icon, value, label]) => <div className="landing-stat" key={label}><b>{value}</b><small>{Icon ? <Icon size={14} /> : <span className="naira">&#x20A6;</span>}{label}</small></div>)}</section>
      <section className="landing-benefits">{landingBenefits.map(([Icon, line1, line2, sub]) => <article key={line2}><span className="landing-benefit-icon"><Icon /></span><h3>{line1} {line2}</h3><p>{sub}</p></article>)}</section>
      <footer className="landing-footer"><p>Trusted by leading communities and organizations</p><div className="landing-partners">{landingPartners.map((partner) => <span key={partner}>{partner}</span>)}</div></footer>
    </main>
  );
}
function PublicHeader({ onBack, onEnter, onNavigate }) {
  return (
    <header className="public-header">
      <button className="public-logo" onClick={onBack}>
        REKO <Recycle size={23} />
      </button>
      <nav>
        <button onClick={() => onNavigate("how")}>How it works</button>
        <button onClick={() => onNavigate("collectors")}>For Collectors</button>
        <button onClick={() => onNavigate("stations")}>Drop Stations</button>
        <button onClick={() => onNavigate("pricing")}>Pricing</button>
      </nav>
      <button className="primary" onClick={onEnter}>
        Get Started <ArrowRight />
      </button>
    </header>
  );
}
function PublicPage({ type, onBack, onEnter, onNavigate }) {
  const data = {
    how: [
      "How REKO works",
      "A simple way to turn everyday scrap into value.",
      ["Tell us what you have", "We connect you", "Get paid fairly"],
    ],
    collectors: [
      "Join the REKO collector network",
      "Grow your collection business with dependable requests and transparent pricing.",
      [
        "Create your collector profile",
        "Accept pickup requests",
        "Build trust and earn",
      ],
    ],
    about: [
      "A cleaner tomorrow starts today",
      "REKO makes recycling easier for people, collectors, and communities across Nigeria.",
      ["People first", "Clear value", "Less waste"],
    ],
  }[type];
  return (
    <main className="public-page">
      <PublicHeader onBack={onBack} onEnter={onEnter} onNavigate={onNavigate} />
      <section className="public-hero">
        <span className="eyebrow">&#x267B; Recycle Today, Reap Tomorrow</span>
        <h1>{data[0]}</h1>
        <p>{data[1]}</p>
        <div className="info-cards">
          {data[2].map((x, i) => (
            <article key={x}>
              <b>0{i + 1}</b>
              <h2>{x}</h2>
              <p>
                Simple, transparent tools that help you recycle more and get
                better value from every material.
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
function StationsPage({ onBack, onEnter, onNavigate }) {
  const [q, setQ] = useState("");
  const all = [
    ["REKO Recycling Center", "Allen Avenue, Ikeja", "0.6 km away"],
    ["GreenPoint Drop-off Hub", "VI, Lagos", "1.2 km away"],
    ["EcoDrop Station", "Ikeja, Lagos", "2.1 km away"],
  ];
  const rows = all.filter((x) =>
    x.join(" ").toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <main className="public-page">
      <PublicHeader onBack={onBack} onEnter={onEnter} onNavigate={onNavigate} />
      <section className="stations-content">
        <div>
          <span className="eyebrow">&#x267B; Find a convenient drop-off point</span>
          <h1>Drop stations near you</h1>
          <p>Search by station, neighborhood, or area.</p>
          <label className="station-search">
            <MapPin />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Lagos drop stations"
            />
          </label>
          <div className="station-results">
            {rows.map((x) => (
              <article key={x[0]}>
                <MapPin />
                <span>
                  <b>{x[0]}</b>
                  <small>
                    {x[1]} &middot; {x[2]}
                  </small>
                </span>
                <ChevronRight size={16} />
              </article>
            ))}
          </div>
        </div>
        <StationMap />
      </section>
    </main>
  );
}
function PricingPage({ onBack, onEnter, onNavigate }) {
  const rates = [
    ["Metal", "&#x20A6;210", "Aluminium, copper, steel and cans"],
    ["Plastic", "&#x20A6;130", "PET bottles and clean plastics"],
    ["E-Waste", "&#x20A6;180", "Small electronics, cables and devices"],
    ["Paper", "&#x20A6;100", "Cardboard and office paper"],
  ];
  return (
    <main className="public-page">
      <PublicHeader onBack={onBack} onEnter={onEnter} onNavigate={onNavigate} />
      <section className="pricing-content">
        <span className="eyebrow">Transparent rates, better value</span>
        <h1>Know what your scrap is worth</h1>
        <p>
          Indicative rates update with market conditions. Final payout follows
          weighing at pickup.
        </p>
        <div className="rate-grid">
          {rates.map((x) => (
            <article key={x[0]}>
              <Recycle />
              <h2>{x[0]}</h2>
              <strong>
                {x[1]} <small>per kg</small>
              </strong>
              <p>{x[2]}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
function CollectorAuth({ onBack, onNavigate, onEnter }) {
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState("test.collector@reko.local");
  const [name, setName] = useState("REKO Collector");
  const [password, setPassword] = useState("collector123");
  return (
    <main className="collector-auth">
      <PublicHeader onBack={onBack} onEnter={onBack} onNavigate={onNavigate} />
      <section className="collector-card">
        <span className="eyebrow">REKO collector network</span>
        <h1>{register ? "Register as a collector" : "Collector login"}</h1>
        <p>
          {register
            ? "Join trusted collectors serving cleaner communities."
            : "Manage pickups, estimates, and released funds."}
        </p>
        {register && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Business or collector name"
          />
        )}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
        />
        <button
          className="primary full"
          onClick={() => onEnter({ name, email, password }, register)}
        >
          {register ? "Create collector account" : "Log in"}
        </button>
        {!register && <small className="demo-hint collector-demo-hint">Test collector: test.collector@reko.local / collector123</small>}
        <button className="switch-auth" onClick={() => setRegister(!register)}>
          {register
            ? "Already registered? Log in"
            : "New collector? Register here"}
        </button>
      </section>
    </main>
  );
}
function CollectorDashboard({ onSignOut, onNavigate }) {
  const [pickups, setPickups] = useState([]);
  const [estimates, setEstimates] = useState({});
  const [message, setMessage] = useState("");
  const jobFlow = ["collector_assigned", "estimate_submitted", "estimate_approved", "completed"];
  async function load() {
    try { const result = await api("/collector/pickups"); setPickups(result.pickups || []); }
    catch (error) { setMessage(error.message); }
  }
  useEffect(() => { load(); const interval = setInterval(load, 4000); return () => clearInterval(interval); }, []);
  async function submitEstimate(id) {
    try {
      const result = await api(`/collector/pickups/${id}/estimate`, { method: "POST", body: JSON.stringify({ amount: Number(estimates[id]) }) });
      setPickups((rows) => rows.map((row) => row.id === id ? result.pickup : row));
      setMessage("Estimate sent to the customer.");
    } catch (error) { setMessage(error.message); }
  }
  async function approveEstimate(id) {
    try {
      const result = await api(`/collector/pickups/${id}/approve`, { method: "POST" });
      setPickups((rows) => rows.map((row) => row.id === id ? result.pickup : row));
      setMessage("Estimate approved. Release the funds when ready.");
    } catch (error) { setMessage(error.message); }
  }
  async function releaseFunds(id) {
    try {
      const result = await api(`/collector/pickups/${id}/release`, { method: "POST" });
      setPickups((rows) => rows.map((row) => row.id === id ? result.pickup : row));
      setMessage("Funds released to the customer wallet.");
    } catch (error) { setMessage(error.message); }
  }
  const incoming = pickups.filter((pickup) => ["requested", "collector_assigned"].includes(pickup.status));
  const jobs = pickups.filter((pickup) => !["requested", "collector_assigned"].includes(pickup.status));
  const completed = pickups.filter((pickup) => pickup.status === "completed");
  const totalEarned = completed.reduce((sum, pickup) => sum + Number(pickup.collectorEstimate || pickup.estimatedPayout || 0), 0);
  const formatMoney = (amount) => `₦${Number(amount || 0).toLocaleString("en-NG", { minimumFractionDigits: 2 })}`;
  const statusLabel = (status) => status.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  const advanceIndex = (status) => Math.max(0, jobFlow.indexOf(status));
  return (
    <div className="app-shell">
      <header className="topbar">
        <Logo /><span className="role-badge">Collector</span>
        <nav>
          <button className="selected"><Home />Dashboard</button>
          <button onClick={() => setMessage("Jobs are shown in your route below.")}><PackageCheck />Jobs</button>
          <button onClick={() => setMessage(`Completed earnings: ${formatMoney(totalEarned)}`)}><WalletCards />Earnings</button>
          <button onClick={() => setMessage("Collector profile settings are coming soon.")}><User />Profile</button>
        </nav>
        <div className="top-actions">
          <NotificationBell onMessage={setMessage} />
          <button className="user-menu"><span>C</span>Collector <ChevronDown size={16} /></button>
          <button className="mobile-menu"><Menu /></button>
        </div>
      </header>
      <main className="dashboard">
        <section className="welcome-banner">
          <div><h1>Welcome back, Collector! <span>🚚</span></h1><p>You have {incoming.length} pickup request{incoming.length === 1 ? "" : "s"} waiting nearby.</p></div>
          <div className="balance"><small>Today's earnings <EyeOff size={15} /></small><strong>{formatMoney(totalEarned)}</strong><button className="primary small" onClick={() => setMessage("Payout request recorded for this demo.")}>▣ Cash out</button></div>
          <div className="collector-rating"><Star fill="currentColor" size={20} /><strong>4.9</strong><small>{completed.length} pickups completed</small></div>
        </section>
        <section className="stats-row">
          <div className="stat-card"><div className="stat-icon recycle"><PackageCheck size={20} /></div><div><strong>{jobs.length}</strong><small>Active jobs</small></div></div>
          <div className="stat-card"><div className="stat-icon pending"><Clock size={20} /></div><div><strong>{incoming.length}</strong><small>Pending requests</small></div></div>
          <div className="stat-card"><div className="stat-icon earn"><TrendingUp size={20} /></div><div><strong>{formatMoney(totalEarned)}</strong><small>Total released</small></div></div>
          <div className="stat-card"><div className="stat-icon impact"><Star size={20} /></div><div><strong>4.9 ★</strong><small>Customer rating</small></div></div>
        </section>
        <div className="content-grid">
          <div className="main-column">
            <section className="panel incoming-requests">
              <div className="panel-heading"><div className="heading-icon"><Bell /></div><span><h2>Incoming Requests</h2><p>Review customer pickups and submit a final estimate</p></span></div>
              <div className="request-list">
                {incoming.length === 0 && <p className="empty-state">You're all caught up — no pending requests right now.</p>}
                {incoming.map((pickup) => <div className="request-row" key={pickup.id}>
                  <div className="request-main"><b>{pickup.id}</b><span className="tag">{pickup.material}</span><small>{pickup.weight} kg · Assigned pickup</small><p><MapPin size={13} />{pickup.location}</p></div>
                  <div className="request-side"><strong>{formatMoney(pickup.estimatedPayout)}</strong><small>{new Date(pickup.createdAt).toLocaleString()}</small><div className="request-actions"><input className="collector-estimate-input" type="number" min="1" placeholder="Estimate" value={estimates[pickup.id] || ""} onChange={(event) => setEstimates({ ...estimates, [pickup.id]: event.target.value })} /><button className="accept" disabled={!estimates[pickup.id]} onClick={() => submitEstimate(pickup.id)}><CheckCircle2 size={15} />Send estimate</button></div></div>
                </div>)}
              </div>
            </section>
            <section className="panel active-jobs">
              <div className="panel-heading"><div className="heading-icon"><Navigation /></div><span><h2>Your Route</h2><p>Track estimates, approvals, and completed payouts</p></span></div>
              <div className="job-list">
                {jobs.length === 0 && <p className="empty-state">No active jobs yet. New assigned pickups will appear here.</p>}
                {jobs.map((pickup) => <div className="job-card" key={pickup.id}>
                  <div className="job-top"><b>{pickup.id}</b><span className={`status ${pickup.status.replaceAll("_", "-")}`}>{statusLabel(pickup.status)}</span></div>
                  <p className="job-customer">{pickup.material} · {pickup.weight} kg · {formatMoney(pickup.collectorEstimate || pickup.estimatedPayout)}</p>
                  <p className="job-address"><MapPin size={13} />{pickup.location}</p>
                  <div className="job-stepper">{jobFlow.map((step, index) => <span key={step} className={advanceIndex(pickup.status) >= index ? "done" : ""} />)}</div>
                  <div className="job-bottom"><strong>{formatMoney(pickup.collectorEstimate || pickup.estimatedPayout)}</strong>{pickup.status === "estimate_submitted" && <button className="primary small" onClick={() => approveEstimate(pickup.id)}>Approve estimate <CheckCircle2 size={14} /></button>}{pickup.status === "estimate_approved" && <button className="primary small" onClick={() => releaseFunds(pickup.id)}>Release funds <ArrowRight size={14} /></button>}{pickup.status === "completed" && <span className="released-note">Funds released</span>}</div>
                </div>)}
              </div>
            </section>
          </div>
          <aside>
            <section className="panel earnings-panel"><div className="section-title"><h2>This Week</h2><a onClick={() => setMessage(`Total released: ${formatMoney(totalEarned)}`)}>Summary</a></div><div className="earnings-chart">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => <div className="bar-col" key={day}><div className="bar" style={{ height: `${Math.max(8, Math.min(90, totalEarned / 1000 + index * 4))}px` }} /><small>{day}</small></div>)}</div><div className="earnings-total"><span>Total released</span><strong>{formatMoney(totalEarned)}</strong></div></section>
            <section className="panel profile-card"><div className="section-title"><h2>Collector Profile</h2><Settings size={18} /></div><div className="profile-row"><span className="avatar-lg">C</span><div><b>REKO Collector</b><small>Active collector account</small></div></div><div className="profile-stats"><span><Star size={16} />4.9 average rating</span><span><CheckCircle2 size={16} />Pickup workflow enabled</span><span><Award size={16} />Trusted collector</span></div></section>
          </aside>
        </div>
        {message && <button className="toast" onClick={() => setMessage("")}>{message}<X size={16} /></button>}
      </main>
      <button className="signout" onClick={onSignOut}>Sign out</button>
    </div>
  );
}function WorkspacePage({ type, onBack, onNavigate, walletId }) {
  const [openHelp, setOpenHelp] = useState(0);
  const [wallet, setWallet] = useState(null);
  const [amount, setAmount] = useState("500");
  const [biller, setBiller] = useState("Electricity");
  const [message, setMessage] = useState("");
  const content = {
    requests: [
      "My Requests",
      "Track every pickup request and payment in one place.",
    ],
    wallet: ["Wallet", "Manage your balance, payouts, and bill payments."],
    rates: [
      "Rates",
      "Understand today's indicative payout rates before you request a pickup.",
    ],
    help: [
      "Help Center",
      "Find answers about pickups, pricing, accounts, and drop stations.",
    ],
  }[type];
  const help = [
    [
      "How do pickups work?",
      "Choose a material, add your estimated weight and pickup location, then confirm your request. A collector will contact you to arrange the pickup.",
    ],
    [
      "What materials do you accept?",
      "We currently accept metal, plastic, e-waste, paper, and other reusable household materials.",
    ],
    [
      "How is payout calculated?",
      "Your estimate is based on the selected material, weight, and current market rate. Final payout follows weighing.",
    ],
  ];
  useEffect(() => {
    if (type === "wallet" && walletId)
      api(`/wallets/${walletId}`)
        .then(({ wallet: next }) => setWallet(next))
        .catch((error) => setMessage(error.message));
  }, [type, walletId]);
  async function walletAction(path, body, success) {
    try {
      const result = await api(`/wallets/${walletId}/${path}`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      setWallet(result.wallet);
      setMessage(success);
    } catch (error) {
      setMessage(error.message);
    }
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <Logo />
        <nav>
          <button onClick={() => onNavigate("dashboard")}>
            <Home />
            Dashboard
          </button>
          <button
            className={type === "requests" ? "selected" : ""}
            onClick={() => onNavigate("requests")}
          >
            <FileText />
            My Requests
          </button>
          <button
            className={type === "wallet" ? "selected" : ""}
            onClick={() => onNavigate("wallet")}
          >
            <WalletCards />
            Wallet
          </button>
          <button
            className={type === "rates" ? "selected" : ""}
            onClick={() => onNavigate("rates")}
          >
            <CircleHelp />
            Rates
          </button>
          <button
            className={type === "help" ? "selected" : ""}
            onClick={() => onNavigate("help")}
          >
            <CircleHelp />
            Help
          </button>
        </nav>
        <div className="top-actions">
          <NotificationBell onMessage={setMessage} />
          <button className="user-menu">
            <span>U</span>User <ChevronDown size={16} />
          </button>
        </div>
      </header>
      <main className="workspace-page">
        <button className="back-link" onClick={onBack}>
          &larr; Back to dashboard
        </button>
        <span className="eyebrow">REKO workspace</span>
        <h1>{content[0]}</h1>
        <p>{content[1]}</p>
        <section className="workspace-card">
          {type === "requests" && <Requests requests={initialRequests} />}{" "}
          {type === "wallet" && (
            <div className="wallet-workspace">
              <div className="wallet-summary">
                <span>Available balance</span>
                <strong>
                  &#x20A6;
                  {wallet
                    ? Number(wallet.balance).toLocaleString("en-NG", {
                        minimumFractionDigits: 2,
                      })
                    : "0.00"}
                </strong>
                <small>Mock Wema Wallet Services account</small>
                <div className="wallet-meta">
                  <span>
                    Account number
                    <br />
                    <b>0286120300</b>
                  </span>
                  <span>
                    Status
                    <br />
                    <b>Active</b>
                  </span>
                  <span>
                    Type
                    <br />
                    <b>REKO Wallet</b>
                  </span>
                </div>
                <div className="wallet-card-actions">
                  <button
                    onClick={() =>
                      setMessage("Fund wallet flow opened in demo mode.")
                    }
                  >
                    Fund wallet
                  </button>
                  <button
                    onClick={() =>
                      setMessage("Transaction history is shown below.")
                    }
                  >
                    Transaction history
                  </button>
                </div>
              </div>
              <div className="wallet-favorites">
                <h2>My favourites</h2>
                <div>
                  <button
                    onClick={() => setMessage("Create account flow opened.")}
                  >
                    <span>&#x1F3E6;</span>Create Account
                  </button>
                  <button onClick={() => setMessage("Send money flow opened.")}>
                    <span>&#x1F4B8;</span>Send Money
                  </button>
                  <button onClick={() => setBiller("Mobile data")}>
                    <span>&#x1F4F1;</span>Airtime & Data
                  </button>
                  <button onClick={() => setBiller("Electricity")}>
                    <span>&#x26A1;</span>Pay Electricity
                  </button>
                </div>
              </div>
              <div className="wallet-actions">
                <h2>Use your wallet</h2>
                <p>
                  Test credits from recycling payouts and debits for everyday
                  bills.
                </p>
                <div className="wallet-form">
                  <label>
                    Amount (&#x20A6;)
                    <input
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      type="number"
                      min="1"
                    />
                  </label>
                  <label>
                    Biller
                    <select
                      value={biller}
                      onChange={(e) => setBiller(e.target.value)}
                    >
                      <option>Electricity</option>
                      <option>Mobile data</option>
                      <option>Airtime</option>
                      <option>Other bill</option>
                    </select>
                  </label>
                </div>
                <div className="wallet-buttons">
                  <button
                    className="primary"
                    onClick={() =>
                      walletAction(
                        "credit",
                        {
                          amount: Number(amount),
                          description: "Demo recycling payout",
                        },
                        "Demo payout credited to wallet.",
                      )
                    }
                  >
                    Credit recycling payout
                  </button>
                  <button
                    className="outline"
                    onClick={() =>
                      walletAction(
                        "pay-bills",
                        { amount: Number(amount), biller },
                        `${biller} payment completed in demo mode.`,
                      )
                    }
                  >
                    Pay bills
                  </button>
                  <button
                    className="outline"
                    onClick={() =>
                      walletAction(
                        "debit",
                        {
                          amount: Number(amount),
                          description: "Demo withdrawal",
                        },
                        "Demo withdrawal completed.",
                      )
                    }
                  >
                    Withdraw
                  </button>
                </div>
              </div>
              <div className="wallet-transactions">
                <h2>Recent wallet activity</h2>
                {wallet?.transactions?.length ? (
                  <>
                    {wallet.transactions.slice(0, 6).map((tx) => (
                      <div className="wallet-transaction" key={tx.id}>
                        <span className={tx.type}>
                          {tx.type === "credit" ? "+" : "&minus;"}&#x20A6;
                          {Number(tx.amount).toLocaleString("en-NG", {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                        <p>
                          <b>{tx.description}</b>
                          <small>
                            {new Date(tx.createdAt).toLocaleString()}
                          </small>
                        </p>
                        <strong>
                          &#x20A6;
                          {Number(tx.balance).toLocaleString("en-NG", {
                            minimumFractionDigits: 2,
                          })}
                        </strong>
                      </div>
                    ))}
                  </>
                ) : (
                  <p className="empty-state">
                    No wallet activity yet. Credit a demo payout to begin.
                  </p>
                )}
              </div>
            </div>
          )}
          {type === "rates" && (
            <div className="workspace-rate-list">
              <span>
                Metal <b>&#x20A6;210 / kg</b>
              </span>
              <span>
                Plastic <b>&#x20A6;130 / kg</b>
              </span>
              <span>
                E-Waste <b>&#x20A6;180 / kg</b>
              </span>
              <span>
                Paper <b>&#x20A6;100 / kg</b>
              </span>
            </div>
          )}
          {type === "help" && (
            <div className="help-list">
              {help.map((item, i) => (
                <div className="help-option" key={item[0]}>
                  <button onClick={() => setOpenHelp(openHelp === i ? -1 : i)}>
                    {item[0]}{" "}
                    <ChevronRight
                      className={openHelp === i ? "expanded" : ""}
                    />
                  </button>
                  {openHelp === i && <p>{item[1]}</p>}
                </div>
              ))}
            </div>
          )}
        </section>
        {message && (
          <button className="toast" onClick={() => setMessage("")}>
            {message}
            <X size={16} />
          </button>
        )}
      </main>
    </div>
  );
}
function App() {
  const [screen, setScreen] = useState("opening");
  const [walletId, setWalletId] = useState(() =>
    localStorage.getItem("reko-wallet-id"),
  );
  const go = (x) => setScreen(x);
  async function enter(
    credentials = { name: "User", email: "demo@reko.local" },
  ) {
    try {
      const result = await api("/auth/demo", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      setWalletId(result.wallet.id);
      localStorage.setItem("reko-wallet-id", result.wallet.id);
      localStorage.setItem("reko-session-token", result.token);
      localStorage.setItem("reko-user-email", credentials.email);
      go("dashboard");
    } catch (error) {
      window.alert(error.message);
    }
  }
  async function collectorEnter(
    credentials = {
      name: "REKO Collector",
      email: "test.collector@reko.local",
      password: "collector123",
    },
    register = false,
  ) {
    try {
      const result = await api(
        register ? "/collectors/register" : "/collectors/login",
        { method: "POST", body: JSON.stringify(credentials) },
      );
      localStorage.setItem("reko-session-token", result.token);
      go("collector-dashboard");
    } catch (error) {
      window.alert(error.message);
    }
  }
  if (screen === "opening")
    return <ReferenceLanding onEnter={() => go("auth")} onNavigate={go} />;
  if (screen === "auth") return <Auth onEnter={enter} />;
  if (screen === "dashboard")
    return (
      <Dashboard
        walletId={walletId}
        onSignOut={() => {
          localStorage.removeItem("reko-session-token");
          localStorage.removeItem("reko-wallet-id");
          go("auth");
        }}
        onNavigate={go}
      />
    );
  if (["requests", "wallet", "rates", "help"].includes(screen))
    return (
      <WorkspacePage
        walletId={walletId}
        type={screen}
        onBack={() => go("dashboard")}
        onNavigate={go}
      />
    );
  if (screen === "collectors")
    return <CollectorAuth onBack={() => go("opening")} onNavigate={go} onEnter={collectorEnter} />;
  if (screen === "collector-dashboard") return <CollectorDashboard onSignOut={() => { localStorage.removeItem("reko-session-token"); go("collectors"); }} onNavigate={go} />;
  if (screen === "stations")
    return (
      <StationsPage
        onBack={() => go("opening")}
        onEnter={() => go("auth")}
        onNavigate={go}
      />
    );
  if (screen === "pricing")
    return (
      <PricingPage
        onBack={() => go("opening")}
        onEnter={() => go("auth")}
        onNavigate={go}
      />
    );
  return (
    <PublicPage
      type={screen}
      onBack={() => go("opening")}
      onEnter={() => go("auth")}
      onNavigate={go}
    />
  );
}
createRoot(document.getElementById("root")).render(<App />);


















