import { useState, useEffect } from "react"
import { validationErrors } from "@/components/Form/data/validationErrors"
import type { ChangeEvent, FormEvent } from "react"
import type { Status } from "@/components/Form/types/form-types"

export type FormFields = {
  name: string
  tel: string
  email: string
  format: string
  event: string
}

export const useWorkshopsForm = (
  presetFormat?: string,
  presetEvent?: string,
  requireEvent?: boolean
) => {
  const [form, setForm] = useState<FormFields>({
    name: "",
    tel: "",
    email: "",
    format: presetFormat || "",
    event: presetEvent || ""
  })

  useEffect(() => {
    if (presetEvent) {
      setForm((prev) => ({ ...prev, event: presetEvent }))
    }
    if (presetFormat) {
      setForm((prev) => ({ ...prev, format: presetFormat }))
    }
  }, [presetEvent, presetFormat])

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>("idle")

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validateForm = () => {
    let isValid = true

    const newErrors: Record<string, string> = {}

    const { nameErrors, telErrors, emailErrors, generalErrors } = validationErrors

    if (!form.name) {
      newErrors.name = generalErrors.required
      isValid = false
    } else if (form.name.length < 2) {
      newErrors.name = nameErrors.len ?? ""
      isValid = false
    }

    const looseTelRegex = /^\+?[0-9\s().-]{6,20}$/

    if (!looseTelRegex.test(form.tel)) {
      newErrors.tel = telErrors.invalid ?? ""
      isValid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email) {
      newErrors.email = emailErrors.required
      isValid = false
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = emailErrors.invalid ?? ""
      isValid = false
    }

    if (!form.format) {
      newErrors.format = generalErrors.required
      isValid = false
    }

    if (requireEvent && !form.event) {
      newErrors.event = generalErrors.required
      isValid = false
    }

    setErrors(newErrors)

    return isValid
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const isValid = validateForm()

    setStatus("submitting")

    if (!isValid) {
      console.warn("Form is not valid")
      setStatus("idle")
      return
    }

    if (isValid) {
      console.info("Form is valid")
      try {
        const response = await fetch("/api/send-workshops-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        })
        await response.json()
        setStatus("success")
      } catch (error) {
        setStatus("error")
        console.error("Error sending email:", error)
      }
    }
  }

  const resetForm = () => {
    setForm({
      name: "",
      tel: "",
      email: "",
      format: presetFormat || "",
      event: presetEvent || ""
    })

    setStatus("idle")
    console.info("Form was reset")
  }

  return {
    form,
    errors,
    status,
    handleChange,
    handleSubmit,
    resetForm
  }
}
