import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
} from "react-router-dom";
import {
  ShieldCheck,
  ShieldAlert,
  Home,
  Mail,
  Smartphone,
  Phone,
  BookOpen,
  LayoutDashboard,
  ClipboardList,
  Menu,
  X,
  Lock,
  AlertTriangle,
  CheckCircle,
  Search,
} from "lucide-react";
import "./App.css";

const saveData = (key: string, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const readData = (key: string, fallback: any = []) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    return fallback;
  }
};

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home", icon: Home },
    { to: "/phishing", label: "Phishing", icon: Mail },
    { to: "/digital-arrest", label: "Digital Arrest", icon: Phone },
    { to: "/app-checker", label: "App Checker", icon: Smartphone },
    { to: "/quiz", label: "Quiz", icon: ClipboardList },
    { to: "/report", label: "Report Scam", icon: ShieldAlert },
    { to: "/learn", label: "Learn", icon: BookOpen },
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ];

  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <ShieldCheck size={30} />
          <span>CyberSafe <b>India</b></span>
        </Link>

        <button className="menu-button" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links show" : "nav-links"}>
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
              >
                <Icon size={16} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </header>

      <a className="emergency-button" href="tel:1930">
        <Phone size={17} /> Report Cyber Crime: 1930
      </a>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <h2><ShieldCheck /> CyberSafe India</h2>
      <p>Think before you click. Stay alert. Stay safe.</p>
      <div className="footer-links">
        <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">
          National Cyber Crime Portal
        </a>
        <a href="https://sancharsaathi.gov.in" target="_blank" rel="noreferrer">
          Sanchar Saathi
        </a>
        <a href="mailto:incident@cert-in.org.in">CERT-In</a>
        <a href="tel:112">Emergency: 112</a>
      </div>
      <p>Cyber Crime Helpline: <b>1930</b> | Available 24x7</p>
      <small>
        Educational platform. Not an official government site.
        Always verify numbers on official portals.
      </small>
      <p>© 2026 CyberSafe India. All rights reserved.</p>
    </footer>
  );
}

function PageTitle({ tag, title, description }: {
  tag: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-title">
      <span className="eyebrow">{tag}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">YOUR DIGITAL SAFETY STARTS HERE</span>
          <h1>Think before you click.<br />
            <span>Stop scams before they start.</span>
          </h1>
          <p>
            Learn to identify online scams, protect your information
            and keep yourself and your family safe in the digital world.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/learn">Explore Safety Tips</Link>
            <Link className="secondary-button" to="/quiz">Take the Quiz</Link>
          </div>
          <div className="hero-note">
            <ShieldCheck /> Awareness is your strongest protection.
          </div>
        </div>
        <div className="hero-art">
          <ShieldCheck size={150} strokeWidth={1.2} />
          <div className="floating-card"> <Lock /> Your data matters</div>
          <div className="floating-card second"> <CheckCircle /> Stay protected</div>
        </div>
      </section>

      <section className="emergency-banner">
        <AlertTriangle size={30} />
        <div>
          <h3>Have you lost money to a cyber scam?</h3>
          <p>Call 1930 immediately and report the incident online.</p>
        </div>
        <a href="tel:1930">Call 1930</a>
      </section>

      <section className="section">
        <PageTitle
          tag="KNOW THE THREATS"
          title="Explore Cyber Safety"
          description="Understand common cyber threats and learn how to protect yourself."
        />
        <div className="feature-grid">
          <FeatureCard
            icon={<Mail />}
            title="Phishing Scams"
            description="Recognise fake emails, SMS messages and suspicious links."
            link="/phishing"
            color="blue"
          />
          <FeatureCard
            icon={<Phone />}
            title="Digital Arrest Scams"
            description="Learn how scammers use fear and fake authority."
            link="/digital-arrest"
            color="purple"
          />
          <FeatureCard
            icon={<Smartphone />}
            title="Malicious Applications"
            description="Understand dangerous apps and suspicious permissions."
            link="/app-checker"
            color="green"
          />
        </div>
      </section>

      <section className="stats-grid">
        <div><strong>3</strong><span>Major threat categories</span></div>
        <div><strong>40+</strong><span>Quiz questions</span></div>
        <div><strong>15+</strong><span>Learning topics</span></div>
        <div><strong>24/7</strong><span>Cyber helpline</span></div>
      </section>

      <section className="section alert-section">
        <div>
          <span className="eyebrow">YOUR SAFETY MATTERS</span>
          <h2>How cyber aware are you?</h2>
          <p>Test your knowledge with our interactive cyber safety quiz.</p>
          <Link className="primary-button" to="/quiz">Start Quiz <span>→</span></Link>
        </div>
        <ShieldCheck size={100} />
      </section>
    </>
  );
}

