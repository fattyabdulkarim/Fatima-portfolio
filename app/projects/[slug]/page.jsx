
"use client";
import FraudDetectionDemo from "@/components/FraudDetectionDemo";
import { useParams } from "next/navigation";
import { useState } from "react";

const projectData = {
  
"nexora-care": {
  category: "HEALTHCARE ANALYTICS & MACHINE LEARNING",
  title: "Nexora Care", github: "https://github.com/fattyabdulkarim/Nexora-Care-Forecasting-Copy",
  subtitle:
    "Forecasting healthcare appointment demand to support smarter operational planning.",
  problem:
    "Healthcare providers need reliable insights into appointment demand and attendance patterns to plan resources effectively. Without understanding historical trends, clinics may struggle to anticipate demand and manage capacity.",
  solution:
    "I analysed 129,353 healthcare appointment records across four clinics. After cleaning and preparing the data, I explored appointment patterns and engineered time-based features, including day of the week, seasonality, lag values and rolling averages. I developed four clinic-specific Random Forest regression models and evaluated them using a chronological train-test split. I also built a FastAPI prediction service and deployed it using Docker on AWS EC2, with Nginx as a reverse proxy.",
  tools: [
    "Python",
    "Pandas",
    "Scikit-learn",
    "Random Forest",
    "FastAPI",
    "Docker",
    "AWS EC2",
    "Nginx"
  ],
  stats: [
    ["129,353", "Appointment records"],
    ["4", "Clinics analysed"],
    ["15.56–20.05%", "MAPE range"]
  ],
  finding:
    "The four clinic-specific models achieved RMSE values ranging from 8.60 to 14.55 and MAPE values between 15.56% and 20.05% on the chronological test period. The results demonstrated the potential of clinic-level forecasting to support appointment demand planning. Model performance varied across clinics.",
  demoTitle: "Appointment attendance explorer",
},


  
"dime-logistics": {
  category: "LOGISTICS ANALYTICS & PREDICTIVE MODELLING",
  title: "Dime Logistics", github: "https://github.com/fattyabdulkarim/dime-logistics-delivery-analysis",
  subtitle:
    "Investigating delivery delays and exploring predictive modelling for logistics operations.",
  problem:
    "Dime Logistics operates across 10 hubs in Canada. Delivery performance was a concern, with the proportion of shipments delivered by the promised date and time declining from approximately 86% in Q1 to 73% in Q3 2026. Understanding the factors associated with late deliveries could help operations teams investigate delays and improve planning.",
  solution:
    "I focused on predictive modelling and validation using the prepared shipment dataset. I developed a Logistic Regression baseline to explore late-delivery classification, using route and transit-related features. The modelling work examined class performance, precision-recall trade-offs and feature importance to understand how the model could support earlier identification of delivery risks.",
  tools: [
    "Python",
    "Pandas",
    "Scikit-learn",
    "Logistic Regression",
    "Matplotlib",
    "Predictive Modelling"
  ],
  stats: [
    ["9,029", "Shipment records"],
    ["8,610", "Eligible deliveries"],
    ["17.86%", "Late deliveries"]
  ],
  finding:
    "Among 8,610 eligible deliveries, 7,072 were on time (82.14%) and 1,538 were late (17.86%). The baseline model identified route and transit context, particularly Lane_ID and Promised_Transit_Days, as important predictive features. These are model associations rather than evidence of causation. The work remains a proof of concept pending confirmation of the operational prediction point and alert threshold.",
  demoTitle: "Delivery performance explorer",
},

  
"fraud-detection": {
  category: "FRAUD DETECTION & MACHINE LEARNING",
  title: "Fraud Detection", github: "https://github.com/fattyabdulkarim/fraud-detection",
  subtitle:
    "Using machine learning to identify suspicious transactions and reduce financial risk.",
  problem:
    "Fraudulent transactions are difficult to identify because they represent a small proportion of overall transaction activity. A useful detection system must identify suspicious behaviour while minimising false alerts and avoiding missed fraud cases.",
  solution:
    "I explored transaction data and developed a machine learning classification workflow. I compared Logistic Regression, Random Forest, XGBoost and LightGBM, applied SMOTE to the training data to address class imbalance, and evaluated model performance using precision, recall, F1-score and precision-recall analysis. I also used SHAP and feature importance to investigate the factors influencing model predictions. The project included a FastAPI prediction service with Swagger documentation and Joblib model persistence.",
  tools: [
    "Python",
    "Pandas",
    "Scikit-learn",
    "XGBoost",
    "LightGBM",
    "SMOTE",
    "SHAP",
    "FastAPI"
  ],
  stats: [
    ["87.66%", "Average precision"],
    ["96%", "Fraud precision"],
    ["82%", "Fraud recall"]
  ],
  finding:
    "The tuned Random Forest model achieved 96% precision and 82% recall for the fraud class, with an F1-score of approximately 88%. The evaluation highlights the trade-off between identifying fraudulent transactions and limiting false alerts. Feature-importance analysis also highlighted transaction velocity, IP risk score and account-related signals as influential model features.",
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
    
{slug === "fraud-detection" && (
  <section className="project-visual">
    <p className="project-eyebrow">MODEL EXPLAINABILITY</p>
    <h2>What influences fraud predictions?</h2>
    <p>
      Feature-importance analysis highlights the signals
      that contributed most to the model's predictions.
      Transaction velocity, IP risk score and account age
      were among the leading features.
    </p>
    <img
      src="/projects/fraud-feature-importance.png"
      alt="Fraud detection model feature importance chart"
      style={{
        width: "100%",
        height: "auto",
        borderRadius: "12px",
        marginTop: "24px"
      }}
    />
  </section>
)}
  
{slug === "dime-logistics" && (
  <section className="project-visual">
    <p className="project-eyebrow">MODEL EVALUATION</p>
    <h2>Evaluating delivery risk predictions</h2>
    <p>
      The confusion matrix provides a view of correct and
      incorrect classifications, while the ROC curve helps
      assess how well the model distinguishes late from
      on-time deliveries across different thresholds.
    </p>

    <div className="project-chart-grid">
      <div>
        <h3>Confusion Matrix</h3>
        <img
          src="/projects/dime-confusion-matrix.jpg"
          alt="Dime Logistics confusion matrix"
          style={{ width: "100%", height: "auto", borderRadius: "12px" }}
        />
      </div>

      <div>
        <h3>ROC Curve</h3>
        <img
          src="/projects/dime-roc-curve.jpg"
          alt="Dime Logistics ROC curve"
          style={{ width: "100%", height: "auto", borderRadius: "12px" }}
        />
      </div>
    </div>
  </section>
)}

      
      <section id="demo" className="interactive-demo">
        <p className="project-eyebrow">INTERACTIVE EXPERIENCE</p>
        <h2>{project.demoTitle}</h2>
        <p className="demo-note">
          {slug === "fraud-detection" ? "This is a live model demo using sample inputs. It calls the deployed fraud model, but it is not connected to a live transaction feed or the original project dataset." : "This is an illustrative demonstration using sample inputs."}
          {slug === "fraud-detection" ? "" : "It is not a live connection to the original project dataset."}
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
              <option value="rescheduled">Rescheduled</option>
            </select>

            <div className="demo-bars">
              {[
                  ["Completed", 84.3, "#d9b76a"],
                  ["No-show", 8.8, "#e47c5e"],
                  ["Cancelled", 4.9, "#8eaaa0"],
                  ["Rescheduled", 2.0, "#7c91c4"],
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
  <FraudDetectionDemo />
)}

      </section>

      <section className="project-bottom">
        <p>INTERESTED IN THE TECHNICAL DETAILS?</p>
        <h2>Explore the code.</h2>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="project-demo-button"
        >
          View code on GitHub ↗
        </a>
      </section>
    </main>
  );
}
