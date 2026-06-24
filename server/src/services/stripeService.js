const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

async function createCheckoutSession(userId, email, plan) {
  const priceMap = {
    pro: "price_pro_id",
    elite: "price_elite_id",
  };

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "subscription",
    customer_email: email,
    line_items: [
      {
        price: priceMap[plan],
        quantity: 1,
      },
    ],
    metadata: {
      userId,
      plan,
    },
    success_url: "http://localhost:5173/billing/success",
    cancel_url: "http://localhost:5173/billing/cancel",
  });

  return session;
}

module.exports = {
  createCheckoutSession,
};