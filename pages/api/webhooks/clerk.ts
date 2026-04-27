import { Webhook } from "svix"
import { WebhookEvent } from "@clerk/nextjs/server"
import { buffer } from "micro"
import { NextApiRequest, NextApiResponse } from "next"
import { sendWelcomeEmail } from "@/lib/email/sendWelcomeEmail"

export const config = {
  api: {
    bodyParser: false
  }
}

const CREATE_AND_PUBLISH_MUTATION = `
  mutation CreateAndPublishMember($clerkId: String!, $clerkEmail: String!) {
    createMember(data: { clerkId: $clerkId, clerkEmail: $clerkEmail }) {
      id
      clerkId
      clerkEmail
    }
    publishMember(where: { clerkId: $clerkId }) {
      id
      clerkId
      clerkEmail
    }
  }
`

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    console.error("Missing CLERK_WEBHOOK_SECRET")
    return res.status(200).json({ received: true }) // ✅ don't break webhook
  }

  const svix_id = req.headers["svix-id"] as string
  const svix_timestamp = req.headers["svix-timestamp"] as string
  const svix_signature = req.headers["svix-signature"] as string

  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error("Missing svix headers")
    return res.status(200).json({ received: true }) // ✅ important
  }

  let evt: WebhookEvent

  try {
    const body = (await buffer(req)).toString()

    const wh = new Webhook(WEBHOOK_SECRET)

    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature
    }) as WebhookEvent
  } catch (err) {
    console.error("Error verifying webhook:", err)
    return res.status(200).json({ received: true }) // ✅ don't fail webhook
  }

  const eventType = evt.type

  if (eventType === "user.created") {
    const { id, email_addresses } = evt.data
    const clerkEmailValue = email_addresses[0]?.email_address ?? ""

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_HYGRAPH_API_URL as string, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.CMS_ADMIN_TOKEN}`
        },
        body: JSON.stringify({
          query: CREATE_AND_PUBLISH_MUTATION,
          variables: { clerkId: id, clerkEmail: clerkEmailValue }
        })
      })

      const json = await response.json()

      if (json.errors) {
        console.error("CMS Error:", JSON.stringify(json.errors, null, 2))
        // ❗ DO NOT return 500
      } else {
        console.log(`✅ Successfully created user: ${id}`)
      }

      try {
        await sendWelcomeEmail({ email: clerkEmailValue })
      } catch (emailError) {
        console.error("Email error:", emailError)
      }
    } catch (error) {
      console.error("Webhook Logic Error:", error)
      // ❗ DO NOT return 500
    }
  }

  // ✅ ALWAYS SUCCESS
  return res.status(200).json({ received: true })
}
