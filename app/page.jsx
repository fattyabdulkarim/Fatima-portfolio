
const projects = [
  {
    number: "01",
    category: "Healthcare · Forecasting",
    name: "Nexora Care",
    description:
      "Healthcare appointment analysis, patient attendance patterns and forecasting to support better operational decisions.",
    tools: "Python · Pandas · Forecasting · Visualisation",
    tag: "Healthcare Analytics",
  },
  {
    number: "02",
    category: "Logistics · Business Intelligence",
    name: "Dime Logistics",
    description:
      "Investigating delivery delays, carrier performance and transit patterns to identify opportunities to improve on-time delivery.",
    tools: "Python · SQL · Data Analysis · KPI Reporting",
    tag: "Logistics Analytics",
  },
  {
    number: "03",
    category: "Machine Learning · Classification",
    name: "Fraud Detection",
    description:
      "Exploring transaction patterns and applying machine learning techniques to identify potentially fraudulent activity.",
    tools: "Python · Machine Learning · Data Analysis",
    tag: "Predictive Modelling",
  },
];

const technologies = [
  ["Python", "Data analysis & automation", "Py"],
  ["SQL", "Database querying", "SQL"],
  ["Power BI", "Business intelligence", "BI"],
  ["Tableau", "Data visualisation", "Tb"],
  ["Excel", "Data organisation", "X"],
  ["AWS", "Cloud technology", "AWS"],
  ["GitHub", "Version control", "GH"],
  ["Docker", "Containerisation", "D"],
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="logo" href="#home">FG<span>.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
        </nav>

        <a className="contact-button" href="#contact">
          Let's talk ↗
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">HELLO THERE! I'M FATIMA</p>

          <h1>
            Turning data
            <br />
            into <em>meaningful</em>
            <br />
            decisions.
          </h1>

          <p className="hero-role">
            Data Analyst <span>&</span> Data Scientist
          </p>

          <p className="hero-description">
            I transform complex information into meaningful insights,
            practical solutions and intelligent decisions through data
            analysis, machine learning and forecasting.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#projects">
              Explore my work ↗
            </a>
            <a className="secondary-button" href="#about">
              More about me
            </a>
          </div>

          <div className="hero-location">
            <span className="location-dot"></span>
            Based in the United Kingdom · Open to opportunities
          </div>
        </div>

        <div className="hero-art">
          <div className="art-topline">
            <span>DATA PROFESSIONAL</span>
            <span>2026</span>
          </div>

          <div className="art-monogram">FG</div>

          <div className="art-message">
            <span>Curiosity meets data.</span>
            Building insights that matter.
          </div>

          <div className="art-bottomline">
            DATA ANALYSIS · MACHINE LEARNING · FORECASTING
          </div>
        </div>
      </section>

      <section className="skills-ribbon">
        <div>
          DATA ANALYSIS <span>✳</span> MACHINE LEARNING <span>✳</span>
          FORECASTING <span>✳</span> DATA VISUALISATION <span>✳</span>
          BUSINESS INTELLIGENCE
        </div>
      </section>

      <section className="section services-section" id="services">
        <p className="section-label">01 — WHAT I DO</p>
        <div className="section-heading">
          <h2>
            Turning questions
            <br />
            into <em>solutions.</em>
          </h2>
          <p>
            Combining analytical thinking, technical skills and business
            understanding to make data useful.
          </p>
        </div>

        <div className="service-grid">
          <article className="service-card">
            <span className="service-number">01 / ANALYTICS</span>
            <div className="service-icon">↗</div>
            <h3>Data Analysis & Visualisation</h3>
            <p>
              Exploring datasets, identifying patterns and presenting
              findings through clear dashboards and meaningful reports.
            </p>
          </article>

          <article className="service-card featured-service">
            <span className="service-number">02 / INTELLIGENCE</span>
            <div className="service-icon">⌘</div>
            <h3>Machine Learning</h3>
            <p>
              Applying machine learning methods to explore patterns,
              support predictions and solve data-driven problems.
            </p>
          </article>

          <article className="service-card">
            <span className="service-number">03 / FORECASTING</span>
            <div className="service-icon">⌁</div>
            <h3>Forecasting & Insights</h3>
            <p>
              Analysing historical trends to understand what may happen
              next and support informed business planning.
            </p>
          </article>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-visual">
          <span className="about-monogram">FG.</span>
          <span className="about-visual-caption">
            DATA WITH PURPOSE
          </span>
        </div>

        <div className="about-copy">
          <p className="section-label">02 — A LITTLE ABOUT ME</p>
          <h2>
            Analytical mind.
            <br />
            <em>Curious spirit.</em>
          </h2>
          <p>
            I'm Fatima Ajike Gidado, a data professional with a background
            in Computer Science and a passion for transforming data into
            meaningful business insights.
          </p>
          <p>
            My interests span data analysis, machine learning, forecasting
            and visual storytelling. I enjoy exploring problems, working
            with data and communicating findings in ways that support
            better decisions.
          </p>

          <div className="education">
            <span>EDUCATION</span>
            <strong>BSc Computer Science</strong>
            <p>Kwara State University, Malete, Nigeria</p>
          </div>

          <a className="light-button" href="#contact">
            Let's connect ↗
          </a>
        </div>
      </section>

     
<section className="showcase-section" id="projects">
  <div className="showcase-inner">
    <p className="showcase-label">SELECTED WORK</p>
    <h2>Projects</h2>
    <p className="showcase-intro">
      Practical data science and analytics projects.
      Explore the problem, approach, findings and interactive demonstrations.
    </p>

    <div className="showcase-filters">
      <span className="filter-active">All</span>
      <span>Data Science</span>
      <span>Analytics</span>
      <span>Machine Learning</span>
    </div>

    <div className="showcase-grid">

      <article className="showcase-card">
        <div className="showcase-preview">
          <span className="featured-badge">FEATURED</span>
          <img
  className="project-chart-image"
  src="/projects/nexora-appointment-status.jpg"
  alt="Nexora Care appointment status analysis chart"
/>
        </div>

        <div className="showcase-body">
          <p className="showcase-category">HEALTHCARE ANALYTICS</p>
          <h3>Nexora Care</h3>
          <p className="showcase-description">
            Exploring healthcare appointment patterns, patient attendance
            and forecasting opportunities through data.
          </p>

          <div className="showcase-metrics">
            <div><strong>129,353</strong><span>Appointments</span></div>
            <div><strong>84.3%</strong><span>Completed</span></div>
            <div><strong>8.8%</strong><span>No-shows</span></div>
          </div>

          <div className="showcase-tags">
            <span>Python</span><span>Pandas</span>
            <span>Forecasting</span><span>Matplotlib</span>
          </div>

          <div className="showcase-actions">
            <a href="/projects/nexora-care">View case study ↗</a>
            <a className="live-demo" href="/projects/nexora-care#demo">
              ● Live demo
            </a>
          </div>
        </div>
      </article>

      <article className="showcase-card">
        <div className="showcase-preview">
          <span className="featured-badge">FEATURED</span>
   
<div className="chart-preview">
  <img
    className="project-chart-image"
    src="/projects/dime-confusion-matrix.jpg"
    alt="Dime Logistics delivery classification confusion matrix"
  />
</div>

        </div>

        <div className="showcase-body">
          <p className="showcase-category">LOGISTICS ANALYTICS</p>
          <h3>Dime Logistics</h3>
          <p className="showcase-description">
            Investigating shipment delays, carrier performance and
            on-time delivery across logistics operations.
          </p>

          <div className="showcase-metrics">
            <div><strong>9,029</strong><span>Shipments</span></div>
            <div><strong>82.14%</strong><span>On-time</span></div>
            <div><strong>17.86%</strong><span>Late</span></div>
          </div>

          <div className="showcase-tags">
            <span>Python</span><span>SQL</span>
            <span>Pandas</span><span>Data Visualisation</span>
          </div>

          <div className="showcase-actions">
            <a href="/projects/dime-logistics">View case study ↗</a>
            <a className="live-demo" href="/projects/dime-logistics#demo">
              ● Live demo
            </a>
          </div>
        </div>
      </article>

      <article className="showcase-card">
        <div className="showcase-preview">
          <span className="featured-badge">FEATURED</span>
   <div className="chart-preview">
  <img
    className="project-chart-image"
    src="/projects/fraud-feature-importance.png"
    alt="Fraud Detection feature importance chart"
  />
</div>
        </div>

        <div className="showcase-body">
          <p className="showcase-category">MACHINE LEARNING</p>
          <h3>Fraud Detection</h3>
          <p className="showcase-description">
            Exploring transaction patterns and classification techniques
            to investigate potentially fraudulent activity.
          </p>

          <div className="showcase-metrics">
            <div><strong>ML</strong><span>Classification</span></div>
            <div><strong>Python</strong><span>Technology</span></div>
            <div><strong>Model</strong><span>Evaluation</span></div>
          </div>

          <div className="showcase-tags">
            <span>Python</span><span>Scikit-learn</span>
            <span>Pandas</span><span>Machine Learning</span>
          </div>

          <div className="showcase-actions">
            <a href="/projects/fraud-detection">View case study ↗</a>
            <a className="live-demo" href="/projects/fraud-detection#demo">
              ● Live demo
            </a>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>

      <section className="technology-section" id="skills">
        <div className="section technology-inner">
          <p className="section-label">04 — TOOLS & TECHNOLOGIES</p>
          <h2>
            My technical <em>toolkit.</em>
          </h2>
          <p className="technology-intro">
            Tools I use and explore to turn raw data into useful outcomes.
          </p>

          <div className="technology-grid">
            {technologies.map(([name, detail, symbol]) => (
              <article className="technology-card" key={name}>
                <span className="technology-symbol">{symbol}</span>
                <h3>{name}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-label">05 — GET IN TOUCH</p>
        <h2>
          Have a project
          <br />
          in <em>mind?</em>
        </h2>
        <p>
          I'm open to professional opportunities, collaborations and
          conversations about data.
        </p>

        <a
          className="primary-button"
          href="mailto:abdulkarimopeyemi@gmail.com"
        >
          Send me an email ↗
        </a>

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/fatima-gidado/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/fattyabdulkarim"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a href="mailto:abdulkarimopeyemi@gmail.com">
            Email ↗
          </a>
        </div>
      </section>

      <footer className="footer">
        <a className="logo" href="#home">FG<span>.</span></a>
        <p>© 2026 Fatima Ajike Gidado. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
