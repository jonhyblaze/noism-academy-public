import Stripe from "stripe"
import { buffer } from "micro"
import { apolloClient } from "@/lib/apollo-client"
import { UPDATE_MEMBER_PURCHASES, CREATE_PURCHASE, PUBLISH_PURCHASE } from "@/lib/queries"
import type { NextApiRequest, NextApiResponse } from "next"
import { clerkClient } from "@clerk/nextjs/server"
import { sendCoursePurchaseEmail } from "@/lib/email/sendCoursePurchaseEmail"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export const config = {
  api: {
    bodyParser: false
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const buf = await buffer(req)
  const sig = req.headers["stripe-signature"]

  if (!sig) {
    res.status(400).json({ error: "Missing Stripe signature header" })
    return
  }

  let event: Stripe.Event

  try {
    // Log incoming webhook data
    console.log("Received webhook:", {
      signature: sig,
      body: buf.toString()
    })

    event = stripe.webhooks.constructEvent(buf, sig, webhookSecret)

    console.log("Event type:", event.type)
    console.log("Event data:", event.data.object)

    // Handle different event types
    switch (event.type) {
      case "checkout.session.completed":
        const session = event.data.object

        // Log session data
        console.log("Processing checkout session:", {
          userId: session.metadata?.userId,
          courseId: session.metadata?.courseId,
          paymentIntent: session.payment_intent
        })

        if (!session.metadata?.userId || !session.metadata?.courseId) {
          console.error("Missing metadata in session:", session)
          return res.status(400).json({ error: "Missing required metadata" })
        }

        try {
          // Create purchase record
          const amountFloat = (event.data.object.amount_total ?? 0) / 100
          const currency = event.data.object.currency ?? "missing from stripe object"
          const createPurchaseResponse = await apolloClient.mutate({
            mutation: CREATE_PURCHASE,
            variables: {
              clerkId: session.metadata.userId,
              courseId: session.metadata.courseId,
              transactionId: session.payment_intent,
              amount: amountFloat,
              currency
            }
          })

          //console.log("Purchase created:", createPurchaseResponse.data)

          const purchaseId = createPurchaseResponse.data.createPurchase.id

          // Publish the purchase
          await apolloClient.mutate({
            mutation: PUBLISH_PURCHASE,
            variables: { id: purchaseId }
          })

          //console.log("Purchase published")

          // Update member purchases
          await apolloClient.mutate({
            mutation: UPDATE_MEMBER_PURCHASES,
            variables: {
              clerkId: session.metadata.userId,
              courseId: session.metadata.courseId,
              purchaseId: purchaseId
            }
          })

          // console.log("Member purchases updated successfully")

          // FETCH USER EMAIL FROM CLERK
          const user = await (await clerkClient()).users.getUser(session.metadata.userId)
          const email = user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress

          const formattedPrice = session.metadata?.currency + " " + session.metadata?.price

          await sendCoursePurchaseEmail({
            email: email!,
            courseTitle: session.metadata.title || "",
            price: formattedPrice,
            orderId: "paid-" + purchaseId,
            date: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            })
          })

        } catch (error) {
          console.error("Database operation failed:", error)
          return res.status(500).json({ error: "Database operation failed" })
        }
        break

      case "payment_intent.succeeded":
        // Log payment intent success
        console.log("PaymentIntent succeeded:", event.data.object)
        break

      case "charge.succeeded":
        // Log charge success
        console.log("Charge succeeded:", event.data.object)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return res.json({ received: true })
  } catch (error) {
    const err = error as Error
    console.error(`Webhook Error:`, err.message)
    return res.status(400).json({
      error: `Webhook Error: ${err.message}`,
      details: err.stack
    })
  }
}
