import { SupportFaqT } from "@/pages/support"
export const faqs = {
  billing: {
    title: "Billing",
    list: [
      {
        question: "Why was my card declined?",
        answer: "Most declines happen due to insufficient funds, outdated card details, or security blocks by your bank. Try another card or contact your bank to approve the payment."
      },
      {
        question: "I was charged but didn’t get access. What should I do?",
        answer: "Access may take a few minutes to sync. Refresh the page. If you still don't see your course, contact support with your order ID and we’ll fix it immediately."
      },
      {
        question: "Do you offer refunds?",
        answer: "Refunds are handled individually. If you believe you were charged incorrectly, contact support within 14 days with your order ID."
      },
      {
        question: "Can I receive an invoice for my purchase?",
        answer: "Yes, a receipt is automatically emailed after checkout. If you can't find it, request a new copy from support."
      },
      {
        question: "Which payment methods do you accept?",
        answer: "We accept major credit/debit cards through Stripe and PayPal. Some local payment options may also appear depending on your region."
      },
      {
        question: "How do I update my billing details?",
        answer: "If you need to change your email, billing address, or payment method, contact support with updated information and we’ll update it securely."
      }
    ]
  },

  account: {
    title: "Account",
    list: [
      {
        question: "I can’t log in to my account. What should I do?",
        answer: "Ensure you're using the same email you used during purchase. If the issue persists, try resetting your password or contact support."
      },
      {
        question: "How do I change my password?",
        answer: "Use the 'Forgot Password' option on the login page. You'll receive a secure link to create a new password."
      },
      {
        question: "I didn't receive the verification email. What now?",
        answer: "Check your spam or promotions folder. If it's not there, wait a few minutes or request a new email. If the issue continues, contact support."
      },
      {
        question: "Can I change the email associated with my account?",
        answer: "Yes. Contact support with your current email and the new email you want to use."
      },
      {
        question: "I accidentally created multiple accounts. Can they be merged?",
        answer: "Yes. Contact support with the emails involved, and we’ll merge them safely into one account."
      },
      {
        question: "Is my account secure?",
        answer: "We use industry-standard security (Clerk authentication + encrypted data). Your login and payment details are protected."
      }
    ]
  },

  video: {
    title: "Video",
    list: [
      {
        question: "The video is buffering or loading slowly. What can I do?",
        answer: "Try switching to a more stable internet connection, reducing video quality, or closing apps that use bandwidth. Refreshing the page may also help."
      },
      {
        question: "Why is the video quality low?",
        answer: "The player adjusts quality based on your connection. Manually pick a higher quality in the settings if available. Allow a few seconds for buffering."
      },
      {
        question: "The video won’t play. How can I fix this?",
        answer: "Refresh the page, update your browser, or disable browser extensions blocking content (ad blockers, privacy tools). Try an incognito window as well."
      },
      {
        question: "Can I download the videos?",
        answer: "No. For content protection, videos are streaming-only. You can watch them anytime from your account on any supported device."
      },
      {
        question: "Why is there no sound?",
        answer: "Check device volume, system sound settings, and ensure the player is not muted. Mobile devices in silent mode may also mute video audio."
      },
      {
        question: "Can I watch videos on my phone or tablet?",
        answer: "Yes. All lessons work on mobile browsers. For the best experience, use a stable Wi-Fi connection and keep your browser up to date."
      }
    ]
  },

  access: {
    title: "Access",
    list: [
      {
        question: "Where can I find the courses I purchased?",
        answer: "All purchased courses appear in your Dashboard after logging in. Click on any course to start learning."
      },
      {
        question: "Do I get lifetime access?",
        answer: "Yes. Your access does not expire unless stated otherwise for special programs."
      },
      {
        question: "I purchased the course but do not see it in my dashboard.",
        answer: "Refresh the page. If it still doesn’t appear, your order may not have synced. Contact support with your receipt or email."
      },
      {
        question: "Can I access the courses on multiple devices?",
        answer: "Yes. You can watch lessons on any laptop, phone, or tablet when logged into your account."
      },
      {
        question: "Can I share my account with someone else?",
        answer: "No. Sharing accounts violates our terms and may result in access being revoked."
      },
      {
        question: "Do you release new content or updates?",
        answer: "Some programs include regular updates. If your course receives new content, it will appear automatically in your dashboard."
      }
    ]
  },

  support: {
    title: "Support",
    list: [
      {
        question: "How can I contact technical support?",
        answer: "Use the contact form on our Support page or email us directly. We respond within 24–48 hours on business days."
      },
      {
        question: "What information should I include when contacting support?",
        answer: "Please include your name, email, order ID (if applicable), and a short description of the issue so we can assist faster."
      },
      {
        question: "Do you offer real-time chat support?",
        answer: "Chat support is available for registered users during working hours. If we're offline, leave a message and we’ll reply via email."
      },
      {
        question: "I found a bug. How do I report it?",
        answer: "Send us a message describing the issue and the device/browser you’re using. Screenshots or screen recordings help us fix problems faster."
      },
      {
        question: "How fast is your support response time?",
        answer: "Typical response time is within 24 hours, though during busy seasons it may take slightly longer."
      },
      {
        question: "Do you provide assistance for payment issues?",
        answer: "Yes. We can help verify orders, resend receipts, fix access problems, or assist with refunds where applicable."
      }
    ]
  },

  programs: {
    title: "Programs",
    list: [
      {
        question: "Do your programs include a certificate?",
        answer: "Some programs include a certificate of completion. Check the program page for details, if certification is included feel free to claim one in contact form."
      },
      {
        question: "Are the techniques taught suitable for beginners?",
        answer: "Yes. Our programs are designed for all levels. Each course includes detailed explanations that guide you from fundamentals to advanced techniques."
      },
      {
        question: "Are the lessons pre-recorded or live?",
        answer: "Courses are pre-recorded to allow flexible learning. Certain programs may include live Q&A sessions—details are always listed on the course page."
      },
      {
        question: "Can I get feedback on my work?",
        answer: "Some programs include mentorship or optional feedback sessions. Check the program description for availability."
      },
      {
        question: "Do you update older programs?",
        answer: "Yes, when techniques or tools evolve, courses may receive updates. You get access to all new material automatically."
      },
      {
        question: "Can I switch programs after purchase?",
        answer: "Program changes depend on availability and course progress. Contact support to check your options."
      }
    ]
  }
} satisfies Record<string, SupportFaqT>
