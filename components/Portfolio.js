"use client";

import usePortfolioAnimations from "./usePortfolioAnimations";

export default function Portfolio() {
  usePortfolioAnimations();

  return (
    <>
      <div className="loader">
        <span>Muhammad Khan</span>
        <div />
      </div>
      <div className="cursor" />
      <div className="cursor-ring" />
      <div className="noise" />
      <div className="progress" />

      <nav className="nav">
        <a href="#hero" className="brand">
          Khan<span>Dev.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="hire">
          Hire Me
        </a>
      </nav>

      <section id="hero" className="hero panel-red">
        <div className="hero-video-bg" aria-hidden="true">
          <video autoPlay muted loop playsInline preload="auto">
            <source src="/assets/hero-bg.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-bg-word">PORTFOLIO</div>
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-content">
          <div className="hero-left">
            <p className="kicker split">AVAILABLE FOR FULL-STACK PROJECTS</p>
            <h1 className="hero-title split">
              Hi, I&rsquo;m
              <br />
              <span>Muhammad Khan</span>
              <br />
              Senior Full-Stack Developer
            </h1>
            <p className="hero-copy reveal-up">
              I build high-performance web applications, SaaS platforms and
              eCommerce solutions using React, Next.js, Node.js, WordPress and
              Shopify.
            </p>
            <div className="hero-actions reveal-up">
              <a href="#projects" className="btn btn-light magnetic">
                View Projects
              </a>
              <a href="#contact" className="btn btn-dark magnetic">
                Contact Khan
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="play-reel magnetic">
              <span>▶</span>
              <small>
                Scroll
                <br />
                Reel
              </small>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          Scroll down <span />
        </div>
      </section>

      <section id="about" className="about panel-red">
        <div className="about-phone parallax-left">
          <div className="phone-notch" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/ali-boy.jpg"
            alt="Muhammad Khan developer profile placeholder"
          />
        </div>
        <div className="about-copy parallax-right">
          <p className="tiny">01 · ABOUT ME</p>
          <h2 className="split">
            I build scalable web applications, SaaS platforms and eCommerce
            solutions with clean interfaces and strong backend systems.
          </h2>
          <p>
            I&rsquo;m Muhammad Khan, a Senior Full-Stack Developer with 9+ years
            of professional experience designing, developing and delivering
            scalable web applications, SaaS platforms and eCommerce solutions for
            local and international clients. I work with React.js, Next.js,
            Node.js, WordPress and Shopify to deliver clean, maintainable and
            high-performing solutions.
          </p>
          <div className="about-stats">
            <div>
              <strong>9+</strong>
              <span>Years Exp.</span>
            </div>
            <div>
              <strong>25+</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>Full</strong>
              <span>Stack</span>
            </div>
          </div>
        </div>
        <div className="wave" />
      </section>

      <section id="process" className="process process-showcase">
        <div className="process-dots process-dots-top" />
        <div className="process-dots process-dots-bottom" />
        <div className="process-glow" />

        <div className="process-left">
          <a href="#hero" className="process-logo">
            Muhammad<span>Khan.</span>
          </a>
          <p className="kicker process-kicker split">SENIOR FULL-STACK DEVELOPER</p>
          <h2 className="process-title split">
            Let me show you
            <br />
            how I <span>build</span>
            <br />
            scalable <span>digital</span>
            <br />
            <span>products.</span>
          </h2>
          <p className="process-intro process-intro-dark">
            A structured full-stack process that turns ideas into responsive,
            scalable and high-performing web applications.
          </p>

          <div className="process-avatar">
            <div className="avatar-red-orb" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/ali-boy.jpg"
              alt="Muhammad Khan developer profile placeholder"
            />
            <span className="floating-badge code-badge">&lt;/&gt;</span>
            <span className="floating-badge ux-badge">UI/UX</span>
          </div>
        </div>

        <div className="process-right">
          <div className="process-path path-a" />
          <div className="process-path path-b" />
          <div className="process-path path-c" />

          <div className="process-card pc1">
            <span>01</span>
            <h3>Discover</h3>
            <p>
              Understand product goals, business requirements, users and
              technical scope.
            </p>
          </div>
          <div className="process-card pc2">
            <span>02</span>
            <h3>Design</h3>
            <p>
              Plan interfaces, data flow, architecture and scalable development
              direction.
            </p>
          </div>
          <div className="process-card pc3">
            <span>03</span>
            <h3>Build</h3>
            <p>Build frontend apps, backend APIs, CMS solutions and integrations.</p>
          </div>
          <div className="process-card pc4">
            <span>04</span>
            <h3>Launch</h3>
            <p>
              Optimize performance, test workflows and deploy stable
              production-ready systems.
            </p>
          </div>

          <div className="process-result">
            <span>&lt;/&gt;</span>
            <p>
              Scalable Code.
              <br />
              Fast Performance.
              <br />
              Reliable Results.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="projects dark-section">
        <div className="section-head center">
          <p className="tiny">03 · SELECTED WORK</p>
          <h2 className="split">
            Selected SaaS, eCommerce and CMS projects delivered worldwide.
          </h2>
        </div>
        <div className="project-controls">
          <button
            className="project-arrow project-prev"
            type="button"
            aria-label="Previous projects"
          >
            ←
          </button>
          <span>Drag or scroll project cards</span>
          <button
            className="project-arrow project-next"
            type="button"
            aria-label="Next projects"
          >
            →
          </button>
        </div>
        <div className="horizontal-wrap">
          <div className="project-track">
            {projects.map((p) => (
              <article className="project-card" key={p.title}>
                <span>{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="skills white-section">
        <div className="section-head">
          <p className="tiny dark">04 · EXPERTISE</p>
          <h2 className="split dark-title">
            Tech stack built for modern products.
          </h2>
        </div>
        <div className="skill-cloud">
          {skills.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </section>

      <section id="experience" className="experience dark-section">
        <div className="section-head center">
          <p className="tiny">05 · EXPERIENCE</p>
          <h2 className="split">
            Experience that connects frontend, backend and business goals.
          </h2>
        </div>
        <div className="timeline-grid">
          {experience.map((e) => (
            <article className="timeline-card" key={e.role + e.company}>
              <span>{e.period}</span>
              <h3>{e.role}</h3>
              <strong>{e.company}</strong>
              <p>{e.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="awards" className="awards panel-red">
        <div className="section-head center">
          <p className="tiny">06 · CORE COMPETENCIES</p>
          <h2 className="split">
            What I bring to every product, from planning to deployment.
          </h2>
        </div>
        <div className="award-grid">
          {awards.map((a) => (
            <article className="award-card" key={a.num}>
              <span>{a.num}</span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact panel-red">
        <div className="contact-box">
          <p className="tiny">07 · CONTACT</p>
          <h2 className="split">
            Need a senior full-stack developer? Let&rsquo;s build something
            scalable.
          </h2>
          <div className="contact-links">
            <a className="magnetic" href="mailto:codewithpassion3@gmail.com">
              Email
            </a>
            <a
              className="magnetic"
              href="https://wa.me/923212274320"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="magnetic" href="tel:+923212274320">
              Call
            </a>
            <a
              className="magnetic"
              href="https://github.com/peterCode3"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="magnetic"
              href="https://linkedin.com/in/mkhan37"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer>© 2026 Muhammad Khan · Senior Full-Stack Developer</footer>
    </>
  );
}

const projects = [
  {
    tag: "Enterprise / SaaS",
    title: "Capital Chain",
    desc: "Full-stack SaaS and blockchain platform with responsive front-end, back-end services, APIs and secure checkout integration.",
    href: "https://capitalchain.co",
  },
  {
    tag: "Crypto / Media",
    title: "Coin Edition",
    desc: "High-performance crypto news and media platform with custom CMS, fast page loads and SEO-focused architecture.",
    href: "https://coinedition.com",
  },
  {
    tag: "Logistics / Business",
    title: "eNorth Logistics",
    desc: "Logistics and freight web application with clean UI, API-driven content and scalable, production-ready structure.",
    href: "https://enorthlogistics.com",
  },
  {
    tag: "Shopify / eCommerce",
    title: "Beddora",
    desc: "Custom Shopify store with theme customization, advanced filtering and an optimized, conversion-focused shopping experience.",
    href: "https://beddora.ca",
  },
  {
    tag: "Shopify / Retail",
    title: "Dr. Scent",
    desc: "Shopify eCommerce build with custom apps, third-party integrations and performance and responsiveness improvements.",
    href: "https://dr-scent.com",
  },
  {
    tag: "Fitness / Sports",
    title: "3P Weightlifting",
    desc: "Fitness and sports platform built for speed and responsiveness with a modern, accessible user interface.",
    href: "https://3pweightlifting.com",
  },
  {
    tag: "Security / Corporate",
    title: "G Force Security",
    desc: "Corporate security website with custom WordPress development, SEO best practices and strong on-page performance.",
    href: "https://gforcesecurity.ca",
  },
  {
    tag: "Automotive",
    title: "Nissan Dubai",
    desc: "Automotive web experience with responsive interfaces, API integrations and optimized performance across devices.",
    href: "https://en.nissan-dubai.com",
  },
];

const skills = [
  "React.js",
  "Next.js",
  "JavaScript ES6+",
  "TypeScript",
  "Node.js",
  "Express.js",
  "HTML5",
  "CSS3",
  "Tailwind",
  "Bootstrap",
  "PHP",
  "REST APIs",
  "GraphQL",
  "Databases",
  "WordPress",
  "WooCommerce",
  "Elementor",
  "ACF",
  "Shopify",
  "Liquid",
  "Custom Apps",
  "Yoast SEO",
  "Schema Markup",
  "Technical SEO",
  "Git",
  "GitHub",
];

const experience = [
  {
    period: "Dec 2025 · Present",
    role: "Software Developer",
    company: "Capital Chain — Dubai, UAE (Remote)",
    desc: "Develop and maintain full-stack web and blockchain-related platforms, build responsive front-ends, back-end services and APIs, contribute to architecture and implement security best practices in Agile teams.",
  },
  {
    period: "Oct 2025 · Nov 2025",
    role: "Full-Stack Developer",
    company: "Ezify SMC Pvt. Ltd. — Lahore, Pakistan",
    desc: "Built and maintained web and eCommerce platforms with an international team using React.js, Next.js, Node.js and Express.js, created custom Shopify apps and integrations and improved performance and UX.",
  },
  {
    period: "Feb 2022 · Oct 2025",
    role: "Senior Full-Stack Developer",
    company: "Insightful Ideas — Islamabad, Pakistan",
    desc: "Designed complete web apps with React, Next.js, Node.js and Tailwind, built custom WordPress themes and plugins, developed Shopify stores and apps, and delivered 15+ international projects across Canada, UAE, USA and Europe.",
  },
  {
    period: "Jan 2019 · Jan 2022",
    role: "Senior Frontend Developer",
    company: "Emaan Creations — Lahore, Pakistan",
    desc: "Developed responsive, modern user interfaces, integrated frontend components with REST APIs and CMS platforms, optimized performance and cross-browser compatibility and mentored junior developers.",
  },
  {
    period: "Aug 2017 · Jan 2019",
    role: "Web Developer",
    company: "1DOT Digital — Lahore, Pakistan",
    desc: "Developed business and eCommerce websites using WordPress and PHP, customized WooCommerce stores and payment gateways and implemented responsive designs, SEO and speed/security improvements.",
  },
];

const awards = [
  {
    num: "01",
    title: "Full-Stack Engineering",
    desc: "Building responsive front-end interfaces alongside back-end services, APIs and database integrations end to end with clean, maintainable code.",
  },
  {
    num: "02",
    title: "CMS & eCommerce",
    desc: "Custom WordPress themes and plugins with Elementor, ACF and Yoast, plus Shopify stores, custom apps and third-party integrations.",
  },
  {
    num: "03",
    title: "Performance & SEO",
    desc: "Technical SEO, schema markup and Core Web Vitals tuning with Lighthouse and PageSpeed for fast, discoverable, production-ready sites.",
  },
];
