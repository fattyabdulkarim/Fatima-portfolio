
export async function POST(request) {
  try {
    const transaction = await request.json();

    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transaction),
      cache: "no-store",
    });

    const result = await response.json();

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
