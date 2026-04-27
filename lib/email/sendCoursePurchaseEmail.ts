  import nodemailer from "nodemailer"

  type PurchaseEmailParams = {
    email: string
    courseTitle: string
    price: number | string
    orderId: string
    date: string
  }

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

  export async function sendCoursePurchaseEmail({
    email,
    courseTitle,
    price,
    orderId,
    date
  }: PurchaseEmailParams) {
    await transporter.sendMail({
      from: process.env.RESEND_VERIFIED_DOMAIN,
      to: email,
      cc: process.env.EMAIL_INTERNAL_CC,
      bcc: process.env.EMAIL_INTERNAL_BCC,
      subject: `NOISM Academy: You have aquired ${courseTitle} video course!`,
      html: `
    <div style="font-family: Arial, sans-serif; padding: 24px; max-width: 640px; margin: 0 auto;">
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
        <div style="padding: 32px 32px 0;">
          <h1 style="font-size: 24px; margin: 0 0 12px; font-weight: 700;">
            Course Purchase Confirmed
          </h1>
          <p style="font-size: 16px; line-height: 1.6;">
            Thank you for purchasing <strong>${courseTitle}</strong>.
            Your course access is now active — you can start learning anytime.
          </p>
        </div>

        <!-- COURSE BOX -->
        <div style="padding: 24px 32px;">
          <div style="background: #fafafa; padding: 20px; border: 1px solid #ddd;">
            <p><strong>Course:</strong> ${courseTitle}</p>
            <p><strong>Price:</strong> ${price}</p>
            <p><strong>Order ID:</strong> ${orderId}</p>
            <p><strong>Date:</strong> ${date}</p>
          </div>
        </div>

        <p style="font-size: 15px; line-height: 1.6; margin-bottom: 24px;">
          You can begin your lessons anytime by visiting your student dashboard at noism-academy.com
        </p>

        <!-- BUTTON -->
        <div style="text-align: center; padding-bottom: 24px; margin-top: 32px;">
          <a href="https://www.noism-academy.com"
            style="padding: 14px 48px; background:#000; color:#fff; text-decoration:none; text-transform:uppercase; border-radius:40px; font-size:16px;">
            Go to Academy
          </a>
        </div>

        <p style="font-size: 14px; line-height: 1.6; color: #444;">
          If you have any questions or need help at any point, simply reach us through the Support page on our website. We ussualy reply withing 24h.
        </p>
        </div>
        <!-- FOOTER -->
        <div style="background:#222; padding:12px; text-align:center; color:#fff; font-size:12px;">
          This email was sent automatically. Do not reply.
        </div>

      </div>
    </div>
    `
  })
}
