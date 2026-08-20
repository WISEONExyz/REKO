import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Bell,
  Bot,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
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
  MessageCircle,
  MoreVertical,
  PackageCheck,
  Phone,
  Recycle,
  Send,
  ShieldCheck,
  Truck,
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
            <span className="recycle-mark">♻</span>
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
        <span className="eyebrow">♻ Recycle Today, Reap Tomorrow</span>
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
          <span className="naira">₦</span>
          <b>₦50M+</b>
          <small>Value Returned to Users</small>
        </span>
      </section>
      <footer>
        Trusted by leading communities and organizations
        <br />
        <small>
          ALAT　　WEMA BANK　　LAGOS RECYCLES　　GREENPOINT　　ecosystem
        </small>
      </footer>
    </main>
  );
}
function LeafIcon() {
  return <span className="leaf-icon">♻</span>;
}

function Auth({ onEnter }) {
  const [mode, setMode] = useState("email");
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("demo@reko.local");
  const [name, setName] = useState("User");
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Logo compact />
        <div className="auth-copy">
          <h1>
            Welcome back! <span>👋</span>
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
          Don’t have an account?{" "}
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
    date: "May 25, 2025 · 10:00 AM",
    payout: "₦5,250.00",
  },
  {
    id: "#REKO-1023",
    type: "Plastic",
    weight: "18 kg",
    status: "Weighed",
    date: "May 22, 2025 · 4:00 PM",
    payout: "₦2,340.00",
  },
  {
    id: "#REKO-1022",
    type: "E-Waste",
    weight: "12 kg",
    status: "Paid",
    date: "May 19, 2025 · 11:30 AM",
    payout: "₦1,560.00",
  },
];

