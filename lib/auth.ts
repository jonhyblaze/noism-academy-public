import { getAuth } from "@clerk/nextjs/server"
import { GetServerSidePropsContext } from "next"

export async function getServerSideAuth(req: GetServerSidePropsContext['req']) {
  const { userId } = getAuth(req)
  return { userId }
}
