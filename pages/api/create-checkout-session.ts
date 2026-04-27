const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
import Stripe from "stripe"
import { computeCurrency } from "@/lib/helpers"
import type { NextApiRequest, NextApiResponse } from "next"


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log("HANDLER IS ACTIVE")
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const origin =
    req.headers.origin ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://noism-academy.com")

  try {
    // Log the incoming request
    console.log("Received request body:", req.body)

    const { price, courseId, currency, userId, title, imageUrl } = req.body

    // Validate required fields
    if (!price || !courseId || !userId) {
      console.error("Missing required fields:", { price, courseId, userId })
      return res.status(400).json({
        error: "Missing required fields",
        details: { price, courseId, userId }
      })
    }

    // Validate price is a number and greater than 0
    const amount = Math.round(parseFloat(price) * 100)
    if (isNaN(amount) || amount <= 0) {
      console.error("Invalid price:", price)
      return res.status(400).json({ error: "Invalid price" })
    }

    // Log the session creation attempt

    // console.log("Creating Stripe session with:", {
    //   amount,
    //   currency,
    //   title,
    //   courseId,
    //   userId
    // })

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: currency || "eur",
            product_data: {
              name: title || "Course Purchase",
              images: [imageUrl]
            },
            unit_amount: amount
          },
          quantity: 1
        }
      ],
      mode: "payment",
      success_url: `${origin}/checkout?success=true`,
      cancel_url: `${origin}/checkout?cancel=true`,
      metadata: {
        courseId,
        userId,
        title: title || "Puchrased Course",
        price: price,
        currency: computeCurrency(currency)
      }
    })

    // Log the created session
    // console.log("Created session:", session.id)

    return res.status(200).json({ sessionId: session.id })
  } catch (error) {
    console.error("Stripe session creation error:", error)
    const err = error as Error
    return res.status(500).json({
      error: err.message,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    })
  }
}
