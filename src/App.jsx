import { useEffect, useRef } from "react";
import "./App.css";

function App() {
  const nameRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
  const name = "AKHYA SINHA";
  let i = 0;

  function type() {
    if (!nameRef.current) return; // ✅ FIX

    if (i < name.length) {
      nameRef.current.innerHTML =
        name.slice(0, ++i) + '<span class="cursor"></span>';
      setTimeout(type, 100);
    }
  }

  setTimeout(type, 400);

  // Skill bar animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.w;
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  barsRef.current.forEach((bar) => {
    if (bar) observer.observe(bar);
  });

}, []);

  return (
    <>
      {/* NAV */}
      <nav>
        <div className="nav-logo">AKHYA.SYS</div>
        <div className="nav-links">
          <a href="#projects">PROJECTS</a>
          <a href="#skills">SKILLS</a>
          <a href="#education">EDUCATION</a>
          <a href="#leadership">COMMAND</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ maxWidth: "100%", paddingTop: "6rem" }}>
        <div className="grid-bg"></div>

        <div className="hero-tag">
          // <span>SYSTEM ONLINE</span> // SOFTWARE DEVELOPMENT ENGINEER //
        </div>

        <h1 className="hero-name" ref={nameRef}>
            <span className="cursor"></span>
        </h1>

        <div className="hero-title">
          AI/ML SYSTEMS · REAL-TIME PROTOCOLS · FULL-STACK
        </div>

        <p className="hero-summary">
          Results-driven Software Engineer specializing in AI/ML systems and real-time communication platforms.
          Engineered WebRTC pipelines achieving 92% lower latency. Deployed AI services with F1-scores of 0.99.
          Delivered 3 production-grade applications, 10,000+ lines of code, 30% faster deployment cycles.
        </p>

        <div className="hero-stats">
          {[
            ["92%", "LATENCY REDUCTION"],
            ["0.99", "F1 SCORE"],
            ["10K+", "LINES OF CODE"],
            ["40K+", "EVENT PARTICIPANTS"],
          ].map(([val, label], i) => (
            <div className="stat" key={i}>
              <span className="stat-val">{val}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>

        <div className="hero-links">
          <a href="mailto:akhyasinha1505@gmail.com" className="hud-btn filled">
            ESTABLISH LINK
          </a>
          <a href="https://github.com/akhyasinha15" target="_blank" className="hud-btn">
            GITHUB
          </a>
          <a href="#projects" className="hud-btn">
            VIEW PROJECTS
          </a>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div className="section-header">
          <div className="section-label">KEY PROJECTS</div>
          <div className="section-line"></div>
          <div className="section-num">03 MISSIONS</div>
        </div>

        <div className="terminal-block">
          <div className="terminal-line"><span className="cmd">$ ls -la ./projects/</span></div>
          <div className="terminal-line"><span className="out">drwxr-xr-x predictive-maintenance-ai/</span></div>
          <div className="terminal-line"><span className="out">drwxr-xr-x webrtc-realtime-comms/</span></div>
          <div className="terminal-line"><span className="out">drwxr-xr-x stickartindia-platform/</span></div>
          <div className="terminal-line"><span className="ok">// 3 projects loaded — all production grade</span></div>
        </div>

        <div className="project-grid">
          {[
            {
              tag: "// AI & UI DEVELOPMENT",
              title: "INDUSTRIAL PREDICTIVE MAINTENANCE AI",
              date: "2024",
            },
            {
              tag: "// AGENTIC AI PLATFORM",
              title: "WEBRTC REAL-TIME COMMUNICATION SYSTEM",
              date: "09/2025 – PRESENT",
            },
            {
              tag: "// FRONTEND & API INTEGRATION",
              title: "STICKARTINDIA — AI-DRIVEN UI PLATFORM",
              date: "03/2025 – 08/2025",
            },
          ].map((p, i) => (
            <div className="project-card" key={i}>
              <div className="project-tag">{p.tag}</div>
              <div className="project-title">{p.title}</div>
              <div className="project-date">{p.date}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-header">
          <div className="section-label">TECH STACK</div>
          <div className="section-line"></div>
          <div className="section-num">CORE SYSTEMS</div>
        </div>

        <div className="skills-grid">
          <div className="hud-card">
            <div className="skill-group-title">// LANGUAGES</div>

            {[
              ["Python", "95%"],
              ["JavaScript", "90%"],
              ["Java", "82%"],
              ["C/C++", "78%"],
              ["Go", "65%"],
              ["Solidity", "70%"],
            ].map(([name, pct], i) => (
              <div className="skill-item" key={i}>
                <div className="skill-top">
                  <span className="skill-name">{name}</span>
                  <span className="skill-pct">{pct}</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-fill"
                    ref={(el) => (barsRef.current[i] = el)}
                    style={{ width: 0 }}
                    data-w={pct}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div>// SYSTEM ONLINE // <span>AKHYA SINHA</span> // SOFTWARE DEVELOPMENT ENGINEER //</div>
        <div style={{ marginTop: "8px", fontSize: "10px" }}>
          PORTFOLIO GENERATED 2026 · ALL SYSTEMS NOMINAL
        </div>
      </footer>
    </>
  );
}

export default App;