function FeatureCard({ icon, title, description, link, color }: any) {
  return (
    <Link to={link} className="feature-card">
      <div className={`feature-icon ${color}`}>{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="card-link">Explore more →</span>
    </Link>
  );
}

function PhishingPage() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<any>(null);

  const checkMessage = () => {
    if (!message.trim()) return;

    const rules = [
      { words: ["urgent", "immediately", "within 24 hours", "suspended"], reason: "Creates urgency or pressure." },
      { words: ["otp", "pin", "cvv", "password"], reason: "Requests sensitive information." },
      { words: ["winner", "prize", "lottery", "free gift"], reason: "Promises unexpected rewards." },
      { words: ["verify account", "kyc update", "account blocked"], reason: "Uses account verification threats." },
      { words: ["bit.ly", "tinyurl.com", "t.co"], reason: "Contains a shortened link." },
      { words: ["http://"], reason: "Contains a link without HTTPS." },
      { words: ["safe account", "police case", "digital arrest"], reason: "Uses suspicious threats or payment requests." },
    ];

    const lower = message.toLowerCase();
    const flags = rules.filter((rule) =>
      rule.words.some((word) => lower.includes(word))
    );

    const urls = lower.match(/https?:\/\/[^\s]+|www\.[^\s]+/g) || [];
    if (urls.length) {
      flags.push({ words: urls, reason: "Contains a link. Verify its destination independently." });
    }

    const score = Math.min(flags.length * 20, 100);
    const level = score >= 60 ? "High" : score >= 20 ? "Medium" : "Low";

    const output = { level, score, flags: flags.map((f) => f.reason), message };
    setResult(output);
    saveData("lastPhishingCheck", output);
  };

  return (
    <div className="section">
      <PageTitle
        tag="PHISHING AWARENESS"
        title="Spot the Fake. Stay Safe."
        description="Learn how phishing scams work and check suspicious messages with our educational detector."
      />

      <div className="info-grid">
        {["Email phishing", "SMS / Smishing", "Voice / Vishing", "QR / Quishing"].map((item) =>
          <div className="info-card" key={item}>
            <ShieldAlert />
            <h3>{item}</h3>
            <p>Scammers impersonate trusted people or organisations to trick you.</p>
          </div>
        )}
      </div>

      <div className="tool-card">
        <h2><Search /> Phishing Message Detector</h2>
        <p>Paste a suspicious message or URL below for a basic safety check.</p>
        <textarea
          value={message}
          onChange={(e) => { setMessage(e.target.value); setResult(null); }}
          placeholder="Paste a suspicious SMS, email or URL here..."
          rows={6}
        />
        <div className="sample-buttons">
          <button className="secondary-button" onClick={() => setMessage("URGENT! Your bank account will be blocked. Verify your KYC immediately using this link: http://example.invalid")}>
            Try sample message
          </button>
          <button className="primary-button" onClick={checkMessage}>Analyse Message</button>
        </div>

        {result && (
          <div className="result-card">
            <h3>Risk Level: <span className={`risk-${result.level.toLowerCase()}`}>{result.level}</span></h3>
            <div className="score-bar"><div style={{ width: `${result.score}%` }} /></div>
            <p>Risk indicator: {result.score}/100</p>
            {result.flags.length > 0 ? result.flags.map((flag: string) =>
              <p key={flag}>⚠️ {flag}</p>
            ) : <p>✓ No obvious warning keywords were found.</p>}
          </div>
        )}
        <p className="disclaimer">This is a basic educational heuristic, not a guarantee or security scanner. Never open a suspicious link just to test it.</p>
      </div>

      <h2 className="subheading">Common warning signs</h2>
      <div className="check-list">
        {[
          "Unexpected messages asking you to click a link.",
          "Requests for OTP, PIN, CVV or passwords.",
          "Threats that your account will be blocked.",
          "Unexpected prizes or refund offers.",
          "Unknown senders pretending to be official organisations.",
        ].map((item) => <p key={item}><AlertTriangle /> {item}</p>)}
      </div>
    </div>
  );
}

