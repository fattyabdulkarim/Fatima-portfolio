const projectTitles = {
  "nexora-care": "Nexora Care: Forecasting Weekly Patient Visits",
  "dime-logistics": "Dime Logistics: Delivery Delay Prediction",
  "fraud-detection": "Fraud Detection: Predicting Fraudulent Transactions",
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const projectTitle = projectTitles[slug];

  return {
    title: projectTitle
      ? `${projectTitle} | Fatima Ajike Gidado`
      : "Project | Fatima Ajike Gidado",
  };
}

export default function ProjectLayout({ children }) {
  return children;
}
