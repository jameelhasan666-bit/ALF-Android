const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  },
  body: JSON.stringify(body)
});

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") return json(200, { ok: true });
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });

  const keyId = process.env.RAZORPAY_TEST_KEY_ID;
  const keySecret = process.env.RAZORPAY_TEST_SECRET;

  if (!keyId || !keySecret) {
    return json(500, { error: "Razorpay TEST keys are not configured on Netlify." });
  }

  try {
    const input = JSON.parse(event.body || "{}");
    const amount = Number(input.amount);

    if (!Number.isInteger(amount) || amount < 100 || amount > 50000000) {
      return json(400, { error: "Invalid amount. Minimum is ₹1." });
    }

    const receipt = String(input.receipt || `alf-${Date.now()}`)
      .replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Authorization": `Basic ${auth}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ amount, currency: "INR", receipt })
    });

    const data = await response.json();

    if (!response.ok) {
      return json(response.status, {
        error: data.error?.description || "Razorpay order creation failed."
      });
    }

    return json(200, {
      id: data.id,
      amount: data.amount,
      currency: data.currency
    });
  } catch (error) {
    return json(500, { error: "Unable to create Razorpay order." });
  }
};