function DigitalArrestPage() {
  return (
    <div className="section">
      <PageTitle
        tag="DIGITAL ARREST AWARENESS"
        title="A Call Cannot Put You Under Arrest"
        description="Digital arrest is a scam technique that uses fear, impersonation and pressure."
      />
      <div className="warning-card">
        <ShieldAlert size={45} />
        <div>
          <h2>Remember: Digital arrest is not a legal process in India.</h2>
          <p>Do not transfer money to someone claiming it is needed to clear a case or verify your innocence.</p>
        </div>
      </div>

      <h2 className="subheading">How the scam works</h2>
      <div className="timeline">
        {[
          ["01", "Unexpected call", "A caller claims that your parcel, SIM or identity is connected to a crime."],
          ["02", "Fake authority", "They impersonate police or another government agency."],
          ["03", "Video call pressure", "They may use fake uniforms and documents to appear genuine."],
          ["04", "Isolation and fear", "They pressure you not to contact family or anyone else."],
          ["05", "Money demand", "They ask you to transfer money to a so-called safe account."],
        ].map(([number, title, description]) =>
          <div className="timeline-item" key={number}>
            <span>{number}</span>
            <div><h3>{title}</h3><p>{description}</p></div>
          </div>
        )}
      </div>

      <div className="tool-card">
        <h2>What should you do?</h2>
        <div className="check-list">
          <p><CheckCircle /> End the suspicious call.</p>
          <p><CheckCircle /> Never transfer money.</p>
          <p><CheckCircle /> Contact a trusted family member.</p>
          <p><CheckCircle /> Verify through official channels.</p>
          <p><CheckCircle /> Call 1930 if money was lost.</p>
        </div>
        <Link to="/report" className="primary-button">Learn how to report</Link>
      </div>
    </div>
  );
}

