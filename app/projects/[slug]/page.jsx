
"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

const projectData = {
  "nexora-care": {
    category: "HEALTHCARE ANALYTICS",
    title: "Nexora Care",
    subtitle: "Understanding healthcare appointment patterns through data.",
    problem:
      "Healthcare providers need to understand appointment attendance, cancellations and patient behaviour to improve operational planning.",
    solution:
      "I explored appointment records, cleaned and prepared the data, investigated attendance patterns and developed a forecasting approach.",
    tools: ["Python", "Pandas", "Matplotlib", "Forecasting"],
    stats: [
      ["129,353", "Appointments inspected"],
      ["84.3%", "Completed appointments"],
      ["8.8%", "No-show appointments"],
    ],
    finding:
      "The analysis identified appointment status patterns and provided a foundation for investigating attendance and operational forecasting.",
    demoTitle: "Appointment attendance explorer",
  },

  "dime-logistics": {
    category: "LOGISTICS ANALYTICS",
    title: "Dime Logistics",
    subtitle: "Investigating delivery performance and transit delays.",
    problem:
      "A courier business needs to understand delivery delays, carrier performance and the factors affecting on-time delivery.",
    solution:
      "I explored shipment records and scan events, investigated delivery performance and examined differences across carriers.",
    tools: ["Python", "SQL", "Pandas", "Data Visualisation"],
    stats: [
      ["9,029", "Shipments"],
      ["8,610", "Eligible deliveries"],
      ["82.14%", "On-time deliveries"],
    ],
    finding:
      "The analysis established an overall on-time delivery rate of 82.14% among eligible deliveries and provided a basis for investigating late shipments.",
    demoTitle: "Delivery performance explorer",
  },

  "fraud-detection": {
    category: "MACHINE LEARNING",
    title: "Fraud Detection",
    subtitle: "Exploring patterns that can help identify suspicious transactions.",
    problem:
      "Fraud detection requires models that can distinguish suspicious activity from legitimate transactions while managing false alerts.",
    solution:
      "I explored transaction data and machine learning classification techniques to investigate how predictive models can support fraud detection.",
    tools: ["Python", "Pandas", "Machine Learning", "Scikit-learn"],
    stats: [
      ["Classification", "ML approach"],
      ["Python", "Main language"],
      ["Model evaluation", "Performance focus"],
    ],
    finding:
      "The project explores how classification methods can support the identification of potentially fraudulent activity. Model performance should be assessed using the actual evaluation results.",
    demoTitle: "Fraud risk demonstration",
  },
};

export default function ProjectPage() {
  const params = useParams();
  const slug = params.slug;
  const project = projectData[slug];

  const [selection, setSelection] = useState("all");
  const [amount, setAmount] = useState(500);
  const [demoResult, setDemoResult] = useState(false);

  if (!project) {
    return (
      <main className="project-page">
        <h1>Project not found</h1>
        <a href="/#projects">Return to portfolio</a>
      </main>
    );
  }

  return (
    <main className="project-page">
      <nav className="project-nav">
        <a href="/">FG.</a>
        <a href="/#projects">← Back to projects</a>
      </nav>

      <section className="project-hero">
        <p className="project-eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="project-subtitle">{project.subtitle}</p>

        <div className="project-tools">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </section>

      <section className="project-stats">
        {project.stats.map(([value, label]) => (
          <article key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </section>

      <section className="project-content">
        <article>
          <p className="project-eyebrow">THE PROBLEM</p>
          <h2>Why this project matters</h2>
          <p>{project.problem}</p>
        </article>

        <article>
          <p className="project-eyebrow">WHAT I BUILT</p>
          <h2>The approach</h2>
          <p>{project.solution}</p>
        </article>

        <article>
          <p className="project-eyebrow">KEY FINDING</p>
          <h2>What the analysis revealed</h2>
          <p>{project.finding}</p>
        </article>
      </section>

      <section className="interactive-demo">
        <p className="project-eyebrow">INTERACTIVE EXPERIENCE</p>
        <h2>{project.demoTitle}</h2>
        <p className="demo-note">
          This is an illustrative demonstration using sample inputs.
          It is not a live connection to the original project dataset.
        </p>

        {slug === "nexora-care" && (
          <div className="demo-panel">
            <label htmlFor="appointment-filter">
              Explore appointment status
            </label>

            <select
              id="appointment-filter"
              value={selection}
              onChange={(event) => setSelection(event.target.value)}
            >
              <option value="all">All appointments</option>
              <option value="completed">Completed</option>
              <option value="no-show">No-show</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <div className="demo-bars">
              {[
                ["Completed", 84.3, "#d9b76a"],
                ["No-show", 8.8, "#e47c5e"],
                ["Cancelled", 4.9, "#8eaaa0"],
              ]
                .filter(([name]) =>
                  selection === "all" ||
                  name.toLowerCase().replace(" ", "-") === selection
                )
                .map(([name, value]) => (
                  <div className="demo-bar-row" key={name}>
                    <span>{name}</span>
                    <div className="demo-bar-track">
                      <div
                        className="demo-bar-fill"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <strong>{value}%</strong>
                  </div>
                ))}
            </div>
          </div>
        )}

        {slug === "dime-logistics" && (
          <div className="demo-panel">
            <label htmlFor="delivery-filter">
              Select delivery category
            </label>

            <select
              id="delivery-filter"
              value={selection}
              onChange={(event) => setSelection(event.target.value)}
            >
              <option value="all">All eligible deliveries</option>
              <option value="on-time">On-time deliveries</option>
              <option value="late">Late deliveries</option>
            </select>

            <div className="demo-bars">
              {[
                ["On-time", 82.14, "#d9b76a"],
                ["Late", 17.86, "#e47c5e"],
              ]
                .filter(([name]) =>
                  selection === "all" ||
                  name.toLowerCase().replace(" ", "-") === selection
                )
                .map(([name, value]) => (
                  <div className="demo-bar-row" key={name}>
                    <span>{name}</span>
                    <div className="demo-bar-track">
                      <div
                        className="demo-bar-fill"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <strong>{value}%</strong>
                  </div>
                ))}
            </div>
          </div>
        )}

        {slug === "fraud-detection" && (
          <div className="demo-panel">
            <label htmlFor="transaction-amount">
              Example transaction amount: £{amount}
            </label>

            <input
              id="transaction-amount"
              type="range"
              min="50"
              max="5000"
              step="50"
              value={amount}
              onChange={(event) => {
                setAmount(Number(event.target.value));
                setDemoResult(false);
              }}
            />

            <button
              className="demo-button"
              onClick={() => setDemoResult(true)}
            >
              Run demonstration
            </button>

            {demoResult && (
              <p className="demo-result">
                Example transaction: £{amount.toLocaleString()}.
                This is a sample input only. No trained fraud model is
                connected to this demonstration.
              </p>
            )}
          </div>
        )}
      </section>

      <section className="project-bottom">
        <p>INTERESTED IN THE TECHNICAL DETAILS?</p>
        <h2>Explore the code.</h2>
        <a
          href="https://github.com/fattyabdulkarim"
          target="_blank"
          rel="noreferrer"
          className="project-demo-button"
        >
          Visit my GitHub ↗
        </a>
      </section>
    </main>
  );
}
