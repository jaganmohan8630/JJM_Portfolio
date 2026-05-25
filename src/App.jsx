import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home","About","Skills","Achievements","Projects","Certifications","Contact"];

const SKILLS = {
  Languages: [
    { name: "Java", level: 90, icon: "☕" },
    { name: "JavaScript", level: 80, icon: "⚡" },
    { name: "Python", level: 70, icon: "🐍" },
    { name: "C", level: 65, icon: "🔧" },
  ],
  Frontend: [
    { name: "React", level: 75, icon: "⚛" },
    { name: "HTML5", level: 90, icon: "🌐" },
    { name: "CSS3", level: 85, icon: "🎨" },
    { name: "Tailwind CSS", level: 78, icon: "💨" },
    { name: "Bootstrap", level: 80, icon: "🅱" },
  ],
  "Tools & Backend": [
    { name: "Git & GitHub", level: 85, icon: "🐙" },
    { name: "VS Code", level: 95, icon: "💻" },
    { name: "Node.js", level: 60, icon: "🟢" },
    { name: "Express.js", level: 55, icon: "🚂" },
  ],
};

const ACHIEVEMENTS = [
  { icon: "🏆", value: "490+", label: "LeetCode Problems", sub: "Contest Rating: 1693" },
  { icon: "⭐", value: "5★", label: "HackerRank Java", sub: "Expert Level" },
  { icon: "🎯", value: "Top 11", label: "GFG College Rank", sub: "Leaderboard" },
  { icon: "🔥", value: "339", label: "Max Day Streak", sub: "LeetCode" },
  { icon: "📊", value: "33", label: "Contests", sub: "Participated" },
  { icon: "💡", value: "55+", label: "Codeforces Problems", sub: "Solved" },
];

