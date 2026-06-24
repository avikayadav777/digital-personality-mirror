const express = require("express");
const router = express.Router();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const User = require("../models/User");

router.post(
  "/",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    let event;

    try {
      const sig = req.headers["stripe-signature"];

      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // 💰 PAYMENT SUCCESS
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      const userId = session.metadata.userId;
      const plan = session.metadata.plan;

      await User.findByIdAndUpdate(userId, {
        plan,
        subscriptionStatus: "active",
        stripeCustomerId: session.customer,
      });
    }

    // ❌ SUBSCRIPTION CANCELLED
    if (event.type === "customer.subscription.deleted") {
      const subscription = event.data.object;

      await User.findOneAndUpdate(
        { stripeCustomerId: subscription.customer },
        {
          plan: "free",
          subscriptionStatus: "canceled",
        }
      );
    }

    res.json({ received: true });
  }
);

module.exports = router;