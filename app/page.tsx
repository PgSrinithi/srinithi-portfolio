import ContactActions from "./contact-actions";

const skills = [
  {
    title: "Frontend",
    items:
      "React.js, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Bootstrap, Micro Frontends, Responsive Design, Accessibility (a11y), Internationalization (i18n), Localization (l10n)",
  },
  {
    title: "State & data",
    items:
      "Redux, Redux Toolkit, MobX, Zustand, React Context, TanStack Query",
  },
  {
    title: "Backend & APIs",
    items:
      "C#, .NET, ASP.NET Core, REST APIs, GraphQL, Entity Framework Core, CQRS, MediatR, OAuth, Authentication & Authorization, Dependency Injection, Middleware",
  },
  { title: "Database", items: "MySQL, SQL" },
  {
    title: "Testing & tools",
    items:
      "Jest, React Testing Library, Cypress, Postman, Swagger, Git, GitHub Copilot",
  },
  {
    title: "Cloud & DevOps",
    items:
      "Azure App Service, Azure Functions, CI/CD (Azure DevOps Pipelines), Monitoring & Alerting",
  },
  {
    title: "Practices",
    items:
      "Agile (Scrum), Web Performance (Core Web Vitals), Secure Coding (SAST / Pen-Test Remediation), Cross-Origin Resource Sharing (CORS), Code Reviews, Mentoring",
  },
];

