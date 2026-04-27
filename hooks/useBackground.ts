import { useEffect } from "react"
import { usePathname } from "next/navigation"

export const useBackground = () => {
	const pathname = usePathname()

	useEffect(() => {
		const isBgGray =
			pathname === "/courses" ||
			pathname === "/dashboard" ||
			pathname === "/checkout" ||
			pathname?.startsWith("/sign-in") ||
			pathname?.startsWith("/sign-up")

		document.body.style.backgroundColor = isBgGray ? "#F4F4F4" : "#FFFFFF"

		// Cleanup function
		return () => {
			document.body.style.backgroundColor = ""
		}
	}, [pathname])

}