function Dashboard({ onSignOut, onNavigate, walletId }) {
  const [requests, setRequests] = useState(initialRequests);
  const [type, setType] = useState("Metal");
  const [weight, setWeight] = useState("25");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState(false);
  const [wallet, setWallet] = useState(null);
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
    if (walletId)
      api(`/wallets/${walletId}`)
        .then(({ wallet: next }) => setWallet(next))
        .catch(() =>
          setMessage("Start the API with npm run server to load wallet data."),
        );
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
      setMessage(`Demo payout of ₦${payout} credited to your wallet.`);
    } catch (error) {
      setMessage(error.message);
    }
  }
  async function schedule() {
    const numericWeight = Number(weight || 0);
    try {
      await api("/pickups", {
        method: "POST",
        body: JSON.stringify({
          material: type,
          weight: numericWeight,
          location: "12, Allen Avenue, Ikeja, Lagos",
          estimatedPayout: Number(payout.replace(/,/g, "")),
        }),
      });
      setRequests([
        {
          id: "#REKO-" + (1025 + requests.length - 3),
          type,
          weight: `${numericWeight} kg`,
          status: "Pending pickup",
          date: "Upcoming · 10:00 AM",
          payout: `₦${payout}`,
        },
        ...requests,
      ]);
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
          <button
            className="bell"
            onClick={() =>
              setMessage("Welcome back, User! You have no new notifications.")
            }
            aria-label="Notifications"
          >
            <Bell />
            <i />
          </button>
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
              Welcome, User! <span>👋</span>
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
              ₦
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
                    <span>♟</span> Let's get your pickup details
                  </h3>
                  <p>
                    Provide a few details about your scrap and we’ll handle the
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
                    <p>You’ll earn approximately</p>
                    <strong>₦{payout}</strong>
                    <p>Based on current market rates</p>
                    <a>View price list</a>
                  </div>
                  <div className="note">
                    ⓘ Final payout may vary after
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
      <div className="map">
        <span>♻</span>
        <span>♻</span>
        <span>♻</span>
        <b>●</b>
      </div>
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
function Assistant({ open, setOpen }) {
  return (
    <>
      {!open && (
        <button
          className="chat-launcher"
          onClick={() => setOpen(true)}
          aria-label="Open Reko Assistant"
        >
          <Bot />
        </button>
      )}
      {open && (
        <section className="assistant floating-assistant">
          <div className="assistant-head">
            <span>
              <Bot /> <b>Reko Assistant</b>
              <small>
                Online <i />
              </small>
            </span>
            <button onClick={() => setOpen(false)}>
              <MoreVertical />
            </button>
            <button onClick={() => setOpen(false)} aria-label="Close assistant">
              −
            </button>
          </div>
          <div className="chat-body">
            <div className="bubble">
              Hi! I’m Reko Assistant 🤖
              <br />I can help you with pickup, pricing, or any other questions.
              What would you like to know?
            </div>
            <div className="quick">
              <button>How do pickups work?</button>
              <button>What items do you collect?</button>
              <button>Check request status</button>
            </div>
            <button className="human">
              <MessageCircle /> Talk to a human agent
            </button>
          </div>
        </section>
      )}
    </>
  );
}
function ReferenceLanding({ onEnter, onNavigate }) {
  return (
    <main className="reference-landing">
      <div className="reference-shade" />
      <header className="reference-header">
        <TypingLogo />
        <div className="reference-actions">
          <button onClick={() => onNavigate("how")}>How it works</button>
          <button onClick={() => onNavigate("collectors")}>
            For Collectors
          </button>
          <button onClick={() => onNavigate("stations")}>Drop Stations</button>
          <button onClick={() => onNavigate("pricing")}>Pricing</button>
          <button onClick={() => onNavigate("about")}>About Us</button>
          <button className="primary" onClick={onEnter}>
            Get Started <ArrowRight />
          </button>
        </div>
      </header>
      <div className="reference-hotspots">
        <button onClick={onEnter} aria-label="Request a pickup" />
        <button
          onClick={() => onNavigate("stations")}
          aria-label="Find drop stations"
        />
      </div>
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
        <span className="eyebrow">♻ Recycle Today, Reap Tomorrow</span>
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
          <span className="eyebrow">♻ Find a convenient drop-off point</span>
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
                    {x[1]} · {x[2]}
                  </small>
                </span>
                <ChevronRight size={16} />
              </article>
            ))}
          </div>
        </div>
        <div className="station-map">
          <span>♻</span>
          <span>♻</span>
          <span>♻</span>
          <b>●</b>
        </div>
      </section>
    </main>
  );
}
function PricingPage({ onBack, onEnter, onNavigate }) {
  const rates = [
    ["Metal", "₦210", "Aluminium, copper, steel and cans"],
    ["Plastic", "₦130", "PET bottles and clean plastics"],
    ["E-Waste", "₦180", "Small electronics, cables and devices"],
    ["Paper", "₦100", "Cardboard and office paper"],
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
  const [email, setEmail] = useState("collector@reko.local");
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
        <button className="switch-auth" onClick={() => setRegister(!register)}>
          {register
            ? "Already registered? Log in"
            : "New collector? Register here"}
        </button>
      </section>
    </main>
  );
}
function CollectorDashboard({ onBack, onNavigate }) {
  const [pickups, setPickups] = useState([]);
  const [estimates, setEstimates] = useState({});
  const [message, setMessage] = useState("");
  async function load() {
    try {
      const result = await api("/collector/pickups");
      setPickups(result.pickups);
    } catch (error) {
      setMessage(error.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  async function estimate(id) {
    try {
      const amount = Number(estimates[id]);
      const result = await api(`/collector/pickups/${id}/estimate`, {
        method: "POST",
        body: JSON.stringify({ amount }),
      });
      setPickups((rows) =>
        rows.map((row) => (row.id === id ? result.pickup : row)),
      );
      setMessage("Estimate saved. Funds can now be released.");
    } catch (error) {
      setMessage(error.message);
    }
  }
  async function release(id) {
    try {
      const result = await api(`/collector/pickups/${id}/release`, {
        method: "POST",
      });
      setPickups((rows) =>
        rows.map((row) => (row.id === id ? result.pickup : row)),
      );
      setMessage("Funds released to the customer wallet.");
    } catch (error) {
      setMessage(error.message);
    }
  }
  return (
    <main className="collector-dashboard">
      <PublicHeader onBack={onBack} onEnter={onBack} onNavigate={onNavigate} />
      <section className="collector-content">
        <div className="collector-heading">
          <span className="eyebrow">Collector workspace</span>
          <h1>Pickup requests</h1>
          <p>
            Review customer orders, provide a final estimate, and release
            completed payouts.
          </p>
        </div>
        <div className="collector-list">
          {pickups.length === 0 ? (
            <div className="collector-empty">
              <Truck />
              <h2>No pickup requests yet</h2>
              <p>
                Sign in as a user, create a pickup, then return here to manage
                it.
              </p>
            </div>
          ) : (
            pickups.map((p) => (
              <article className="collector-order" key={p.id}>
                <div className="collector-order-top">
                  <span className="material-badge">
                    {materials.find((m) => m.name === p.material)?.icon || "♻"}
                  </span>
                  <div>
                    <h2>{p.material} pickup</h2>
                    <p>
                      {p.weight} kg · {p.location}
                    </p>
                    <small>
                      Customer estimate: ₦
                      {Number(p.estimatedPayout).toLocaleString("en-NG", {
                        minimumFractionDigits: 2,
                      })}
                    </small>
                  </div>
                  <strong className={`collector-status ${p.status}`}>
                    {p.status}
                  </strong>
                </div>
                <div className="collector-order-actions">
                  {p.status !== "released" && (
                    <>
                      <label>
                        Collector estimate
                        <input
                          type="number"
                          min="1"
                          value={
                            estimates[p.id] ??
                            p.collectorEstimate ??
                            p.estimatedPayout
                          }
                          onChange={(e) =>
                            setEstimates({
                              ...estimates,
                              [p.id]: e.target.value,
                            })
                          }
                        />
                      </label>
                      <button
                        className="outline"
                        onClick={() => estimate(p.id)}
                      >
                        Save estimate
                      </button>
                      <button
                        className="primary"
                        disabled={!p.collectorEstimate && !estimates[p.id]}
                        onClick={() => release(p.id)}
                      >
                        Release funds
                      </button>
                    </>
                  )}
                  {p.status === "released" && (
                    <span className="released-note">
                      ✓ Funds released to customer wallet
                    </span>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      </section>
      {message && (
        <button className="toast" onClick={() => setMessage("")}>
          {message}
          <X size={16} />
        </button>
      )}
    </main>
  );
}
function WorkspacePage({ type, onBack, onNavigate, walletId }) {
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
      "Understand today’s indicative payout rates before you request a pickup.",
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
          <button
            className="bell"
            onClick={() =>
              setMessage("Welcome back, User! You have no new notifications.")
            }
          >
            <Bell />
            <i />
          </button>
          <button className="user-menu">
            <span>U</span>User <ChevronDown size={16} />
          </button>
        </div>
      </header>
      <main className="workspace-page">
        <button className="back-link" onClick={onBack}>
          ← Back to dashboard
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
                  ₦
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
                    <span>🏦</span>Create Account
                  </button>
                  <button onClick={() => setMessage("Send money flow opened.")}>
                    <span>💸</span>Send Money
                  </button>
                  <button onClick={() => setBiller("Mobile data")}>
                    <span>📱</span>Airtime & Data
                  </button>
                  <button onClick={() => setBiller("Electricity")}>
                    <span>⚡</span>Pay Electricity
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
                    Amount (₦)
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
                          {tx.type === "credit" ? "+" : "−"}₦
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
                          ₦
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
                Metal <b>₦210 / kg</b>
              </span>
              <span>
                Plastic <b>₦130 / kg</b>
              </span>
              <span>
                E-Waste <b>₦180 / kg</b>
              </span>
              <span>
                Paper <b>₦100 / kg</b>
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
      email: "collector@reko.local",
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
    return <CollectorAuth onBack={() => go("opening")} onNavigate={go} />;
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
