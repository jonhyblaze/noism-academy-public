import type { NextApiRequest, NextApiResponse } from "next"
import type { SentMessageInfo } from "nodemailer"
import nodemailer from "nodemailer"
import { genSupportTicketId } from "@/lib/helpers"
import { getAuth, clerkClient } from "@clerk/nextjs/server"

// Type for the expected request body
type ContactFormData = {
  name: string
  tel: string
  message: string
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

  const { userId } = getAuth(req)

  if (!userId) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  const { name, tel, message } = req.body as ContactFormData

  try {
    const user = await (await clerkClient()).users.getUser(userId)
    const email = user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress

    if (!email) {
      return res.status(404).json({ error: "User email not found" })
    }

    const info: SentMessageInfo = await transporter.sendMail({
      from: process.env.RESEND_VERIFIED_DOMAIN, // Use your verified domain
      to: process.env.NODEMAILER_RECIPIENT,
      bcc: process.env.EMAIL_INTERNAL_BCC,
      cc: process.env.EMAIL_INTERNAL_CC,
      subject: `NOISM Academy: Hello, you recieved support ticket submission via support form!`,
      text: `
        Ticket ID: ${genSupportTicketId(name)}
        User: ${name}
        User phone number: ${tel}
        User registered e-mail: ${email}
        Support ticket message: ${message}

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

               <!-- TITLE SECTION (BELOW HEADER) -->
                <div style="padding: 20px 24px 0 24px;">
                  <h1 style="margin: 0; font-size: 20px; color: #111; font-weight: 600;">
                    New Support Ticket Submission
                  </h1>
                  <p style="margin: 8px 0 20px; font-size: 14px; color: #606060;">
                    You’ve received a new message from the NOISM Academy support form.
                  </p>
                </div>

                 <!-- Body -->
                 <div style="padding: 24px;">
                   <p style="font-size: 16px; margin: 0 0 16px;">
                     Someone has left the request for technical support at
                     <a href="https://noism-academy.com/support/" style="color: #000; font-weight: 600; text-decoration: underline;">
                       NOISM Academy.
                     </a>
                   </p>

                   <!-- Ticket Box -->
                   <div style="background: #fafafa; padding: 16px; border-radius: 6px; border: 1px solid #ddd; margin-bottom: 20px;">
                     <p style="margin: 0; font-size: 15px;">
                       <strong>Ticket ID:</strong> ${genSupportTicketId(name)}
                     </p>
                   </div>

                   <!-- User Info -->
                   <p style="font-size: 15px;"><strong>User:</strong> ${name}</p>
                   <p style="font-size: 15px;"><strong>Phone:</strong> ${tel}</p>
                   <p style="font-size: 15px;"><strong>Registered e-mail:</strong> ${email}</p>

                   <!-- Message -->
                   <div style="margin-top: 20px; padding: 16px; background: #fafafa; border-radius: 6px; border: 1px solid #ddd;">
                     <p style="margin: 0; font-size: 15px; white-space: pre-line;">
                       <strong>Message:</strong><br>
                       ${message}
                     </p>
                   </div>
                 </div>

                 <!-- Footer -->
                 <div style="background: #f5f5f5; padding: 16px; text-align: center; font-size: 12px; color: #666;">
                   This email was generated automatically — do not reply.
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
