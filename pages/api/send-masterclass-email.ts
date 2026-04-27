import type { NextApiRequest, NextApiResponse } from "next"
import type { SentMessageInfo } from "nodemailer"
import nodemailer from "nodemailer"

// Type for the expected request body
type ContactFormData = {
  name: string
  email: string
  clientInfo: string
  location: string
  format: string
  date: string
  goals: string
  tier: string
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

  const { name, email, clientInfo, location, format, date, goals, tier } = req.body as ContactFormData

  try {
    const info: SentMessageInfo = await transporter.sendMail({
      from: process.env.RESEND_VERIFIED_DOMAIN, // Use your verified domain
      to: process.env.NODEMAILER_RECIPIENT,
      cc: process.env.EMAIL_INTERNAL_CC,
      bcc: process.env.EMAIL_INTERNAL_BCC,
      subject: `NOISM Academy: Hello, you have new application to 1:1 Masterclass!`,
      text: `
        Name: ${name}
        Email: ${email}
        Client Metadata: ${clientInfo}
        Desired Masterclass Location: ${location}
        Desired Masterclass Format: ${format}
        Desired Masterclass Date: ${date}
        Selected Tier: ${tier}
        Client Goals & Expirience: ${goals}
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
              New 1:1 Masterclass Application
            </h1>
            <p style="margin: 6px 0 0; font-size: 14px; color: #606060;">
              A prospective student has submitted an application.
            </p>
          </div>

          <!-- INTRO -->
          <div style="padding: 0 24px 24px;">
            <p style="font-size: 15px; margin: 0;">
              Someone has submitted their interest in a 1:1 Masterclass via
              <a href="https://noism-academy.com/" style="color: #000; text-decoration: underline; font-weight: 600;">NOISM Academy</a>.
            </p>
          </div>

          <!-- APPLICATION SUMMARY -->
          <div style="padding: 0 24px 24px;">
            <div style="background: #fafafa; padding: 16px 20px; border-radius: 6px; border: 1px solid #ddd;">
              <h2 style="margin: 0 0 12px; font-size: 16px; font-weight: 700; color: #111;">Application Summary</h2>

              <p style="margin: 0 0 8px; font-size: 15px;">
                <strong>Selected Masterclass:</strong> ${format}
              </p>

              <p style="margin: 0 0 8px; font-size: 15px;">
                <strong>Selected Tier:</strong> ${tier ? tier : "Custom"}
              </p>

              <p style="margin: 0 0 4px; font-size: 15px;">
                <strong>Preferred Dates:</strong> ${date}
              </p>

              <p style="margin: 0 0 8px; font-size: 15px;">
                <strong>Preferred Location:</strong> ${location}
              </p>


            </div>
          </div>

          <!-- DIVIDER -->
          <div style="height: 1px; background: #eee; margin: 0 24px 24px;"></div>

          <!-- APPLICANT DETAILS -->
          <div style="padding: 0 24px 24px;">
            <h2 style="margin: 0 0 12px; font-size: 16px; font-weight: 700; color: #111;">Applicant Details</h2>

            <p style="margin: 0 0 8px; font-size: 15px;">
              <strong>Name:</strong> ${name}
            </p>

            <p style="margin: 0 0 8px; font-size: 15px;">
              <strong>Email:</strong> ${email}
            </p>

            <p style="margin: 0 0 8px; font-size: 15px;">
              <strong>City / Country / Social Media:</strong> ${clientInfo}
            </p>

          </div>

          <!-- DIVIDER -->
          <div style="height: 1px; background: #eee; margin: 0 24px 24px;"></div>

          <!-- GOALS -->
          <div style="padding: 0 24px 32px;">
            <h2 style="margin: 0 0 12px; font-size: 16px; font-weight: 700; color: #111;">Experience & Goals</h2>

            <div style="background: #fafafa; padding: 16px; border-radius: 6px; border: 1px solid #ddd;">
              <p style="margin: 0; font-size: 15px; white-space: pre-line;">
                ${goals}
              </p>
            </div>
          </div>

          <!-- FOOTER -->
          <div style="background: #f5f5f5; padding: 16px; text-align: center; font-size: 12px; color: #666;">
            This email was generated automatically — please do not reply.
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
