import { sendCoursePurchaseEmail } from "@/lib/email/sendCoursePurchaseEmail"
import { getAuth, clerkClient, type EmailAddress } from "@clerk/nextjs/server"
import type { NextApiRequest, NextApiResponse } from "next"

// Type for the expected request body
type EmailData = {
  price: number
  courseTitle: string
  orderId: string
  email: string
  purchasedDate: Date
}

// Type for the response
type ResponseData = { success: true } | { error: string }


export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { price, orderId, courseTitle, email } = req.body as EmailData

  const { userId } = getAuth(req)

  let clerkEmail: string | null = null

  if (userId) {
    try {
      const user = await (await clerkClient()).users.getUser(userId)
      clerkEmail =
        user.emailAddresses.find((e: EmailAddress) => e.id === user.primaryEmailAddressId)?.emailAddress ??
        null
    } catch (error) {
      console.error("Error fetching Clerk user:", error)
      // Non-critical error, so we just log it and continue
    }
  }

  try {
    await sendCoursePurchaseEmail({
      email: clerkEmail || email,
      courseTitle,
      price,
      orderId,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    })

    console.info("Email sent:")

    res.status(200).json({ success: true })
  } catch (error) {
    console.error("Error sending email:", error)
    res.status(500).json({ error: "Failed to send email" })
  }
}