const experience = [
  {
    role: "Developer III - Software Engineering",
    company: "UST Global",
    location: "Kochi",
    dates: "Dec 2024 - Dec 2026",
    client: "Xerox",
    highlights: [
      "Led frontend development of a scalable e-commerce platform using Next.js and TypeScript; improved Largest Contentful Paint through code-splitting and lazy-loading of checkout routes.",
      "Redesigned the end-to-end checkout flow across cart, payment integration, and Redux/MobX state management to reduce friction and improve transaction success rate.",
      "Architected a micro-frontend solution enabling independent deployment of feature modules across multiple teams.",
      "Reduced weekly P1/P2 production incidents by configuring Azure App Service alerting on error-rate thresholds.",
      "Built a Document Builder for uploading, reordering, and customizing multi-page documents with live preview, plus real-time proofing with turn.js that reflects document changes based on user selections.",
      "Adopted TanStack Query for server-state management, eliminating redundant API calls and improving data-fetching consistency.",
      "Implemented OAuth-based Google Drive and Dropbox integrations for secure file import and export.",
      "Remediated vulnerabilities identified through SAST scans and penetration testing, strengthening application security.",
      "Delivered internationalization and localization for multi-language and region-specific experiences.",
    ],
  },
  {
    role: "Technology Analyst",
    company: "Infosys",
    location: "Coimbatore",
    dates: "Jul 2024 - Dec 2024",
    client: "Nutrien",
    highlights: [
      "Promoted after taking sole ownership of Nutrien's React.js frontend, previously shared across the team; accountable for architecture decisions, code quality, and delivery.",
    ],
  },
  {
    role: "Senior System Engineer",
    company: "Infosys",
    location: "Coimbatore",
    dates: "Jul 2022 - Jul 2024",
    client: "Nutrien",
    highlights: [
      "Owned full-stack delivery with React.js and .NET Core Web API, including MySQL schema design and query optimization.",
      "Introduced offline-capable features using GraphQL for low-connectivity environments.",
      "Reviewed pull requests and mentored newer engineers.",
    ],
  },
  {
    role: "System Engineer",
    company: "Infosys",
    location: "Coimbatore",
    dates: "Jul 2021 - Jul 2022",
    client: "Nutrien",
    highlights: [
      "Independently built and shipped React.js frontend features, collaborating directly with QA and design to close usability gaps.",
      "Took ownership of small feature scopes and contributed to Agile sprint planning.",
    ],
  },
  {
    role: "System Engineer Trainee",
    company: "Infosys",
    location: "Coimbatore",
    dates: "Feb 2021 - Jul 2021",
    client: "",
    highlights: [
      "Trained in React.js and Java Spring Boot; contributed to frontend and backend integration on team projects.",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 10h10m-4-4 4 4-4 4" />
    </svg>
  );
}

function ProjectPreview() {
  return (
    <div className="preview" aria-label="Illustrated e-commerce storefront interface">
      <div className="preview-topbar">
        <span className="preview-mark">PAPER / FORM</span>
        <span className="preview-nav">Prints&nbsp;&nbsp;&nbsp; Business&nbsp;&nbsp;&nbsp; Support</span>
        <span className="preview-cart">BAG <b>02</b></span>
      </div>
      <div className="preview-body">
        <div className="preview-copy">
          <span className="preview-kicker">MADE FOR WHAT&apos;S NEXT</span>
          <span className="preview-title">Good ideas<br />deserve great<br /><i>paper.</i></span>
          <span className="preview-link">Explore the collection <ArrowIcon /></span>
        </div>
        <div className="paper-stack" aria-hidden="true">
          <div className="paper-card paper-back"><span>MAKE<br />IT<br />MATTER</span></div>
          <div className="paper-card paper-front">
            <span className="paper-label">YOUR NEXT<br />BIG THING</span>
            <span className="paper-sun" />
            <span className="paper-foot">A LITTLE MORE YOU.</span>
          </div>
          <span className="paper-spark">✳</span>
        </div>
      </div>
      <div className="preview-foot">
        <span>01 / 04</span><span>PREMIUM PRINT, MADE SIMPLE</span><span>SCROLL TO EXPLORE ↓</span>
      </div>
      <span className="preview-sticker">NEXT.JS<br />× TYPESCRIPT</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Srinithi P G, home">
          <span className="wordmark-icon">S</span>
          <span>SRINITHI P G<small>FRONTEND ENGINEER</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="header-contact" href="#contact">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> FULL STACK ENGINEER · BANGALORE, INDIA</p>
          <h1>I make the<br />front end <span>feel</span><br />as good as it works.</h1>
          <p className="hero-intro">
            Frontend-focused engineer building fast, thoughtful digital experiences with React, Next.js, and TypeScript. I care about the details people notice, and the performance they shouldn&apos;t have to.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore my work <ArrowIcon /></a>
            <a className="text-link" href="#contact">Get in touch <span>↗</span></a>
          </div>
          <div className="hero-proof">
            <div><strong>5<span>+</span></strong><small>YEARS BUILDING<br />FOR THE WEB</small></div>
            <div><strong>3</strong><small>PROMOTIONS IN<br />UNDER 4 YEARS</small></div>
            <div><strong>2<span>×</span></strong><small>UST SUPER STAR<br />AWARD WINNER</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-caption"><span>SELECTED PROJECT / 01</span><span>ECOMMERCE · XEROX</span></div>
          <ProjectPreview />
          <div className="visual-note"><span className="note-star">✳</span><span>Performance-minded.<br />People-first.</span><span className="note-line" /></div>
        </div>
        <a className="scroll-cue" href="#work"><span /> SCROLL TO DISCOVER</a>
      </section>

      <section className="work-section" id="work">
        <div className="section-wrap work-inner">
          <div className="section-heading">
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>Good interfaces do<br />a lot of quiet work.</h2>
            <p className="section-aside">A few of the problems I&apos;ve enjoyed<br />making simpler.</p>
          </div>
          <article className="featured-project">
            <div className="project-meta"><span>01</span><span>ECOMMERCE PLATFORM · XEROX</span><span>2024 — 2026</span></div>
            <div className="project-content">
              <div className="project-description">
                <p className="eyebrow">A BETTER WAY TO GET TO CHECKOUT</p>
                <h3>Commerce, without<br />the friction.</h3>
                <p>Led frontend development for a scalable e-commerce experience, bringing together a faster storefront, a clearer checkout, and independently deployable features.</p>
                <div className="project-tags"><span>Next.js</span><span>TypeScript</span><span>Micro frontends</span><span>Azure</span></div>
              </div>
              <div className="project-outcomes">
                <div><span className="outcome-icon">↗</span><strong>Faster first impression</strong><p>Improved Largest Contentful Paint with code-splitting and lazy-loaded checkout routes.</p></div>
                <div><span className="outcome-icon">⌘</span><strong>Teams ship independently</strong><p>Architected a micro-frontend approach for feature modules across multiple teams.</p></div>
                <div><span className="outcome-icon">◎</span><strong>Checkout that makes sense</strong><p>Redesigned cart and payment flow, with state management built around the customer journey.</p></div>
              </div>
            </div>
            <div className="project-foot"><span>MY ROLE&nbsp; / &nbsp;FRONTEND LEAD</span><span>REACT · NEXT.JS · TYPESCRIPT · REDUX · MOBX</span></div>
          </article>
          <div className="supporting-work">
            <article className="support-project">
              <span className="support-index">02 / DOCUMENT WORKFLOW</span>
              <h3>Make every page<br />feel intentional.</h3>
              <p>Built a Document Builder for multi-page uploads, reordering, customization, and live preview. Real-time proofing with turn.js reflects each selection as it happens.</p>
              <span className="support-stack">DOCUMENT BUILDER · LIVE PREVIEW · TURN.JS</span>
            </article>
            <article className="support-project support-project-alt">
              <span className="support-index">03 / CONNECTED EXPERIENCES</span>
              <h3>Bring your files<br />along for the ride.</h3>
              <p>Added secure Google Drive and Dropbox import and export with OAuth, plus TanStack Query to reduce redundant API calls and bring consistency to server state.</p>
              <span className="support-stack">OAUTH · TANSTACK QUERY · API INTEGRATION</span>
            </article>
          </div>
        </div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="about-title">
          <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
          <h2>Frontend at heart.<br /><span>Full stack</span> by craft.</h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">I turn complicated product needs into clear, quick, accessible experiences.</p>
          <p>Over 5+ years, I&apos;ve worked across enterprise e-commerce and document workflows, with a frontend focus and the full-stack range to understand what happens behind every interaction. At UST, I led frontend development on the Xerox e-commerce platform. At Infosys, I grew from trainee to owning a client&apos;s React frontend.</p>
          <p>I care about web performance, accessibility, secure code, and the small details that make software feel considered. I also enjoy sharing what I know through code reviews and mentoring.</p>
          <div className="contact-strip">
            <span>BASED IN BANGALORE, INDIA</span>
            <span>srinithipg1999@gmail.com</span>
            <a href="tel:+917358983804">+91 73589 83804 <span>↗</span></a>
            <a href="https://www.linkedin.com/in/srinithipg/" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-wrap experience-inner">
          <div className="section-heading experience-heading">
            <div><p className="eyebrow">03 / THE JOURNEY</p><h2>Built one step<br />at a time.</h2></div>
            <p className="section-aside">Three promotions at Infosys in under four years. Now leading frontend work at UST.</p>
          </div>
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.role}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="timeline-main">
                  <div className="timeline-heading">
                    <div><h3>{job.role}</h3><p>{job.company}{job.client ? <> <span className="client-separator">·</span> Client: {job.client}</> : null}</p></div>
                    <div className="timeline-dates">{job.dates}<small>{job.location}</small></div>
                  </div>
                  <ul>{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <div className="skills-intro"><p className="eyebrow">04 / MY TOOLKIT</p><h2>Comfortable<br />across the stack.</h2><p>Deepest in frontend. Curious about everything around it.</p></div>
        <div className="skills-list">{skills.map((skill, index) => <div className="skill-row" key={skill.title}><span className="skill-number">{String(index + 1).padStart(2, "0")}</span><h3>{skill.title}</h3><p>{skill.items}</p></div>)}</div>
      </section>

      <section className="credentials-section">
        <div className="section-wrap credentials-inner">
          <div className="credential-block"><p className="eyebrow">05 / EDUCATION</p><h2>Kongu Engineering College</h2><p>B.E., Computer Science and Engineering</p><span>Erode · 2017 — 2021 · GPA 8.7 / 10</span></div>
          <div className="credential-block"><p className="eyebrow">06 / CERTIFICATIONS</p><ul><li><span>Microsoft Applied Skills</span><small>Accelerate AI-assisted development using GitHub Copilot · 2026</small></li><li><span>Meta Front-End Developer</span><small>Meta · 2026</small></li></ul></div>
          <div className="credential-block award-block"><p className="eyebrow">07 / RECOGNITION</p><h2><span>✳</span> Super Star Award</h2><p>Execution Mindset · UST</p><span>H1 2025 &amp; H2 2025</span><small>Recognized twice for consistent high-quality delivery and sustained, impactful contributions.</small></div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="section-wrap footer-inner">
          <div><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2>Let&apos;s make it<br /><span>feel right.</span></h2></div>
          <ContactActions email="srinithipg1999@gmail.com" />
          <div className="footer-bottom"><a className="wordmark footer-mark" href="#home"><span className="wordmark-icon">S</span><span>SRINITHI P G<small>FRONTEND ENGINEER</small></span></a><span>BANGALORE, INDIA · +91 73589 83804</span><span>© 2026 SRINITHI P G</span></div>
        </div>
      </footer>
    </main>
  );
}