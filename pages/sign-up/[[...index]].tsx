import Registration from "@/components/layout/Registration"
import { SignUp } from "@clerk/nextjs"
import { useRouter } from 'next/router'
import { appearance } from "@/components/layout/Registration"

export default function SignUpPage() {
  const router = useRouter()
  const { redirectUrl } = router.query

  return (
    <Registration >
      <SignUp
        path="/sign-up"
        routing="path"
        forceRedirectUrl={redirectUrl as string|| '/dashboard'}
        signInUrl="/sign-in"
        appearance={appearance}
      />
    </Registration>
  )
}
