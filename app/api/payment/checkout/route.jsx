// import { NextResponse } from "next/server";
// import Stripe from "stripe";

// export async function POST(req){
//     const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);
//     const {priceId}=await req.json()

//     const session = await stripe.checkout.sessions.create({
//         mode: 'subscription',
//         line_items: [
//           {
//             price:'price_1SPiuc9NB5TsXqlNuH4KBHox',
//             quantity: 1,
//           },
//         ],
       
//         success_url: process.env.NEXT_PUBLIC_HOST_URL+'payment-success?session_id={CHECKOUT_SESSION_ID}',
//         cancel_url: process.env.NEXT_PUBLIC_HOST_URL,
//         subscription_data: {
         
//         },
//     });

//     return NextResponse.json({session})
// }

//-----------------------------------------------

import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2024-06-20", // always specify version for stability
    });

    const { priceId } = await req.json();

    if (!priceId) {
      return NextResponse.json(
        { error: "Missing priceId" },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_HOST_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_HOST_URL}/dashboard/upgrade`,
      subscription_data: {
        metadata: {
          note: "User upgraded via dashboard",
        },
        // Optional: you can add trial days, etc.
        // trial_period_days: 7,
      },
    });

    return NextResponse.json({ session });
  } catch (err) {
    console.error("Stripe error:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}


//-----------------------------------------------

