export async function POST(request) {
  const fraudApiUrl = process.env.FRAUD_API_URL?.trim();

  if (!fraudApiUrl) {
    return Response.json(
      {
        error: "Fraud Detection model is not configured.",
      },
      { status: 503 }
    );
  }

  try {
    const transaction = await request.json();
    const baseUrl = fraudApiUrl.replace(/\/+$/, "");
    const predictUrl = baseUrl.endsWith("/predict") ? baseUrl : `${baseUrl}/predict`;

    const response = await fetch(predictUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transaction),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const text = await response.text();
    let result;
    try {
      result = text ? JSON.parse(text) : {};
    } catch {
      result = {
        error: "Fraud Detection model returned an invalid response.",
      };
      return Response.json(result, { status: 502 });
    }

    return Response.json(result, {
      status: response.status,
    });
  } catch (error) {
    console.error("Fraud prediction API error:", error);

    return Response.json(
      {
        error: "Unable to connect to the Fraud Detection model.",
      },
      { status: 503 }
    );
  }
}
