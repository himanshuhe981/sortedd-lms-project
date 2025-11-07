// import { USER_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import Stripe from "stripe";
// import { db } from "@/configs/db";
// import { eq } from "drizzle-orm";

// export async function POST(req){

//     const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
//       apiVersion: "2024-06-20", 
//     });

//     let data;
//   let eventType;
//   // Check if webhook signing is configured.
//   const webhookSecret = process.env.STRIPE_WEB_HOOK_KEY;
//   if (webhookSecret) {
//     // Retrieve the event by verifying the signature using the raw body and secret.
//     let event;
//     let signature = req.headers["stripe-signature"];

//     try {
//       event = stripe.webhooks.constructEvent(
//         req.body,
//         signature,
//         webhookSecret
//       );
//     } catch (err) {
//       console.log(`⚠️  Webhook signature verification failed.`);
//       return res.sendStatus(400);
//     }
//     // Extract the object from the event.
//     data = event.data;
//     eventType = event.type;
//   } else {
//     // Webhook signing is recommended, but if the secret is not configured in `config.js`,
//     // retrieve the event data directly from the request body.
//     data = req.body.data;
//     eventType = req.body.type;
//   }

//   switch (eventType) {
//     case 'checkout.session.completed':
//         const result=await db.update(USER_TABLE).set({
//             isMember:true
//         }).where(eq(USER_TABLE.email,data.customer_details.email))
        
//       // Payment is successful and the subscription is created.
//       // You should provision the subscription and save the customer ID to your database.
//       break;
//     case 'invoice.paid':
//       // Continue to provision the subscription as payments continue to be made.
//       // Store the status in your database and check when a user accesses your service.
//       // This approach helps you avoid hitting rate limits.
//       break;
//     case 'invoice.payment_failed':
//       // The payment failed or the customer doesn't have a valid payment method.
//       // The subscription becomes past_due. Notify your customer and send them to the
//       // customer portal to update their payment information.
//       break;
//     default:
//       // Unhandled event type
//   }

//   return NextResponse.json({result:'success'})

// }

//------------------------working version till deploypent--------

// import { NextResponse } from "next/server";
// import Stripe from "stripe";
// import { db } from "@/configs/db";
// import { USER_TABLE, PAYMENT_RECORD_TABLE } from "@/configs/schema";
// import { eq } from "drizzle-orm";

// export async function POST(req) {
//   const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
//     apiVersion: "2024-06-20",
//   });

//   const body = await req.text(); // raw body needed
//   const signature = req.headers.get("stripe-signature");

//   let event;

//   try {
//     event = stripe.webhooks.constructEvent(
//       body,
//       signature,
//       process.env.STRIPE_WEB_HOOK_KEY
//     );
//   } catch (err) {
//     console.log("⚠️ Webhook Signature Failed:", err.message);
//     return new Response("Webhook signature error", { status: 400 });
//   }

//   if (event.type === "checkout.session.completed") {
//     const session = event.data.object;

//     const customerId = session.customer;
//     const email = session.customer_details.email;
//     const sessionId = session.id;

//     // 1️⃣ Update user to member
//     await db
//       .update(USER_TABLE)
//       .set({
//         isMember: true,
//         customerId: customerId,
//       })
//       .where(eq(USER_TABLE.email, email));

//     // 2️⃣ Save session in paymentRecord
//     await db.insert(PAYMENT_RECORD_TABLE).values({
//       customerId: customerId,
//       sessionId: sessionId,
//     });

//     console.log("✅ User upgraded + payment record saved");
//   }

//   if (event.type === "customer.subscription.deleted") {
//     const subscription = event.data.object;
//     const customerId = subscription.customer;

//     // Mark user as non-member
//     await db
//       .update(USER_TABLE)
//       .set({ isMember: false })
//       .where(eq(USER_TABLE.customerId, customerId));

//     console.log("⚠️ Subscription canceled. User downgraded.");
//   }

//   return NextResponse.json({ message: "Webhook received" });
// }

//------------------after issues in deployemnt--------------------------

import { NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/configs/db";
import { USER_TABLE, PAYMENT_RECORD_TABLE } from "@/configs/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEB_HOOK_KEY);
  } catch (err) {
    console.log("⚠️ Webhook signature verification failed:", err.message);
    return new Response("Webhook signature error", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    console.log(session,"session wala data");
    

    const email = session.customer_details.email;
    const customerId = session.customer;
    const sessionId = session.id;

    await db.update(USER_TABLE)
      .set({ isMember: true, customerId })
      .where(eq(USER_TABLE.email, email));

    await db.insert(PAYMENT_RECORD_TABLE).values({ customerId, sessionId });

    console.log("✅ Membership activated + Payment record saved");
  }

  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    const customerId = subscription.customer;

    await db.update(USER_TABLE)
      .set({ isMember: false })
      .where(eq(USER_TABLE.customerId, customerId));

    console.log("⚠️ Subscription canceled — membership revoked");
  }

  return NextResponse.json({ received: true });
}

export const config = {
  api: {
    bodyParser: false,
  },
};