function AppCheckerPage() {
  const [name, setName] = useState("");
  const [source, setSource] = useState("Play Store");
  const [permissions, setPermissions] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);

  const choices = ["SMS", "Contacts", "Accessibility", "Screen overlay", "Device admin", "Call logs", "Camera", "Microphone", "Install unknown apps"];

  const toggle = (permission: string) => {
    setPermissions((old) =>
      old.includes(permission)
        ? old.filter((item) => item !== permission)
        : [...old, permission]
    );
  };

  const analyseApp = () => {
    if (!name.trim()) return;

    let score = 0;
    const reasons: string[] = [];

    if (source !== "Play Store") {
      score += 35;
      reasons.push("The app was obtained outside the official Play Store.");
    }
    if (permissions.includes("SMS")) {
      score += 20;
      reasons.push("SMS access can expose messages and verification codes.");
    }
    if (permissions.includes("Accessibility")) {
      score += 25;
      reasons.push("Accessibility access can give an app extensive device control.");
    }
    if (permissions.includes("Screen overlay")) {
      score += 15;
      reasons.push("Screen overlay may be abused to display deceptive screens.");
    }
    if (permissions.includes("Device admin")) {
      score += 15;
      reasons.push("Device administrator access can make removal more difficult.");
    }
    if (permissions.includes("Install unknown apps")) {
      score += 15;
      reasons.push("This permission allows installation of apps from other sources.");
    }
    if (permissions.includes("Contacts")) {
      score += 5;
      reasons.push("Contacts access exposes personal contact information.");
    }
    if (permissions.includes("Call logs")) {
      score += 5;
      reasons.push("Call log access exposes communication details.");
    }

    score = Math.min(score, 100);
    const level = score >= 60 ? "High" : score >= 25 ? "Medium" : "Low";
    const output = { name, source, score, level, reasons, permissions };
    setResult(output);
    saveData("lastAppCheck", output);
  };

  return (
    <div className="section">
      <PageTitle
        tag="MOBILE APPLICATION SAFETY"
        title="Check Before You Install"
        description="Review an app's source and permissions before giving it access to your device."
      />

      <div className="tool-card">
        <h2><Smartphone /> Application Safety Checker</h2>
        <label>Application name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter app name" />

        <label>Where did you get this app?</label>
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          {["Play Store", "APK link", "WhatsApp", "Telegram", "Other"].map((item) =>
            <option key={item}>{item}</option>
          )}
        </select>

        <h3>Permissions requested by the app</h3>
        <div className="permission-grid">
          {choices.map((item) =>
            <label className="permission-item" key={item}>
              <input type="checkbox" checked={permissions.includes(item)} onChange={() => toggle(item)} />
              {item}
            </label>
          )}
        </div>

        <button className="primary-button" onClick={analyseApp}>Check App Risk</button>

        {result && (
          <div className="result-card">
            <h3>{result.name}: <span className={`risk-${result.level.toLowerCase()}`}>{result.level} Risk</span></h3>
            <h2>{result.score}/100</h2>
            {result.reasons.length ? result.reasons.map((r: string) => <p key={r}>⚠️ {r}</p>) : <p>No selected high-risk indicators were detected.</p>}
          </div>
        )}

        <p className="disclaimer">Educational checklist only. This tool does not scan files, verify app developers or replace antivirus software.</p>
      </div>

      <div className="info-grid">
        <a className="info-card" href="https://support.google.com/googleplay/answer/2812853" target="_blank" rel="noreferrer">
          <ShieldCheck /><h3>Google Play Protect</h3><p>Learn about Google's built-in app protection.</p>
        </a>
        <a className="info-card" href="https://www.virustotal.com" target="_blank" rel="noreferrer">
          <Search /><h3>VirusTotal</h3><p>Check suspicious files and URLs using a security service.</p>
        </a>
      </div>
    </div>
  );
}

const questions = [
  { q: "Someone asks for your bank OTP. What should you do?", options: ["Share it", "Never share it", "Post it online", "Send it to a friend"], answer: 1, explanation: "Never share your OTP with anyone." },
  { q: "What is phishing?", options: ["A sport", "A type of scam", "A banking service", "A phone setting"], answer: 1, explanation: "Phishing tricks people into sharing sensitive information." },
  { q: "A caller claims you are digitally arrested. What should you do?", options: ["Pay money", "Stay on video call", "End the call and verify", "Share your ID"], answer: 2, explanation: "End suspicious calls and verify through official channels." },
  { q: "Which source is generally safer for downloading apps?", options: ["Unknown APK link", "Random WhatsApp link", "Official Play Store", "Unknown website"], answer: 2, explanation: "Use official app stores and check the developer." },
  { q: "What does 2FA mean?", options: ["Two-factor authentication", "Two free accounts", "Fast access", "File transfer"], answer: 0, explanation: "2FA adds another verification step to account access." },
  { q: "What should you do after losing money to a cyber scam?", options: ["Wait a week", "Call 1930 immediately", "Delete evidence", "Ignore it"], answer: 1, explanation: "Report financial cyber fraud immediately to 1930." },
  { q: "Should you open an unknown shortened link?", options: ["Always", "Never verify it", "Treat it cautiously", "Forward it"], answer: 2, explanation: "Shortened links hide their destination. Verify before opening." },
  { q: "What is smishing?", options: ["SMS phishing", "Safe browsing", "App updating", "Online shopping"], answer: 0, explanation: "Smishing is phishing conducted through SMS messages." },
  { q: "Should a flashlight app need SMS access?", options: ["Always", "Not normally", "For every photo", "For Wi-Fi"], answer: 1, explanation: "Permissions should match the app's actual purpose." },
  { q: "What is the national cybercrime helpline in India?", options: ["100", "1930", "101", "1098"], answer: 1, explanation: "1930 is the cybercrime helpline for financial cyber fraud." },
  { q: "What is vishing?", options: ["Voice phishing", "Video editing", "Safe calling", "App testing"], answer: 0, explanation: "Vishing uses phone or voice calls to trick people." },
  { q: "What is a strong password practice?", options: ["Use your name", "Reuse one password", "Use unique long passwords", "Share passwords"], answer: 2, explanation: "Use unique, strong passwords for different accounts." },
];

