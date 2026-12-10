
import { useEffect, useState } from "react";
import "./App.css";

const roles = [
  "Computer Science Student",
  "Full-Stack Developer",
  "Building Real Projects",
];

const navItems = [
  ["top", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

const skills = ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Git & GitHub"];

const projects = [
  {
    title: "BMW Premium Rentals",
    desc: "A car rental platform with vehicle listings, booking functionality, and an admin dashboard.",
    tag: "MERN Stack",
    image: "bmw.png",
    live: "https://bmw-premium-rentals.vercel.app/",
    github: "https://github.com/malaikashafiq40-alt/bmw-premium-rentals",
  },
  {
    title: "Starlight Marquee",
    desc: "A multi-hall wedding venue booking system developed as my final year project.",
    tag: "PHP · MySQL · JavaScript",
    image: "starlight.png",
    live: "https://starlight-marquee.42web.io/starlightmarquee/",
  },
  {
  title: "Personal Portfolio",
  desc: "A responsive portfolio website showcasing my skills, projects, and development journey.",
  tag: "React · Vite · CSS",
  image: "portfolio.png",
  live: "https://malaika-portfolio-vercel.vercel.app/",
  github: "https://github.com/malaikashafiq40-alt/malaika-portfolio",
},
];

const GITHUB = "https://github.com/malaikashafiq40-alt";
const LINKEDIN = "https://linkedin.com/in/malaika-s-a9ab253b5";
const EMAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=malaikashafiq40@gmail.com";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [progress, setProgress] = useState(0);
  const [activeLink, setActiveLink] = useState("top");
  const [avatarError, setAvatarError] = useState(false);

  // Theme: light by default, remembers the choice
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));

  // Typing effect
  useEffect(() => {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const type = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        setTypedText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(type, 1400);
          return;
        }
      } else {
        charIndex--;
        setTypedText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      timer = setTimeout(type, deleting ? 45 : 85);
    };

    timer = setTimeout(type, 400);
    return () => clearTimeout(timer);
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    window.addEventListener("scroll", update);
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Reveal on scroll + active nav link
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            revealObserver.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveLink(e.target.id);
        }),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    document
      .querySelectorAll("header#top, main section[id]")
      .forEach((s) => sectionObserver.observe(s));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* NAVBAR: logo on the left, everything else on the right */}
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#top" className="logo" onClick={closeMenu}>
            Malaika <span>Shafiq</span>
          </a>

          <div className="nav-right">
            <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={activeLink === id ? "active" : ""}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title="Toggle theme"
            >
              {theme === "light" ? "☾" : "☀"}
            </button>

            <a href="/resume.pdf" download className="cv-btn">
              Resume ↓
            </a>

            <button
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="hero">
        <div className="hero-text">
          <p className="hi-line reveal">Hi, I'm</p>
          <h1 className="hero-name reveal">
            Malaika <span>Shafiq</span>
          </h1>
          <p className="hero-role reveal">
            <span>{typedText}</span>
            <span className="cursor">|</span>
          </p>
          <p className="hero-desc reveal">
  I'm a Computer Science graduate and Full-Stack Web Developer
  with hands-on experience building responsive web applications.
  I work with React, Node.js, Express, MongoDB, PHP and MySQL,
  and enjoy turning ideas into practical, user-friendly solutions.
</p>

          <div className="hero-actions reveal">
            <a href="#projects" className="btn btn-primary">
              View My Work →
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="social-row reveal">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
              GH
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href={EMAIL} aria-label="Email">
              @
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="glow" />
          <div className="avatar">
            {!avatarError ? (
             <img
  src={theme === "light" ? "/profile_light.png" : "/profile_dark.png"}
  alt="Malaika Shafiq"
  onError={() => setAvatarError(true)}
/>
            ) : (
              <span>MS</span>
            )}
          </div>
          <div className="float-chip chip-code">&lt;/&gt;</div>
          <div className="float-chip chip-react">React</div>
        </div>
      </header>

      <main>
        {/* ABOUT */}
