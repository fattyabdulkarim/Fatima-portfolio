
"use client";

import { useState } from "react";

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
    const [activeFilter, setActiveFilter] = useState("all");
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
  Data Scientist{" "}<span>&</span>{" "}Data Analyst
</p>

<p className="hero-description">
  I use Python, SQL and machine learning to transform complex
  datasets into actionable insights. My work focuses on
  predictive modelling, forecasting and data analytics,
  helping turn data into practical solutions and better decisions.
</p>

<div className="hero-actions">
  <a className="primary-button" href="#projects">
    Explore my work ↗
  </a>

  <a className="secondary-button" href="#about">
    More about me
  </a>

  <a
    className="secondary-button"
    href="/Fatima-Gidado-CV.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    View CV ↗
  </a>

  <a
    className="secondary-button"
    href="/Fatima-Gidado-CV.pdf"
    download="Fatima-Gidado-CV.pdf"
  >
    Download CV ↓
  </a>
</div>

          <div className="hero-location">
            <span className="location-dot"></span>
            Based in Telford, United Kingdom · Open to opportunities
          </div>
        </div>

        <div className="hero-art">
          <div className="art-topline">
            <span>DATA PROFESSIONAL</span>
            <span>2026</span>
          </div>

          <div className="art-monogram">FG</div>

          <div className="art-message">
            <span>Curiosity meets data.</span>{" "}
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
      Using data science, analytical methods and technology
      to solve problems, uncover insights and support better decisions.
    </p>
  </div>

  <div className="service-grid">
    <article className="service-card">
      <span className="service-number">01 / ANALYTICS</span>
      <div className="service-icon">↗</div>
      <h3>Data Analysis & Visualisation</h3>
      <p>
        Cleaning, exploring and analysing complex datasets using
        Python and SQL. Building insightful visualisations and
        dashboards with Power BI and Tableau to communicate
        findings clearly.
      </p>
    </article>

    <article className="service-card featured-service">
      <span className="service-number">02 / INTELLIGENCE</span>
      <div className="service-icon">⌘</div>
      <h3>Machine Learning & Predictive Modelling</h3>
      <p>
        Developing and evaluating machine learning models for
        classification, prediction and anomaly detection.
        Applying techniques such as Random Forest, Logistic
        Regression and XGBoost to data-driven problems.
      </p>
    </article>

    <article className="service-card">
      <span className="service-number">03 / FORECASTING</span>
      <div className="service-icon">⌁</div>
      <h3>Forecasting & Business Insights</h3>
      <p>
        Analysing historical data, identifying trends and
        developing forecasting models to anticipate demand,
        understand performance and support business planning.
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
              I'm Fatima Ajike Gidado, a Data Scientist and Data Analyst
              based in Telford, United Kingdom, with a BSc in Computer
              Science. I combine analytical thinking, technical skills
              and business understanding to turn complex data into
              meaningful insights.
           </p>

              <p>
                  My work focuses on Python, SQL, data analysis, machine
                  learning and predictive modelling. I have worked on
                  projects involving healthcare forecasting, fraud detection
                  and logistics analysis, using data to uncover patterns,
                  evaluate models and support informed decision-making.
                  I'm passionate about continuous learning and building
                  practical, data-driven solutions.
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
  <button
    type="button"
    className={activeFilter === "all" ? "filter-active" : ""}
    onClick={() => setActiveFilter("all")}
  >
    All
  </button>

  <button
    type="button"
    className={activeFilter === "data-science" ? "filter-active" : ""}
    onClick={() => setActiveFilter("data-science")}
  >
    Data Science
  </button>

  <button
    type="button"
    className={activeFilter === "analytics" ? "filter-active" : ""}
    onClick={() => setActiveFilter("analytics")}
  >
    Analytics
  </button>

  <button
    type="button"
    className={activeFilter === "machine-learning" ? "filter-active" : ""}
    onClick={() => setActiveFilter("machine-learning")}
  >
    Machine Learning
  </button>
</div>

    <div className="showcase-grid">

      <article
  className="showcase-card"
  hidden={activeFilter !== "all" && activeFilter !== "analytics"}
>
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
              ● Interactive demo
            </a>
          </div>
        </div>
      </article>

      <article
  className="showcase-card"
  hidden={activeFilter !== "all" && activeFilter !== "analytics"}
>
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
            <div><strong>9,029</strong><span>Shipments (8,610 eligible)</span></div>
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
              ● Interactive demo
            </a>
          </div>
        </div>
      </article>

      <article
  className="showcase-card"
  hidden={
    activeFilter !== "all" &&
    activeFilter !== "data-science" &&
    activeFilter !== "machine-learning"
  }
>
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
            <div><strong>87.66%</strong><span>Average precision</span></div>
            <div><strong>96%</strong><span>Precision</span></div>
            <div><strong>82%</strong><span>Recall</span></div>
          </div>

          <div className="showcase-tags">
            <span>Python</span><span>Scikit-learn</span>
            <span>Pandas</span><span>Machine Learning</span>
          </div>

          <div className="showcase-actions">
            <a href="/projects/fraud-detection">View case study ↗</a>
            <a className="live-demo" href="/projects/fraud-detection#demo">
              ● Interactive demo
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