function QuizPage() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  const finish = (finalScore: number) => {
    setFinished(true);
    const history = readData("quizHistory", []);
    history.push({ score: finalScore, total: questions.length, date: new Date().toLocaleDateString() });
    saveData("quizHistory", history);
  };

  const next = () => {
    if (selected === null) return;
    const nextScore = score + (selected === questions[index].answer ? 1 : 0);
    setScore(nextScore);
    setSelected(null);
    if (index === questions.length - 1) {
      finish(nextScore);
    } else {
      setIndex(index + 1);
    }
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
    setStarted(true);
  };

  return (
    <div className="section">
      <PageTitle
        tag="TEST YOUR KNOWLEDGE"
        title="Cyber Safety Quiz"
        description="Answer these questions and find out how well you can recognise online threats."
      />
      <div className="tool-card quiz-card">
        {!started ? (
          <>
            <ClipboardList size={55} />
            <h2>Ready to test your cyber awareness?</h2>
            <p>{questions.length} questions with instant explanations.</p>
            <button className="primary-button" onClick={() => setStarted(true)}>Start Quiz</button>
          </>
        ) : finished ? (
          <>
            <CheckCircle size={60} />
            <h2>Quiz Completed!</h2>
            <h1>{score}/{questions.length}</h1>
            <p>{score >= 9 ? "Excellent cyber awareness!" : "Keep learning and stay alert!"}</p>
            <button className="primary-button" onClick={restart}>Try Again</button>
          </>
        ) : (
          <>
            <div className="quiz-progress">Question {index + 1} of {questions.length}</div>
            <div className="score-bar"><div style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
            <h2>{questions[index].q}</h2>
            <div className="quiz-options">
              {questions[index].options.map((option, i) =>
                <button
                  key={option}
                  className={selected === i ? "quiz-option selected" : "quiz-option"}
                  onClick={() => setSelected(i)}
                >{option}</button>
              )}
            </div>
            {selected !== null && (
              <div className="result-card">
                <b>{selected === questions[index].answer ? "Correct!" : "Not quite."}</b>
                <p>{questions[index].explanation}</p>
              </div>
            )}
            <button className="primary-button" disabled={selected === null} onClick={next}>
              {index === questions.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function ReportPage() {
  const [type, setType] = useState("Financial fraud");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [contact, setContact] = useState("");
  const [description, setDescription] = useState("");
  const [summary, setSummary] = useState("");

  const prepare = () => {
    const text = `CYBER CRIME INCIDENT SUMMARY

Incident type: ${type}
Date and time: ${date || "Not provided"}
Amount lost: ${amount || "Not provided"}
Phone / UPI / URL: ${contact || "Not provided"}
Description: ${description || "Not provided"}

Evidence checklist:
[ ] Screenshots
[ ] Transaction ID
[ ] Call logs
[ ] Suspicious URLs
[ ] Messages and emails

Contact 1930 immediately for financial cyber fraud.
Report at https://cybercrime.gov.in`;

    setSummary(text);
    saveData("reportSummary", text);
  };

  return (
    <div className="section">
      <PageTitle
        tag="REPORT CYBER CRIME"
        title="Take Action. Report the Scam."
        description="If you are a victim of cybercrime, report it as soon as possible."
      />

      <div className="emergency-banner">
        <Phone size={35} />
        <div><h2>Cyber Crime Helpline: 1930</h2><p>For financial cyber fraud, call immediately.</p></div>
        <a href="tel:1930">Call Now</a>
      </div>

      <div className="tool-card">
        <h2>Prepare Your Incident Summary</h2>
        <p>This form works locally in your browser. It does not submit your information to a server.</p>
        <label>Incident type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {["Financial fraud", "Phishing", "Digital arrest", "Fake application", "Social media scam", "Other"].map((v) => <option key={v}>{v}</option>)}
        </select>
        <label>Date and time</label>
        <input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
        <label>Amount lost (₹)</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount, if any" />
        <label>Scammer phone / UPI ID / URL</label>
        <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Enter available details" />
        <label>Incident description</label>
        <textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe what happened..." />
        <button className="primary-button" onClick={prepare}>Prepare My Report</button>
        {summary && (
          <div className="result-card">
            <h3>Your incident summary</h3>
            <pre>{summary}</pre>
            <button className="secondary-button" onClick={() => navigator.clipboard.writeText(summary)}>Copy Summary</button>
          </div>
        )}
      </div>
      <div className="check-list">
        <h2>Important reporting steps</h2>
        <p><CheckCircle /> Call 1930 immediately if money was lost.</p>
        <p><CheckCircle /> File a complaint at cybercrime.gov.in.</p>
        <p><CheckCircle /> Inform your bank and request assistance.</p>
        <p><CheckCircle /> Preserve screenshots and transaction details.</p>
        <p><CheckCircle /> Report suspicious calls through Sanchar Saathi.</p>
      </div>
    </div>
  );
}

const lessons = [
  ["Recognising Phishing Emails", "Phishing", "Check the sender, links and unexpected requests before responding."],
  ["Staying Safe from Smishing", "Phishing", "Be cautious of unexpected SMS messages and shortened links."],
  ["Understanding Vishing", "Phishing", "Never share sensitive information over unexpected calls."],
  ["QR Code Safety", "Phishing", "Check the purpose of a QR code before scanning or paying."],
  ["Understanding Digital Arrest", "Digital Arrest", "A video call cannot legally arrest you."],
  ["Spotting Fake Police Calls", "Digital Arrest", "Verify official identities independently."],
  ["Protecting Senior Citizens", "Digital Arrest", "Discuss suspicious calls with trusted family members."],
  ["Safe App Downloads", "Malicious Apps", "Use official app stores and check developers."],
  ["Understanding App Permissions", "Malicious Apps", "Grant only permissions that an app genuinely needs."],
  ["What is an APK?", "Malicious Apps", "APK files are Android application installation packages."],
  ["UPI Payment Safety", "UPI and Banking", "Never enter your UPI PIN to receive money."],
  ["Banking Password Safety", "Passwords", "Use unique passwords and keep them private."],
  ["Two-Factor Authentication", "Passwords", "Enable an extra verification layer on important accounts."],
  ["Social Media Privacy", "Social Media", "Limit personal information shared publicly."],
  ["Safe Browsing Habits", "Safe Browsing", "Check website addresses before entering information."],
];

function LearnPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(lessons.map((item) => item[1])))];

  const filtered = lessons.filter((item) =>
    (category === "All" || item[1] === category) &&
    (item[0].toLowerCase().includes(search.toLowerCase()) ||
      item[2].toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="section">
      <PageTitle
        tag="LEARNING HUB"
        title="Learn. Recognise. Protect."
        description="Explore simple guides to help you stay safe online."
      />
      <div className="search-box">
        <Search />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search safety topics..." />
      </div>
      <div className="filter-list">
        {categories.map((item) =>
          <button className={category === item ? "filter active" : "filter"} key={item} onClick={() => setCategory(item)}>{item}</button>
        )}
      </div>
      <div className="feature-grid">
        {filtered.map((item) =>
          <article className="lesson-card" key={item[0]}>
            <BookOpen />
            <span className="eyebrow">{item[1]}</span>
            <h3>{item[0]}</h3>
            <p>{item[2]}</p>
            <button className="text-button" onClick={() => saveData("savedLessons", [...readData("savedLessons", []), item[0]])}>Save Lesson ☆</button>
          </article>
        )}
      </div>
      {filtered.length === 0 && <p>No matching lessons found.</p>}
    </div>
  );
}

function DashboardPage() {
  const history = readData("quizHistory", []);
  const lastPhishing = readData("lastPhishingCheck", null);
  const lastApp = readData("lastAppCheck", null);
  const saved = readData("savedLessons", []);

  const score = Math.min(
    100,
    (history.length * 5) +
    (lastPhishing ? 15 : 0) +
    (lastApp ? 15 : 0) +
    (saved.length * 2)
  );

  const reset = () => {
    ["quizHistory", "lastPhishingCheck", "lastAppCheck", "savedLessons", "reportSummary"].forEach((key) => localStorage.removeItem(key));
    window.location.reload();
  };

  const exportData = () => {
    const data = {
      quizHistory: readData("quizHistory", []),
      phishingCheck: lastPhishing,
      appCheck: lastApp,
      savedLessons: saved,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cybersafe-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="section">
      <PageTitle
        tag="YOUR PERSONAL SPACE"
        title="Safety Dashboard"
        description="Track your learning and cyber safety activities on this device."
      />
      <div className="dashboard-score">
        <div><span>Your Safety Score</span><strong>{score}/100</strong><p>Keep learning to improve your awareness.</p></div>
        <ShieldCheck size={85} />
      </div>
      <div className="stats-grid">
        <div><strong>{history.length}</strong><span>Quizzes completed</span></div>
        <div><strong>{saved.length}</strong><span>Saved lessons</span></div>
        <div><strong>{lastPhishing ? 1 : 0}</strong><span>Phishing checks</span></div>
        <div><strong>{lastApp ? 1 : 0}</strong><span>App checks</span></div>
      </div>
      <div className="tool-card">
        <h2>Recent Activity</h2>
        {history.length ? history.slice(-5).reverse().map((item: any, i: number) =>
          <p key={i}>Quiz: {item.score}/{item.total} — {item.date}</p>
        ) : <p>No quiz activity yet. <Link to="/quiz">Take your first quiz.</Link></p>}
        <h3>Saved Lessons</h3>
        {saved.length ? saved.map((item: string, i: number) => <p key={`${item}-${i}`}>📘 {item}</p>) : <p>No saved lessons yet.</p>}
      </div>
      <div className="hero-actions">
        <button className="primary-button" onClick={exportData}>Export Progress</button>
        <button className="secondary-button" onClick={reset}>Reset Progress</button>
      </div>
      <div className="info-card">
        <h3>Our Family Safety Pledge</h3>
        <p>We will think before clicking, never share OTPs or PINs, verify suspicious calls and help our family stay cyber safe.</p>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="section">
      <PageTitle tag="ABOUT US" title="About CyberSafe India" description="Making digital safety simple for everyone." />
      <div className="tool-card">
        <h2>Our Mission</h2>
        <p>CyberSafe India is an educational project designed to increase awareness about phishing, digital arrest scams and malicious applications.</p>
        <p>Our goal is to help students, parents and senior citizens recognise suspicious online activities and take informed action.</p>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="section">
      <PageTitle tag="CONTACT" title="Stay Connected" description="Important cyber safety contacts and official resources." />
      <div className="info-grid">
        <div className="info-card"><Phone /><h3>Cyber Crime Helpline</h3><a href="tel:1930">1930</a></div>
        <div className="info-card"><ShieldCheck /><h3>Cyber Crime Portal</h3><a href="https://cybercrime.gov.in">Visit Portal</a></div>
        <div className="info-card"><Mail /><h3>CERT-In</h3><a href="mailto:incident@cert-in.org.in">incident@cert-in.org.in</a></div>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="section not-found">
      <ShieldAlert size={70} />
      <h1>404 – Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="primary-button" to="/">Return Home</Link>
      <p>Need help? Call cybercrime helpline <a href="tel:1930">1930</a>.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/phishing" element={<PhishingPage />} />
          <Route path="/phishing/detector" element={<PhishingPage />} />
          <Route path="/phishing/simulator" element={<PhishingPage />} />
          <Route path="/digital-arrest" element={<DigitalArrestPage />} />
          <Route path="/digital-arrest/how-it-works" element={<DigitalArrestPage />} />
          <Route path="/digital-arrest/simulator" element={<DigitalArrestPage />} />
          <Route path="/digital-arrest/what-to-do" element={<DigitalArrestPage />} />
          <Route path="/app-checker" element={<AppCheckerPage />} />
          <Route path="/app-checker/permissions-guide" element={<AppCheckerPage />} />
          <Route path="/app-checker/if-infected" element={<AppCheckerPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:slug" element={<LearnPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;