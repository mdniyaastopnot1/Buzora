import Stripe from "stripe";

export function getStripeClient() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-08-27.basil",
  });
}

export const priceMap: Record<string, string | undefined> = {
  FREE: undefined,
  FOUNDER_PRO: process.env.STRIPE_PRICE_FOUNDER_PRO,
  STARTUP_PREMIUM: process.env.STRIPE_PRICE_STARTUP_PREMIUM,
  INVESTOR_PLAN: process.env.STRIPE_PRICE_INVESTOR_PLAN,
  MENTOR_PLAN: process.env.STRIPE_PRICE_MENTOR_PLAN,
  ENTERPRISE: process.env.STRIPE_PRICE_ENTERPRISE,
};
