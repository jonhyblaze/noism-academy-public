import Registration from "@/components/layout/Registration"
import { SignIn } from "@clerk/nextjs"
import { useRouter } from 'next/router'
import { appearance } from "@/components/layout/Registration"

export default function SignInPage() {
  const router = useRouter()
  const { redirectUrl } = router.query
  return (
    <Registration>
      <SignIn
        path="/sign-in"
        routing="path"
        forceRedirectUrl={redirectUrl as string || '/dashboard'}
        signUpUrl="/sign-up"
        appearance={appearance}
      />
    </Registration>
  )
}
