import "./globals.css";

export const metadata = {
  title: "Fatima Ajike Gidado | Data Scientist & Data Analyst",
  description:
    "Portfolio of Fatima Ajike Gidado, showcasing data analysis, machine learning, forecasting and data visualisation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
