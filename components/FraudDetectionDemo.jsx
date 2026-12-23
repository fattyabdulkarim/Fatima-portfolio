
"use client";

import { useState } from "react";

const initialForm = {
  home_country: "GB",
  source_currency: "GBP",
  dest_currency: "USD",
  channel: "online",
  amount_src: 500,
  amount_usd: 500,
  fee: 5,
  exchange_rate_src_to_dest: 1,
  new_device: false,
  ip_country: "GB",
  location_mismatch: false,
  ip_risk_score: 0.2,
  kyc_tier: "standard",
  account_age_days: 365,
  device_trust_score: 0.8,
  chargeback_history_count: 0,
  risk_score_internal: 0.2,
  txn_velocity_1h: 1,
  txn_velocity_24h: 3,
  corridor_risk: 0.2,
  fee_percentage: 1,
  usd_rate: 1,
  transaction_hour: 12,
  transaction_day: 2,
  is_weekend: 0,
};

export default function FraudDetectionDemo() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
            ? Number(value)
            : value,
    }));

    setResult(null);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await fetch("/api/fraud-predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.error || "Prediction request failed."
        );
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message || "Unable to connect to the fraud detection API."
      );
    } finally {
      setLoading(false);
    }
  }

  const fields = [
    ["home_country", "Home country", "text"],
    ["source_currency", "Source currency", "text"],
    ["dest_currency", "Destination currency", "text"],
    ["channel", "Transaction channel", "text"],
    ["amount_src", "Source amount", "number"],
    ["amount_usd", "USD amount", "number"],
    ["fee", "Transaction fee", "number"],
    ["exchange_rate_src_to_dest", "Exchange rate", "number"],
    ["ip_country", "IP country", "text"],
    ["ip_risk_score", "IP risk score", "number"],
    ["kyc_tier", "KYC tier", "text"],
    ["account_age_days", "Account age (days)", "number"],
    ["device_trust_score", "Device trust score", "number"],
    ["chargeback_history_count", "Chargeback history", "number"],
    ["risk_score_internal", "Internal risk score", "number"],
    ["txn_velocity_1h", "Transactions in 1 hour", "number"],
    ["txn_velocity_24h", "Transactions in 24 hours", "number"],
    ["corridor_risk", "Corridor risk", "number"],
    ["fee_percentage", "Fee percentage", "number"],
    ["usd_rate", "USD rate", "number"],
    ["transaction_hour", "Transaction hour (0–23)", "number"],
    ["transaction_day", "Transaction day", "number"],
    ["is_weekend", "Weekend (0 or 1)", "number"],
  ];

  return (
    <section className="fraud-live-demo">
      <p className="project-eyebrow">INTERACTIVE MODEL DEMONSTRATION</p>

      <h2>Test a transaction</h2>

      <p>
        Enter transaction details to receive a prediction from the
        Fraud Detection model.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="fraud-form-grid">
          {fields.map(([name, label, type]) => (
            <label key={name}>
              {label}
              <input
                name={name}
                type={type}
                value={form[name]}
                onChange={updateField}
                step={type === "number" ? "any" : undefined}
                required
              />
            </label>
          ))}

          <label className="fraud-checkbox">
            <input
              name="new_device"
              type="checkbox"
              checked={form.new_device}
              onChange={updateField}
            />
            New device
          </label>

          <label className="fraud-checkbox">
            <input
              name="location_mismatch"
              type="checkbox"
              checked={form.location_mismatch}
              onChange={updateField}
            />
            Location mismatch
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Analysing transaction..." : "Analyse transaction"}
        </button>
      </form>

      {error && <p className="fraud-result">{error}</p>}

      {result && (
        <div className="fraud-result">
          <h3>
            {Number(result.is_fraud) === 1
              ? "Potential fraud detected"
              : "No fraud detected"}
          </h3>

          <p>
            Estimated fraud probability:{" "}
            {(Number(result.fraud_probability) * 100).toFixed(2)}%</p><p>How to read this: the live model returns a probability, and the label above applies its decision threshold to that probability. So a score that looks high can still be labelled 'No fraud detected' if it falls below the threshold, which is set to balance catching fraud against false alarms.
          </p>
        </div>
      )}
    </section>
  );
}
