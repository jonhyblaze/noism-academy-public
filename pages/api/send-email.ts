import type { NextApiRequest, NextApiResponse } from "next"
import type { SentMessageInfo } from "nodemailer"
import nodemailer from "nodemailer"
import { getAuth, clerkClient, type EmailAddress } from "@clerk/nextjs/server"

// Type for the expected request body
type ContactFormData = {
  name: string
  email: string
  message: string
  tel?: string
}

// Type for the response
type ResponseData = { success: true } | { error: string }

const transporter = nodemailer.createTransport({
  host: "smtp.resend.com",
  port: 465,
  secure: true,
  auth: {
    user: "resend",
    pass: process.env.RESEND_API_KEY
  }
})

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { name, email, message, tel } = req.body as ContactFormData

  const { userId } = getAuth(req)
  let clerkEmail: string | null = null

  if (userId) {
    try {
      const user = await (await clerkClient()).users.getUser(userId)
      clerkEmail =
        user.emailAddresses.find((e: EmailAddress) => e.id === user.primaryEmailAddressId)
          ?.emailAddress ?? null
    } catch (error) {
      console.error("Error fetching Clerk user:", error)
      // Non-critical error, so we just log it and continue
    }
  }

  try {
    const info: SentMessageInfo = await transporter.sendMail({
      from: process.env.RESEND_VERIFIED_DOMAIN, // Use your verified domain
      to: process.env.NODEMAILER_RECIPIENT, // Where you want to receive emails
      bcc: process.env.EMAIL_INTERNAL_BCC,
      cc: process.env.EMAIL_INTERNAL_CC,
      subject: `NOISM Academy: Hello, you have new message from a contact form!`,
      text: `
        Name: ${name}
        Email (from form): ${email}
        ${tel ? `Phone: ${tel}` : ""}
        ${clerkEmail ? `Authenticated User Email: ${clerkEmail}` : ""}
        Message: ${message}
      `,
      html: `
      <div style="font-family: Arial, sans-serif; padding: 24px; background-color: #f7f7f7; color: #222;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e5e5e5;">

          <!-- HEADER -->
          <div style="background: #000; padding: 24px; text-align: center;">
            <div style="color: white; font-size: 26px; font-weight: 800;">
              NOISM ACADEMY
            </div>
          </div>

          <!-- TITLE -->
          <div style="padding: 24px;">
            <h1 style="margin: 0; font-size: 22px; color: #111; font-weight: 700;">
              New Contact Form Submission
            </h1>
            <p style="margin: 6px 0 0; font-size: 14px; color: #606060;">
              You have received a new message from your website contact form.
            </p>
          </div>

          <!-- SENDER DETAILS -->
          <div style="padding: 0 24px 24px;">
            <h2 style="margin: 0 0 12px; font-size: 16px; font-weight: 700; color: #111;">Sender Details</h2>
            <div style="background: #fafafa; padding: 16px 20px; border-radius: 6px; border: 1px solid #ddd;">
              <p style="margin: 0 0 8px; font-size: 15px;">
                <strong>Name:</strong> ${name}
              </p>
              <p style="margin: 0 0 8px; font-size: 15px;">
                <strong>Contact form e-mail:</strong> ${email}
              </p>
              ${
                tel
                  ? `<p style="margin: 0 0 8px; font-size: 15px;">
                      <strong>Contact form phone:</strong> ${tel}
                    </p>`
                  : ""
              }
              ${
                clerkEmail
                  ? `<p style="margin: 0; font-size: 15px;">
                      <strong>Authenticated User Email:</strong> ${clerkEmail}
                    </p>`
                  : ""
              }
            </div>
          </div>

          <!-- DIVIDER -->
          <div style="height: 1px; background: #eee; margin: 0 24px 24px;"></div>

          <!-- MESSAGE -->
          <div style="padding: 0 24px 32px;">
            <h2 style="margin: 0 0 12px; font-size: 16px; font-weight: 700; color: #111;">Message</h2>
            <div style="background: #fafafa; padding: 16px; border-radius: 6px; border: 1px solid #ddd;">
              <p style="margin: 0; font-size: 15px; white-space: pre-line;">
                ${message}
              </p>
            </div>
          </div>

          <!-- FOOTER -->
          <div style="background: #f5f5f5; padding: 16px; text-align: center; font-size: 12px; color: #666;">
            This email was generated from the NOISM Academy contact form.
          </div>

        </div>
      </div>
      `
    })
    console.info("Email sent:", info)

    res.status(200).json({ success: true })
  } catch (error) {
    console.error("Error sending email:", error)
    res.status(500).json({ error: "Failed to send email" })
  }
}