<section id="about" className="section">
  <h2 className="section-title reveal">About Me</h2>

  <div className="about-intro reveal">
    <p className="body-text">
      I'm a Computer Science graduate passionate about building
      modern, responsive, and user-friendly web applications.
      I enjoy solving real-world problems through technology
      and turning ideas into practical digital solutions.
    </p>

    <p className="body-text">
      My development journey includes working on frontend and
      backend applications, database-driven systems, and
      full-stack projects. Through my academic work, internships,
      and personal projects, I've developed a strong interest
      in creating useful and well-structured digital experiences.
    </p>
  </div>

  <div className="about-details reveal">
    <div className="about-detail-heading">
      <span>BEYOND THE CODE</span>
      <h3>A little more about my journey.</h3>
    </div>

    <div className="about-detail-grid">
      <div className="about-detail-item">
        <span className="about-number">01</span>
        <h4>Development</h4>
        <p>
          I build responsive websites and full-stack applications,
          focusing on clean interfaces, functionality, and user experience.
        </p>
      </div>

      <div className="about-detail-item">
        <span className="about-number">02</span>
        <h4>Technology Interests</h4>
        <p>
          I'm interested in web technologies, Artificial Intelligence,
          Machine Learning, and Natural Language Processing.
        </p>
      </div>

      <div className="about-detail-item">
        <span className="about-number">03</span>
        <h4>Continuous Learning</h4>
        <p>
          I enjoy exploring new tools, improving my technical abilities,
          and learning how technology can solve practical problems.
        </p>
      </div>
    </div>

    <div className="about-bottom">
      <div>
        <span>EDUCATION</span>
        <strong>BS Computer Science</strong>
        <p>University of Swat, Pakistan</p>
      </div>

      <div>
        <span>FINAL YEAR PROJECT</span>
        <strong>Starlight Marquee</strong>
        <p>Wedding Hall Booking System</p>
      </div>

      <div>
        <span>TECHNOLOGIES</span>
        <strong>Full-Stack Development</strong>
        <p>React · Node.js · PHP · MySQL</p>
      </div>
    </div>
  </div>
</section>

        {/* SKILLS */}
<section id="skills" className="section alt">
 <div className="skills-heading reveal">
  <span className="skills-eyebrow">WHAT I WORK WITH</span>
  <h2 className="section-title">Technical Skills</h2>
  <p className="section-subtitle">
    Technologies and tools I use to build functional,
    responsive, and user-friendly applications.
  </p>
</div>

  <div className="skills-grid">

    <div className="skill-card reveal">
      <div className="skill-icon">🎨</div>
      <h3>Frontend Development</h3>
      <p>Creating responsive and user-friendly interfaces.</p>
      <div className="skill-tags">
        <span>HTML5</span>
        <span>CSS3</span>
        <span>JavaScript</span>
        <span>React.js</span>
      </div>
    </div>

    <div className="skill-card reveal">
      <div className="skill-icon">⚙️</div>
      <h3>Backend Development</h3>
      <p>Building application logic and server-side functionality.</p>
      <div className="skill-tags">
        <span>Node.js</span>
        <span>Express.js</span>
        <span>PHP</span>
      </div>
    </div>

    <div className="skill-card reveal">
      <div className="skill-icon">🗄️</div>
      <h3>Database Management</h3>
      <p>Working with databases to store and manage application data.</p>
      <div className="skill-tags">
        <span>MongoDB</span>
        <span>MySQL</span>
      </div>
    </div>

    <div className="skill-card reveal">
      <div className="skill-icon">🛠️</div>
      <h3>Tools & Platforms</h3>
      <p>Tools I use during development and project management.</p>
      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
      </div>
    </div>

  </div>
</section>
       {/* PROJECTS */}
<section id="projects" className="section">
  <div className="projects-heading reveal">
  <span className="projects-eyebrow">MY WORK</span>
  <h2 className="section-title">Featured Projects</h2>
  <p className="section-subtitle">
    A selection of projects that reflect my skills, creativity,
    and practical experience in web development.
  </p>
</div>


  <div className="projects-grid">
    {projects.map((p) => (
      <article className="project-card reveal" key={p.title}>
        <div className="project-thumb">
          <img src={p.image} alt={`${p.title} screenshot`} />
        </div>

        <div className="project-info">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>

          <span className="tag">{p.tag}</span>

          <div className="project-links">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            )}

            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </div>
        </div>
      </article>
    ))}
  </div>
</section>
        {/* CONTACT */}
<section id="contact" className="section alt">
  <div className="contact-container">
    <p className="contact-eyebrow reveal">GET IN TOUCH</p>

    <h2 className="section-title reveal">
      Let's Work <span>Together.</span>
    </h2>

    <p className="contact-intro reveal">
      Have an opportunity, a project idea, or just want to connect?
      I'd love to hear from you. Feel free to reach out.
    </p>

    <a href={EMAIL} className="contact-main-btn reveal">
      Let's Talk <span>↗</span>
    </a>

    <div className="contact-socials reveal">
      <a href={LINKEDIN} target="_blank" rel="noreferrer">
        <span className="contact-social-icon">in</span>
        <span>
          <strong>LinkedIn</strong>
          <small>Connect with me</small>
        </span>
        <span className="contact-arrow">↗</span>
      </a>

      <a href={GITHUB} target="_blank" rel="noreferrer">
        <span className="contact-social-icon">GH</span>
        <span>
          <strong>GitHub</strong>
          <small>Explore my projects</small>
        </span>
        <span className="contact-arrow">↗</span>
      </a>
    </div>

  
  </div>
</section>
      </main>

     <footer className="site-footer">
  <p>
    Designed & developed with purpose by
    <span> Malaika Shafiq</span>
    <span className="footer-dot"> · </span>
    {new Date().getFullYear()}
  </p>
</footer>
    </>
  );
}

export default App;