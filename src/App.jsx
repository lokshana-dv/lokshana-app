import { useState, useEffect, useRef } from "react";

const data = {
  name: "Lokshana Dharshini D V",
  role: "Full-Stack Web Developer",
  tagline: "Final-year Information Technology student with experience in full-stack web development using React.js and MySQL. Passionate about building scalable web applications and AI-powered solutions.",
  email: "lokshanadv@gmail.com",
  phone: "9994387225",
  linkedin: "https://linkedin.com/in/lokshana",
  github: "https://github.com/lokshana-dv",
  education: [
    { institution: "R.M.K. Engineering College", degree: "B.Tech Information Technology", year: "2022 – 2026", score: "CGPA: 7.9/10" },
    { institution: "R.M.K. Matriculation Hr. Sec. School", degree: "HSC", year: "2022", score: "75.8%" },
    { institution: "R.M.K. Matriculation Hr. Sec. School", degree: "SSLC", year: "2020", score: "76.2%" },
  ],
  skills: [
    { category: "Languages", icon: "💻", items: ["Java", "JavaScript"] },
    { category: "Frontend", icon: "🎨", items: ["React.js", "HTML", "CSS"] },
    { category: "Database", icon: "🗄️", items: ["MySQL"] },
    { category: "Tools", icon: "🔧", items: ["Git", "GitHub", "Vite", "Vercel", "Netlify"] },
    { category: "Other", icon: "🤖", items: ["Prompt Engineering", "REST API"] },
  ],
  projects: [
    {
      title: "Annapurna+",
      subtitle: "A Smart Food Rescue Platform",
      desc: "A smart food rescue platform connecting donors, volunteers, and NGOs with role-based access, AI-powered Smart Routing Engine, and real-time tracking.",
      points: [
        "Built 12 modules including food donation, live map tracking, volunteer management and admin dashboard",
        "Implemented Smart Routing Engine for optimal food distribution and real-time expiry alerts",
        "Designed impact analytics with leaderboards and gamification features",
      ],
      stack: ["React 18", "Vite", "JavaScript", "CSS", "Context API"],
      github: "https://github.com/lokshana-dv/Annapurna-plus",
      live: "https://annapurna-plus.netlify.app/",
      emoji: "🍱",
      featured: true,
    },
    {
      title: "MovieVault",
      subtitle: "Interactive Movie Search App",
      desc: "An interactive movie search web app with real-time TMDB API integration, rating filters, and fully responsive UI.",
      points: [
        "Integrated TMDB API for real-time movie data fetching",
        "Implemented rating-based filter with fully responsive UI",
      ],
      stack: ["React.js", "Vite", "TMDB API", "CSS"],
      github: "https://github.com/lokshana-dv/MovieVault",
      live: "https://movie-vault-seven.vercel.app/",
      emoji: "🎬",
      featured: false,
    },
    {
      title: "QuickCart",
      subtitle: "E-Commerce Frontend",
      desc: "A React-based e-commerce frontend with product search, auto-suggestions, sorting, and reusable components.",
      points: [
        "Built reusable components with search auto-suggestions",
        "Designed responsive Navbar, Sidebar and product cards",
      ],
      stack: ["React.js", "JavaScript", "HTML", "CSS"],
      github: "https://github.com/lokshana-dv/QuickCart",
      live: "https://quick-cart-knvh.vercel.app/",
      emoji: "🛒",
      featured: false,
    },
  ],
  achievements: [
    {
      icon: "📜",
      title: "Research Paper Presentation — ICAIO 2025",
      desc: 'Presented "Veripro — A Blockchain-Based Technology to Detect Fake Social Media Profiles" at International Conference on AI for the Oceans 2025, SRM Institute of Science and Technology. UN Endorsed Event.',
      year: "Apr 2025",
    },
    {
      icon: "🏆",
      title: "Grand Finalist — Niral Thiruvizha Hackathon 2024",
      desc: "Selected as Grand Finalist in State Level Competition organised by Tamil Nadu Skill Development Corporation (TNSDC). Awarded ₹10,000 grant for project participation.",
      year: "Jun 2024",
    },
  ],
  certifications: [
    { org: "Wipro TalentNext", name: "Java Full Stack", detail: "Digital Skills Readiness Program · 2025" },
    { org: "Infosys Springboard", name: "Database Management System", detail: "Part 1 & Part 2 · 2023" },
    { org: "NPTEL · IIT Kharagpur", name: "Soft Skill Development", detail: "Elite Certificate · Govt. of India Funded · 2023" },
  ],
  internship: {
    role: "Prompt Engineering Intern",
    company: "Leora Infotech Private Limited",
    date: "June 2025",
    points: [
      "Completed training in Prompt Engineering and Python programming fundamentals",
      "Gained foundational knowledge in AI systems and modern prompt design principles",
      "Contributed practical solutions to real-world challenges using AI approaches",
      "Demonstrated analytical thinking, problem-solving, and adaptability",
    ],
  },
};

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeUp({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease`,
    }}>
      {children}
    </div>
  );
}

const styles = {
  vars: {
    navy: "#0a1628", blue: "#1a56db", blueLight: "#3b82f6",
    bluePale: "#eff6ff", accent: "#0ea5e9", gold: "#f59e0b",
    gray100: "#f8fafc", gray200: "#e2e8f0", gray400: "#94a3b8",
    gray600: "#475569", gray800: "#1e293b", text: "#0f172a",
  }
};

const S = styles.vars;

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home","about","skills","projects","achievements","certifications","internship"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) { setActiveSection(id); break; }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["home","about","skills","projects","achievements","certifications","internship"];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: S.text, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: ${S.blue}; border-radius: 3px; }
        a { text-decoration: none; }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${S.gray200}`, padding: "0 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: S.navy }}>
          Lokshana<span style={{ color: S.blue }}>.</span>
        </div>
        <div style={{ display: "flex", gap: "1.8rem" }}>
          {navLinks.map(s => (
            <a key={s} href={`#${s}`} style={{
              color: activeSection === s ? S.blue : S.gray600,
              fontWeight: activeSection === s ? 600 : 400,
              fontSize: "0.85rem", transition: "color 0.2s", textTransform: "capitalize",
            }}>{s}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{
        minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr",
        alignItems: "center", padding: "100px 8% 60px",
        background: "linear-gradient(135deg, #f0f7ff 0%, #ffffff 50%, #e8f4fd 100%)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, background: `radial-gradient(circle, rgba(26,86,219,0.08) 0%, transparent 70%)`, borderRadius: "50%" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: S.bluePale, border: `1px solid rgba(26,86,219,0.2)`,
            color: S.blue, padding: "6px 16px", borderRadius: 100,
            fontSize: "0.82rem", fontWeight: 600, marginBottom: "1.5rem",
            animation: "fadeUp 0.6s ease forwards",
          }}>
            <span style={{ width: 6, height: 6, background: S.blue, borderRadius: "50%", display: "inline-block" }} />
            Final Year B.Tech IT Student — 2026
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 700,
            lineHeight: 1.15, color: S.navy, marginBottom: "1rem",
          }}>
            {data.name.split(" ").slice(0, 2).join(" ")}<br />
            <span style={{ color: S.blue, borderBottom: `3px solid ${S.blue}`, paddingBottom: 2 }}>
              {data.name.split(" ").slice(2).join(" ")}
            </span>
          </h1>
          <p style={{ fontSize: "1rem", color: S.gray600, lineHeight: 1.7, maxWidth: 480, marginBottom: "2rem" }}>
            {data.tagline}
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#projects" style={{
              background: S.blue, color: "white", padding: "12px 28px",
              borderRadius: 8, fontWeight: 600, fontSize: "0.9rem",
              boxShadow: `0 4px 15px rgba(26,86,219,0.3)`, transition: "all 0.2s",
            }}>View Projects</a>
            <a href={data.github} target="_blank" style={{
              background: "transparent", color: S.blue, padding: "12px 28px",
              borderRadius: 8, fontWeight: 600, fontSize: "0.9rem",
              border: `2px solid ${S.blue}`, transition: "all 0.2s",
            }}>GitHub Profile</a>
          </div>
        </div>

        {/* Hero Card */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{
            background: "white", borderRadius: 20, padding: "2rem",
            boxShadow: "0 20px 60px rgba(0,0,0,0.1)", width: 300,
            border: `1px solid ${S.gray200}`,
          }}>
            <div style={{
              width: 80, height: 80,
              background: `linear-gradient(135deg, ${S.blue}, ${S.accent})`,
              borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "white",
              fontWeight: 700, marginBottom: "1rem",
            }}>LD</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: S.navy, marginBottom: "0.3rem" }}>
              Lokshana Dharshini
            </div>
            <div style={{ fontSize: "0.82rem", color: S.blue, fontWeight: 600, marginBottom: "1.2rem" }}>
              Frontend Developer · React.js
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
              {[["3","Live Projects"],["3","Certifications"],["2","Achievements"],["7.9","CGPA/10"]].map(([n,l]) => (
                <div key={l} style={{ background: S.gray100, borderRadius: 10, padding: "0.8rem", textAlign: "center" }}>
                  <div style={{ fontSize: "1.4rem", fontWeight: 700, color: S.blue, fontFamily: "'Playfair Display', serif" }}>{n}</div>
                  <div style={{ fontSize: "0.7rem", color: S.gray600, fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "80px 8%", background: S.navy }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: "rgba(255,255,255,0.1)", color: S.accent, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>About Me</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: "white", marginBottom: "0.5rem" }}>Who I Am</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "3rem" }}>A passionate developer from R.M.K. Engineering College</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            <div>
              {["I'm a final-year B.Tech Information Technology student at R.M.K. Engineering College (2022–2026), passionate about building real-world web applications that make a difference.",
                "With hands-on experience in React.js, JavaScript, and MySQL, I love turning ideas into functional, scalable products.",
                "I've presented research at an international conference, won funding at a state-level hackathon, and completed certifications from Wipro, Infosys, and NPTEL/IIT."
              ].map((t, i) => (
                <p key={i} style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "1rem" }}>{t}</p>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { icon: "🎓", title: "R.M.K. Engineering College", sub: "B.Tech IT · CGPA 7.9/10 · 2022–2026" },
                { icon: "📄", title: "Research Paper — ICAIO 2025", sub: "UN Endorsed International Conference at SRM Institute" },
                { icon: "🏆", title: "State Hackathon Grand Finalist", sub: "Niral Thiruvizha 2024 · ₹10,000 Grant by TNSDC" },
                { icon: "💼", title: "Prompt Engineering Intern", sub: "Leora Infotech Pvt. Ltd. · June 2025" },
              ].map(({ icon, title, sub }) => (
                <div key={title} style={{
                  display: "flex", alignItems: "flex-start", gap: "1rem",
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, padding: "1rem",
                }}>
                  <div style={{
                    width: 40, height: 40, background: `linear-gradient(135deg, ${S.blue}, ${S.accent})`,
                    borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1.1rem", flexShrink: 0,
                  }}>{icon}</div>
                  <div>
                    <div style={{ color: "white", fontSize: "0.88rem", fontWeight: 600, marginBottom: "0.2rem" }}>{title}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </section>

      {/* EDUCATION */}
      <section style={{ padding: "80px 8%", background: S.gray100 }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: S.bluePale, color: S.blue, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>Education</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: S.navy, marginBottom: "2rem" }}>Academic Background</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 700 }}>
            {data.education.map((e, i) => (
              <div key={i} style={{
                background: "white", borderRadius: 16, padding: "1.5rem",
                border: `1px solid ${S.gray200}`, display: "flex",
                justifyContent: "space-between", alignItems: "center",
              }}>
                <div>
                  <div style={{ fontWeight: 700, color: S.navy, fontSize: "0.95rem" }}>{e.institution}</div>
                  <div style={{ color: S.blue, fontSize: "0.85rem", fontWeight: 600 }}>{e.degree} · {e.score}</div>
                </div>
                <div style={{ background: S.bluePale, color: S.blue, padding: "4px 14px", borderRadius: 100, fontSize: "0.8rem", fontWeight: 700 }}>{e.year}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "80px 8%", background: "white" }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: S.bluePale, color: S.blue, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>Skills</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: S.navy, marginBottom: "0.5rem" }}>Technical Skills</h2>
          <p style={{ color: S.gray600, marginBottom: "2.5rem" }}>Technologies I work with</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1.2rem" }}>
            {data.skills.map(({ category, icon, items }) => (
              <div key={category} style={{
                background: S.gray100, borderRadius: 16, padding: "1.5rem",
                border: `1px solid ${S.gray200}`, transition: "all 0.3s",
              }}>
                <div style={{ fontSize: "1.6rem", marginBottom: "0.6rem" }}>{icon}</div>
                <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: 1, color: S.blue, fontWeight: 700, marginBottom: "0.8rem" }}>{category}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {items.map(item => (
                    <span key={item} style={{ background: S.bluePale, color: S.blue, padding: "3px 10px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 600 }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "80px 8%", background: S.gray100 }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: S.bluePale, color: S.blue, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>Projects</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: S.navy, marginBottom: "0.5rem" }}>Things I've Built</h2>
          <p style={{ color: S.gray600, marginBottom: "2.5rem" }}>Live deployed projects with real features</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {data.projects.map((p) => (
              <div key={p.title} style={{
                background: "white", borderRadius: 20, border: `1px solid ${S.gray200}`,
                overflow: "hidden", display: p.featured ? "grid" : "block",
                gridTemplateColumns: p.featured ? "280px 1fr" : undefined,
              }}>
                {p.featured && (
                  <div style={{ background: `linear-gradient(135deg, ${S.navy}, #1a3a6b)`, padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <span style={{ background: S.gold, color: S.navy, padding: "3px 12px", borderRadius: 100, fontSize: "0.72rem", fontWeight: 700, display: "inline-block", marginBottom: "1rem" }}>⭐ Featured</span>
                      <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{p.emoji}</div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: "white", marginBottom: "0.4rem" }}>{p.title}</div>
                      <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>{p.subtitle}</div>
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem" }}>
                      <a href={p.live} target="_blank" style={{ background: S.blue, color: "white", padding: "8px 16px", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600 }}>🌐 Live</a>
                      <a href={p.github} target="_blank" style={{ background: "rgba(255,255,255,0.1)", color: "white", padding: "8px 16px", borderRadius: 8, fontSize: "0.8rem", fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)" }}>⌨ Code</a>
                    </div>
                  </div>
                )}
                <div style={{ padding: "1.5rem" }}>
                  {!p.featured && (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.8rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                        <span style={{ fontSize: "2rem" }}>{p.emoji}</span>
                        <div>
                          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: S.navy }}>{p.title}</div>
                          <div style={{ fontSize: "0.8rem", color: S.gray600 }}>{p.subtitle}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <a href={p.live} target="_blank" style={{ background: S.blue, color: "white", padding: "6px 14px", borderRadius: 8, fontSize: "0.78rem", fontWeight: 600 }}>🌐 Live</a>
                        <a href={p.github} target="_blank" style={{ background: S.gray100, color: S.gray600, padding: "6px 14px", borderRadius: 8, fontSize: "0.78rem", fontWeight: 600 }}>⌨ Code</a>
                      </div>
                    </div>
                  )}
                  <p style={{ fontSize: "0.88rem", color: S.gray600, lineHeight: 1.6, marginBottom: "1rem" }}>{p.desc}</p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                    {p.points.map((pt, i) => (
                      <li key={i} style={{ fontSize: "0.83rem", color: S.gray600, paddingLeft: "1.2rem", position: "relative" }}>
                        <span style={{ position: "absolute", left: 0, color: S.blue }}>▹</span>{pt}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {p.stack.map(s => (
                      <span key={s} style={{ background: S.gray100, color: S.gray600, padding: "3px 10px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 600 }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" style={{ padding: "80px 8%", background: S.navy }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: "rgba(255,255,255,0.1)", color: S.accent, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>Achievements</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: "white", marginBottom: "0.5rem" }}>Milestones</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginBottom: "2.5rem" }}>Recognition and accomplishments</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", maxWidth: 800 }}>
            {data.achievements.map((a) => (
              <div key={a.title} style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16, padding: "1.5rem", display: "flex", gap: "1.2rem", alignItems: "flex-start",
              }}>
                <div style={{ fontSize: "2rem", flexShrink: 0 }}>{a.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "white", fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.4rem" }}>{a.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.83rem", lineHeight: 1.6 }}>{a.desc}</div>
                </div>
                <div style={{ background: "rgba(59,130,246,0.2)", color: S.blueLight, padding: "4px 12px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, whiteSpace: "nowrap", flexShrink: 0 }}>{a.year}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={{ padding: "80px 8%", background: "white" }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: S.bluePale, color: S.blue, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>Certifications</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: S.navy, marginBottom: "0.5rem" }}>Credentials</h2>
          <p style={{ color: S.gray600, marginBottom: "2.5rem" }}>Certified by top organizations</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {data.certifications.map((c) => (
              <div key={c.name} style={{
                background: S.gray100, borderRadius: 16, padding: "1.5rem",
                border: `1px solid ${S.gray200}`, borderTop: `4px solid ${S.blue}`,
              }}>
                <div style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: 1, color: S.blue, fontWeight: 700, marginBottom: "0.5rem" }}>{c.org}</div>
                <div style={{ fontSize: "0.95rem", fontWeight: 600, color: S.navy, marginBottom: "0.4rem" }}>{c.name}</div>
                <div style={{ fontSize: "0.8rem", color: S.gray600 }}>{c.detail}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </section>

      {/* INTERNSHIP */}
      <section id="internship" style={{ padding: "80px 8%", background: S.gray100 }}>
        <FadeUp>
          <span style={{ display: "inline-block", background: S.bluePale, color: S.blue, padding: "4px 14px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: "0.8rem" }}>Experience</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem,3vw,2.5rem)", fontWeight: 700, color: S.navy, marginBottom: "0.5rem" }}>Internship</h2>
          <p style={{ color: S.gray600, marginBottom: "2.5rem" }}>Real-world work experience</p>
          <div style={{ background: "white", borderRadius: 20, padding: "2rem", maxWidth: 700, border: `1px solid ${S.gray200}`, borderLeft: `4px solid ${S.blue}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: S.navy }}>{data.internship.role}</div>
                <div style={{ color: S.blue, fontSize: "0.88rem", fontWeight: 500 }}>{data.internship.company}</div>
              </div>
              <div style={{ background: S.bluePale, color: S.blue, padding: "6px 14px", borderRadius: 100, fontSize: "0.8rem", fontWeight: 700 }}>{data.internship.date}</div>
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {data.internship.points.map((pt, i) => (
                <li key={i} style={{ color: S.gray600, fontSize: "0.88rem", lineHeight: 1.6, paddingLeft: "1.2rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: S.blue }}>▹</span>{pt}
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </section>

      {/* FOOTER */}
      <footer style={{ background: S.gray800, color: "white", padding: "60px 8%", textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>{data.name}</div>
        <div style={{ color: S.accent, fontSize: "0.9rem", marginBottom: "2rem" }}>Final Year B.Tech IT · R.M.K. Engineering College · 2026</div>
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          {[
            { label: "📧 Email", href: `mailto:${data.email}` },
            { label: "💼 LinkedIn", href: data.linkedin },
            { label: "⌨ GitHub", href: data.github },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" style={{
              background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.8)",
              padding: "10px 22px", borderRadius: 8, fontSize: "0.85rem", fontWeight: 500,
              border: "1px solid rgba(255,255,255,0.1)",
            }}>{label}</a>
          ))}
        </div>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8rem" }}>© 2025 Lokshana Dharshini D V · Built with ❤️ using React</div>
      </footer>
    </div>
  );
}
