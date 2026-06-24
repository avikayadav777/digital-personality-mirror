const { createCheckoutSession } = require("../services/stripeService");

async function checkout(req, res) {
  try {
    const userId = req.user.id;
    const email = req.user.email;
    const { plan } = req.body;

    if (!["pro", "elite"].includes(plan)) {
      return res.status(400).json({ message: "Invalid plan" });
    }

    const session = await createCheckoutSession(userId, email, plan);

    return res.json({ url: session.url });
  } catch (err) {
    return res.status(500).json({
      message: "Checkout failed",
      error: err.message,
    });
  }
}

module.exports = { checkout };