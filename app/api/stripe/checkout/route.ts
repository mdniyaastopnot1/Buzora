import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { absoluteUrl } from "@/lib/utils";
import { getStripeClient, priceMap } from "@/lib/stripe";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email || !session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { plan } = await request.json();
  const priceId = priceMap[plan];
  if (!priceId) {
    return NextResponse.json({ error: "Plan is not billable." }, { status: 400 });
  }

  const checkout = await getStripeClient().checkout.sessions.create({
    mode: "subscription",
    customer_email: session.user.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: absoluteUrl("/settings?billing=success"),
    cancel_url: absoluteUrl("/settings?billing=cancelled"),
    metadata: {
      userId: session.user.id,
      plan,
    },
  });

  return NextResponse.json({ url: checkout.url });
}
