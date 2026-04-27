import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: "smtp.resend.com",
  port: 465,
  secure: true,
  auth: {
    user: "resend",
    pass: process.env.RESEND_API_KEY
  }
})

const SITE_URL = "https://www.noism-academy.com/"

export async function sendWelcomeEmail({ email }: {email: string}) {
  await transporter.sendMail({
    from: process.env.RESEND_VERIFIED_DOMAIN,
    to: email,
    cc: process.env.EMAIL_INTERNAL_CC,
    bcc: process.env.EMAIL_INTERNAL_BCC,
    subject: `NOISM Academy: Welcome to NOISM Academy!`,
    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; padding: 24px; max-width: 640px; margin: 0 auto;">
        <div style="max-width: 640px; margin: 0 auto; background: #ffffff; border-radius: 0px; overflow: hidden; border: 1px solid #e6e6e6;">

          <!-- HEADER -->
          <div style="background: #fff; padding-top: 40px; text-align: center;">
            <a href="${SITE_URL}" style="display: inline-block; text-decoration: none;">
              <img
                src="https://www.noism-academy.com/android-chrome-512x512.png"
                alt="NOISM ACADEMY"
                width="200"
                style="display: block; width: 200px; max-width: 100%; border: 0; outline: none; margin: 0 auto;"
              />
            </a>
          </div>

          <!-- BODY WRAPPER -->
          <div style="padding: 32px;">

            <!-- TITLE -->
            <div>
              <h1 style="font-size: 28px; margin: 0 0 12px; padding: 32px 32px 0; font-weight: 700;">
                Welcome to NOISM Academy!
              </h1>
              <p style="font-size: 16px; line-height: 1.6;">
                Thank you signing up! We’re thrilled to have you join the NOISM Academy community.
              </p>
            </div>


            <!-- CONTENT-->
            <div style="padding-top: 24px">

              <p style=" font-size: 14px; line-height: 1.7; padding-bottom: 12px;">
                Your account is all set and ready for you to dive into our video courses. We believe in high-quality,
                practical learning, and we’re excited to help you achieve your goals.
              </p>

              <h2 style="padding-bottom: 8px; text-align:center">
                Ready to start your hair journey?
              </h2>

              <!-- BUTTON -->
              <div style="text-align: center; padding-bottom: 24px; margin-top: 32px;">
                <a href="https://www.noism-academy.com/dashboard"
                  style="padding: 14px 48px; background:#000; color:#fff; text-decoration:none; text-transform:uppercase; border-radius:40px; font-size:16px;">
                  Go to Academy
                </a>
              </div>
            </div>

            <div style="padding-top: 16px;">
              <p style="font-size: 14px; line-height: 1.7;">
                If you need any help navigating the platform or choosing your first course, please don't hesitate to reach out
                to our support team, we ussualy reply within 24h.
              </p>
            </div>

          </div>

          <!-- FOOTER -->
          <div style="background:#222; padding:12px; text-align:center; color:#fff; font-size:12px;">
            This email was sent automatically. Do not reply.
          </div>

        </div>
      </div
    `
  })
}
