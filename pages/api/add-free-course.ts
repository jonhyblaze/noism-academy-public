import { sendCoursePurchaseEmail } from "@/lib/email/sendCoursePurchaseEmail"
import { apolloClient } from "@/lib/apollo-client"
import { clerkClient } from "@clerk/nextjs/server"
import { CREATE_PURCHASE, PUBLISH_PURCHASE, UPDATE_MEMBER_PURCHASES } from "@/lib/queries"
import type { NextApiRequest, NextApiResponse } from "next"

type CheckoutCourse = {
  id: string
  title?: string
}

type RequestBody = {
  userId: string
  checkoutCourse: CheckoutCourse
}

type ResponseData = { success: true } | { error: string }

type CreatePurchaseResponse = {
  createPurchase: {
    id: string
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
  const { userId, checkoutCourse } = req.body as RequestBody

  if (!userId || !checkoutCourse) {
    return res.status(400).json({ error: "Missing required parameters" })
  }

  try {
    const createPurchaseResponse = await apolloClient.mutate<CreatePurchaseResponse>({
      mutation: CREATE_PURCHASE,
      variables: {
        clerkId: userId,
        courseId: checkoutCourse.id,
        transactionId: "transaction_" + Math.random().toString(36).substring(2, 15)
      }
    })

    const purchaseId = createPurchaseResponse.data?.createPurchase?.id
    console.info("purchaseId:", purchaseId)

    await apolloClient.mutate({
      mutation: PUBLISH_PURCHASE,
      variables: { id: purchaseId }
    })

    // Update member purchases
    await apolloClient.mutate({
      mutation: UPDATE_MEMBER_PURCHASES,
      variables: {
        clerkId: userId,
        courseId: checkoutCourse.id,
        purchaseId: purchaseId
      }
    })

    // FETCH USER EMAIL FROM CLERK
    const user = await (await clerkClient()).users.getUser(userId)
    const email = user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress

    await sendCoursePurchaseEmail({
      email: email!,
      courseTitle: checkoutCourse.title || "Your Free Course",
      price: 0,
      orderId: "free-" + purchaseId,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    })

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error("Error adding free course to member:", error)
    const err = error as Error
    return res.status(500).json({ error: err.message })
  }
}