const PROJECTS = [
  {
    title: "Weather App",
    desc: "Real-time weather application fetching live data via OpenWeather API with dynamic UI based on conditions.",
    tags: ["JavaScript", "HTML", "CSS", "API"],
    color: "#38bdf8",
    gradient: "from-sky-500/20 to-blue-600/20",
    icon: "🌤",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
  {
    title: "Stopwatch",
    desc: "Precision stopwatch with lap recording, start/stop/reset controls and millisecond accuracy.",
    tags: ["JavaScript", "HTML", "CSS"],
    color: "#a78bfa",
    gradient: "from-violet-500/20 to-purple-600/20",
    icon: "⏱",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
  {
    title: "Password Generator",
    desc: "Cryptographically secure passwords with customizable length, symbols, numbers, and uppercase/lowercase options.",
    tags: ["JavaScript", "HTML", "CSS"],
    color: "#34d399",
    gradient: "from-emerald-500/20 to-teal-600/20",
    icon: "🔐",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
  {
    title: "Dice Roller",
    desc: "Interactive animated dice roller simulating realistic physics with multiple dice support and history tracking.",
    tags: ["JavaScript", "CSS", "Animation"],
    color: "#fb923c",
    gradient: "from-orange-500/20 to-amber-600/20",
    icon: "🎲",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
  {
    title: "Calculator",
    desc: "Feature-rich calculator with keyboard support, expression history, and smooth button animations.",
    tags: ["JavaScript", "HTML", "CSS"],
    color: "#f472b6",
    gradient: "from-pink-500/20 to-rose-600/20",
    icon: "🧮",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
  {
    title: "Rock Paper Scissors",
    desc: "Classic game against AI with animated hand gestures, scoreboard, and multiple round tracking.",
    tags: ["JavaScript", "HTML", "CSS", "Game"],
    color: "#facc15",
    gradient: "from-yellow-500/20 to-amber-500/20",
    icon: "✊",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
  {
    title: "Image Slider",
    desc: "Smooth auto-playing carousel with touch/swipe support, dot navigation, and transition animations.",
    tags: ["JavaScript", "CSS", "Animation"],
    color: "#22d3ee",
    gradient: "from-cyan-500/20 to-sky-600/20",
    icon: "🖼",
    github: "https://github.com/jaganmohan8630",
    demo: "#",
  },
];

const CERTS = [
  { title: "Java Programming", org: "GeeksforGeeks", date: "June 2025", icon: "☕", color: "#f97316" },
  { title: "Freedom With AI Masterclass", org: "AI Institute", date: "2024", icon: "🤖", color: "#8b5cf6" },
  { title: "Git For Beginners", org: "Online Platform", date: "2024", icon: "🐙", color: "#ec4899" },
  { title: "HackerRank Java Certificate", org: "HackerRank", date: "2024", icon: "⭐", color: "#10b981" },
  { title: "Problem Solving (Basic)", org: "HackerRank", date: "2024", icon: "🧩", color: "#06b6d4" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeIn({ children, delay = 0, direction = "up", className = "" }) {
  const [ref, inView] = useInView();
  const transforms = { up: "translateY(40px)", down: "translateY(-40px)", left: "translateX(-40px)", right: "translateX(40px)", none: "none" };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transforms[direction],
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function CountUp({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  const [ref, inView] = useInView();
  useEffect(() => {
    if (!inView) return;
    const numeric = parseInt(target.replace(/\D/g, "")) || 0;
    if (!numeric) { setVal(target); return; }
    let start = 0;
    const step = Math.ceil(numeric / 50);
    const timer = setInterval(() => {
      start = Math.min(start + step, numeric);
      setVal(start);
      if (start >= numeric) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{val}{suffix}</span>;
}

function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const scroll = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(8,8,20,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(18px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(99,102,241,0.2)" : "none",
      transition: "all 0.3s ease",
      padding: "0 2rem",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 22, background: "linear-gradient(135deg,#818cf8,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          JMJ
        </span>
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="nav-desktop">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scroll(l)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: active === l ? "#818cf8" : "rgba(255,255,255,0.7)",
                fontSize: 14, fontWeight: 500, fontFamily: "'Space Grotesk',sans-serif",
                transition: "color 0.2s",
                borderBottom: active === l ? "2px solid #818cf8" : "2px solid transparent",
                paddingBottom: 2,
              }}
            >{l}</button>
          ))}
        </div>
        <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 24, cursor: "pointer" }} className="nav-hamburger">☰</button>
      </div>
      {open && (
        <div style={{ background: "rgba(8,8,20,0.98)", padding: "1rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scroll(l)}
              style={{ background: "none", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", textAlign: "left", fontFamily: "'Space Grotesk',sans-serif" }}
            >{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const titles = ["CSE Student", "Java Developer", "Problem Solver", "Open Source Enthusiast"];
  const [ti, setTi] = useState(0);
  useEffect(() => {
    let i = 0; let del = false;
    const iv = setInterval(() => {
      const cur = titles[ti];
      if (!del && i <= cur.length) { setTyped(cur.slice(0, i)); i++; }
      else if (!del && i > cur.length) { del = true; }
      else if (del && i > 0) { i--; setTyped(cur.slice(0, i)); }
      else { del = false; setTi(t => (t + 1) % titles.length); }
    }, 80);
    return () => clearInterval(iv);
  }, [ti]);

  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "120px 2rem 80px" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(99,102,241,0.25) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", top: "15%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: "rgba(56,189,248,0.08)", filter: "blur(60px)", animation: "float 6s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "5%", width: 250, height: 250, borderRadius: "50%", background: "rgba(129,140,248,0.08)", filter: "blur(60px)", animation: "float 8s ease-in-out infinite reverse" }} />
      <div style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ animation: "fadeInDown 0.8s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", borderRadius: 50, border: "1px solid rgba(129,140,248,0.3)", background: "rgba(129,140,248,0.1)", marginBottom: 32, fontSize: 13, color: "#a5b4fc" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", display: "inline-block", animation: "pulse 2s infinite" }} />
            Available for Internship
          </div>
        </div>
        <div style={{ animation: "fadeInUp 0.8s ease 0.1s both" }}>
          <div style={{ width: 100, height: 100, borderRadius: "50%", margin: "0 auto 28px", background: "linear-gradient(135deg,#6366f1,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, boxShadow: "0 0 40px rgba(99,102,241,0.4)", border: "3px solid rgba(255,255,255,0.1)" }}>
            👨‍💻
          </div>
        </div>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.5rem,7vw,4.5rem)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.1, animation: "fadeInUp 0.8s ease 0.2s both", color: "#fff" }}>
          Jagan Mohan{" "}
          <span style={{ background: "linear-gradient(135deg,#818cf8,#38bdf8,#34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Jangam</span>
        </h1>
        <div style={{ height: 48, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, animation: "fadeInUp 0.8s ease 0.3s both" }}>
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.1rem,3vw,1.5rem)", color: "#a5b4fc", fontWeight: 500 }}>
            {typed}<span style={{ animation: "blink 1s infinite", borderRight: "2px solid #818cf8", paddingRight: 2 }} />
          </span>
        </div>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.8, animation: "fadeInUp 0.8s ease 0.4s both" }}>
          B.Tech CSE student at GVPCE(A) passionate about building elegant software solutions, solving complex algorithms, and contributing to open-source projects.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", animation: "fadeInUp 0.8s ease 0.5s both", marginBottom: 48 }}>
          <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{ padding: "14px 32px", borderRadius: 50, background: "linear-gradient(135deg,#6366f1,#38bdf8)", color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: 15, boxShadow: "0 8px 32px rgba(99,102,241,0.4)", transition: "transform 0.2s, box-shadow 0.2s", fontFamily: "'Space Grotesk',sans-serif" }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(99,102,241,0.5)"; }}
            onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 8px 32px rgba(99,102,241,0.4)"; }}
          >View Projects →</a>
          <a href="mailto:jaganmohanjangam9@gmail.com"
            style={{ padding: "14px 32px", borderRadius: 50, background: "transparent", color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: 15, border: "1px solid rgba(129,140,248,0.4)", transition: "all 0.2s", fontFamily: "'Space Grotesk',sans-serif" }}
            onMouseEnter={e => { e.target.style.background = "rgba(129,140,248,0.1)"; e.target.style.borderColor = "#818cf8"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(129,140,248,0.4)"; }}
          >Hire Me</a>
        </div>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", animation: "fadeInUp 0.8s ease 0.6s both" }}>
          {[
            { icon: "🐙", href: "https://github.com/jaganmohan8630", label: "GitHub" },
            { icon: "💼", href: "https://www.linkedin.com/in/jagan-mohan-jangam-236640323", label: "LinkedIn" },
            { icon: "⚔", href: "https://leetcode.com/u/jaganmohan2006", label: "LeetCode" },
            { icon: "📧", href: "mailto:jaganmohanjangam9@gmail.com", label: "Email" },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
              style={{ width: 44, height: 44, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, textDecoration: "none", background: "rgba(255,255,255,0.05)", transition: "all 0.2s", backdropFilter: "blur(10px)" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(129,140,248,0.2)"; e.currentTarget.style.borderColor = "#818cf8"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.transform = "none"; }}
              title={s.label}
            >{s.icon}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "100px 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Space Grotesk',sans-serif" }}>Get To Know Me</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, margin: "12px 0 0", color: "#fff" }}>About <span style={{ color: "#818cf8" }}>Me</span></h2>
        </div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "center" }}>
        <FadeIn direction="left">
          <div style={{ position: "relative" }}>
            <div style={{ width: "100%", aspectRatio: "1/1", maxWidth: 380, margin: "0 auto", borderRadius: 24, background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(56,189,248,0.2))", border: "1px solid rgba(129,140,248,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 70%, rgba(99,102,241,0.2), transparent 60%)" }} />
              👨‍🎓
              <div style={{ position: "absolute", bottom: 24, left: 24, right: 24, background: "rgba(8,8,20,0.85)", backdropFilter: "blur(12px)", borderRadius: 12, padding: "14px 20px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <p style={{ margin: 0, color: "#fff", fontWeight: 700, fontSize: 15, fontFamily: "'Space Grotesk',sans-serif" }}>GVPCE(A), Visakhapatnam</p>
                <p style={{ margin: "4px 0 0", color: "#a5b4fc", fontSize: 13 }}>B.Tech CSE • 2024–2028</p>
              </div>
            </div>
          </div>
        </FadeIn>
        <FadeIn direction="right" delay={0.1}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.9, fontSize: "1.05rem", marginBottom: 24 }}>
              I am a <strong style={{ color: "#818cf8" }}>Computer Science student</strong> at Gayatri Vidya Parishad College of Engineering (Autonomous), passionate about software development, data structures & algorithms, and full-stack web development.
            </p>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.9, fontSize: "1.05rem", marginBottom: 32 }}>
              I enjoy solving challenging coding problems and building modern web applications. With <strong style={{ color: "#38bdf8" }}>490+ problems</strong> solved on LeetCode and a <strong style={{ color: "#34d399" }}>339-day streak</strong>, I bring strong discipline and problem-solving skills to every project.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Location", value: "Visakhapatnam, India", icon: "📍" },
                { label: "Degree", value: "B.Tech CSE (DS)", icon: "🎓" },
                { label: "Email", value: "jaganmohanjangam9@...", icon: "📧" },
                { label: "Status", value: "Open to Internships", icon: "💼" },
              ].map(i => (
                <div key={i.label} style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div style={{ fontSize: 18, marginBottom: 4 }}>{i.icon}</div>
                  <div style={{ fontSize: 11, color: "#818cf8", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2, fontFamily: "'Space Grotesk',sans-serif" }}>{i.label}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{i.value}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function SkillBar({ name, level, icon, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(20px)", transition: `all 0.6s ease ${delay}s` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ color: "#fff", fontSize: 14, fontWeight: 500, fontFamily: "'Space Grotesk',sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18 }}>{icon}</span> {name}
        </span>
        <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 10,
          background: "linear-gradient(90deg,#6366f1,#38bdf8)",
          width: inView ? `${level}%` : "0%",
          transition: `width 1.2s ease ${delay + 0.2}s`,
          boxShadow: "0 0 12px rgba(99,102,241,0.5)"
        }} />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 2rem", background: "rgba(99,102,241,0.03)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Space Grotesk',sans-serif" }}>What I Know</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, margin: "12px 0 0", color: "#fff" }}>My <span style={{ color: "#818cf8" }}>Skills</span></h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32 }}>
          {Object.entries(SKILLS).map(([cat, skills], ci) => (
            <FadeIn key={cat} delay={ci * 0.1} direction="up">
              <div style={{ padding: 32, borderRadius: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(10px)" }}>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", color: "#818cf8", fontSize: 16, fontWeight: 700, marginBottom: 28, letterSpacing: 1, textTransform: "uppercase" }}>{cat}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {skills.map((s, si) => <SkillBar key={s.name} {...s} delay={ci * 0.1 + si * 0.08} />)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Space Grotesk',sans-serif" }}>What I've Accomplished</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, margin: "12px 0 0", color: "#fff" }}>My <span style={{ color: "#818cf8" }}>Achievements</span></h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
          {ACHIEVEMENTS.map((a, i) => (
            <FadeIn key={a.label} delay={i * 0.08} direction="up">
              <div
                style={{ padding: "32px 28px", borderRadius: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", textAlign: "center", backdropFilter: "blur(10px)", transition: "all 0.3s ease", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(99,102,241,0.1)"; e.currentTarget.style.borderColor = "rgba(129,140,248,0.4)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(99,102,241,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>{a.icon}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2rem", fontWeight: 800, color: "#818cf8", marginBottom: 8 }}>
                  <CountUp target={a.value} />
                </div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 15, marginBottom: 4, fontFamily: "'Space Grotesk',sans-serif" }}>{a.label}</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}>{a.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={i * 0.08} direction="up">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          borderRadius: 20, overflow: "hidden",
          background: hovered ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
          border: `1px solid ${hovered ? p.color + "55" : "rgba(255,255,255,0.08)"}`,
          transition: "all 0.35s ease",
          transform: hovered ? "translateY(-8px)" : "none",
          boxShadow: hovered ? `0 24px 60px ${p.color}22` : "none",
        }}
      >
        <div style={{ height: 180, background: `linear-gradient(135deg, rgba(${hexToRgb(p.color)},0.15), rgba(8,8,20,0.8))`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 50%, ${p.color}18, transparent 70%)` }} />
          <span style={{ transform: hovered ? "scale(1.15)" : "scale(1)", transition: "transform 0.35s ease", display: "block" }}>{p.icon}</span>
        </div>
        <div style={{ padding: "24px 28px 28px" }}>
          <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", color: "#fff", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>{p.title}</h3>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.7, margin: "0 0 18px" }}>{p.desc}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
            {p.tags.map(t => (
              <span key={t} style={{ padding: "4px 12px", borderRadius: 50, fontSize: 12, fontWeight: 500, border: `1px solid ${p.color}55`, color: p.color, background: `${p.color}12`, fontFamily: "'Space Grotesk',sans-serif" }}>{t}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href={p.github} target="_blank" rel="noreferrer"
              style={{ flex: 1, padding: "10px 0", borderRadius: 10, textAlign: "center", textDecoration: "none", background: "rgba(255,255,255,0.06)", color: "#fff", fontSize: 13, fontWeight: 600, border: "1px solid rgba(255,255,255,0.1)", transition: "all 0.2s", fontFamily: "'Space Grotesk',sans-serif" }}
              onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.12)"; }}
              onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.06)"; }}
            >🐙 GitHub</a>
            <a href={p.demo} target="_blank" rel="noreferrer"
              style={{ flex: 1, padding: "10px 0", borderRadius: 10, textAlign: "center", textDecoration: "none", background: `linear-gradient(135deg,${p.color}cc,${p.color}88)`, color: "#fff", fontSize: 13, fontWeight: 600, border: "none", transition: "all 0.2s", fontFamily: "'Space Grotesk',sans-serif" }}
            >🚀 Live Demo</a>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 2rem", background: "rgba(99,102,241,0.03)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Space Grotesk',sans-serif" }}>What I've Built</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, margin: "12px 0 0", color: "#fff" }}>Featured <span style={{ color: "#818cf8" }}>Projects</span></h2>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 28 }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" style={{ padding: "100px 2rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Space Grotesk',sans-serif" }}>My Credentials</span>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, margin: "12px 0 0", color: "#fff" }}>Certifications</h2>
          </div>
        </FadeIn>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {CERTS.map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.08} direction="left">
              <div
                style={{ display: "flex", alignItems: "center", gap: 24, padding: "24px 28px", borderRadius: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", transition: "all 0.3s ease", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = `${c.color}55`; e.currentTarget.style.transform = "translateX(8px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${c.color}22`, border: `1px solid ${c.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", color: "#fff", fontSize: 16, fontWeight: 700, margin: "0 0 4px" }}>{c.title}</h3>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 }}>{c.org}</p>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <span style={{ padding: "6px 14px", borderRadius: 50, background: `${c.color}22`, color: c.color, fontSize: 12, fontWeight: 600, fontFamily: "'Space Grotesk',sans-serif" }}>✓ Certified</span>
                  <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, margin: "6px 0 0", textAlign: "center" }}>{c.date}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "100px 2rem 60px", background: "rgba(99,102,241,0.03)" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <span style={{ color: "#818cf8", fontSize: 13, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Space Grotesk',sans-serif" }}>Let's Work Together</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 700, margin: "12px 0 20px", color: "#fff" }}>Get In <span style={{ color: "#818cf8" }}>Touch</span></h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 48 }}>
            I'm currently looking for internship opportunities. Whether you have a question, a project in mind, or just want to say hi — feel free to reach out!
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 48 }}>
            {[
              { label: "Email", value: "jaganmohanjangam9@gmail.com", icon: "📧", href: "mailto:jaganmohanjangam9@gmail.com", color: "#818cf8" },
              { label: "GitHub", value: "jaganmohan8630", icon: "🐙", href: "https://github.com/jaganmohan8630", color: "#38bdf8" },
              { label: "LinkedIn", value: "Connect with me", icon: "💼", href: "https://www.linkedin.com/in/jagan-mohan-jangam-236640323", color: "#34d399" },
            ].map(c => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
                style={{ padding: "24px 20px", borderRadius: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", textDecoration: "none", display: "block", transition: "all 0.3s ease" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor = `${c.color}55`; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600, marginBottom: 6, fontFamily: "'Space Grotesk',sans-serif" }}>{c.label}</div>
                <div style={{ color: c.color, fontSize: 13, fontWeight: 500 }}>{c.value}</div>
              </a>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <a href="mailto:jaganmohanjangam9@gmail.com"
            style={{ display: "inline-block", padding: "16px 48px", borderRadius: 50, background: "linear-gradient(135deg,#6366f1,#38bdf8)", color: "#fff", fontWeight: 700, textDecoration: "none", fontSize: 16, boxShadow: "0 8px 32px rgba(99,102,241,0.4)", transition: "all 0.2s", fontFamily: "'Space Grotesk',sans-serif" }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(99,102,241,0.6)"; }}
            onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 8px 32px rgba(99,102,241,0.4)"; }}
          >Send Me a Message 🚀</a>
        </FadeIn>
        <div style={{ marginTop: 80, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.25)", fontSize: 13 }}>
          Designed & Built by <span style={{ color: "#818cf8" }}>Jagan Mohan Jangam</span> · 2025
        </div>
      </div>
    </section>
  );
}

function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return show ? (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      style={{ position: "fixed", bottom: 32, right: 32, width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#38bdf8)", border: "none", cursor: "pointer", color: "#fff", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(99,102,241,0.5)", zIndex: 999, transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; }}
    >↑</button>
  ) : null;
}

export default function App() {
  const [active, setActive] = useState("Home");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fn = () => {
      const sections = NAV_LINKS.map(n => ({ name: n, el: document.getElementById(n.toLowerCase()) }));
      for (const s of sections.reverse()) {
        if (s.el && window.scrollY >= s.el.offsetTop - 120) { setActive(s.name); break; }
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #080814; color: #fff; font-family: 'Space Grotesk', sans-serif; -webkit-font-smoothing: antialiased; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes fadeInDown { from{opacity:0;transform:translateY(-20px)} to{opacity:1;transform:none} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:none} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(0.8)} }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        .nav-hamburger { display: none !important; }
        @media(max-width:700px){
          .nav-desktop{display:none!important}
          .nav-hamburger{display:block!important}
        }
      `}</style>

      {!loaded && (
        <div style={{ position: "fixed", inset: 0, background: "#080814", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", border: "3px solid rgba(129,140,248,0.2)", borderTopColor: "#818cf8", animation: "spin 0.8s linear infinite" }} />
          <p style={{ color: "#818cf8", fontSize: 14, fontFamily: "'Space Grotesk',sans-serif", letterSpacing: 2 }}>LOADING...</p>
        </div>
      )}

      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}>
        <Navbar active={active} />
        <Hero />
        <About />
        <Skills />
        <Achievements />
        <Projects />
        <Certifications />
        <Contact />
        <ScrollToTop />
      </div>
    </>
  );
}
