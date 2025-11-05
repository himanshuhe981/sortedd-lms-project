import { NextResponse } from "next/server"
import Stripe from "stripe"
import { db } from "@/configs/db"
import { USER_TABLE } from "@/configs/schema"
import { eq } from "drizzle-orm"

export async function POST(req) {
  try {
    const { sessionId } = await req.json()

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (!session || !session.customer_details.email) {
      return NextResponse.json({ error: "Invalid session" }, { status: 400 })
    }

    // Mark user as member (if webhook hasn't done it yet)
    await db.update(USER_TABLE)
      .set({ isMember: true, customerId: session.customer })
      .where(eq(USER_TABLE.email, session.customer_details.email))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.log("Verify Error:", error.message)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
