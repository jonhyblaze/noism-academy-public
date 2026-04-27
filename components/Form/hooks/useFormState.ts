import { useState, useEffect } from "react"
import type { ChangeEvent, FormEvent } from "react"
import type { Status, ValidationError } from "@/components/Form/types/form-types"

type ValidationErrors = {
  nameErrors: ValidationError
  emailErrors: ValidationError
  messageErrors: ValidationError
  telErrors: ValidationError
}

type FormFields = {
  name: string
  email: string
  message: string
  tel: string
}

export const useFormState = (validationErrors: ValidationErrors) => {
  const [form, setForm] = useState<FormFields>({
    name: "",
    email: "",
    message: "",
    tel: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>("idle")


  useEffect(() => {
    if (typeof window !== "undefined") {
      if (status === "submitting" || status === "success" || (status === "error" && window.innerWidth < 768)) {
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    }
  }, [status])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      message: "",
      tel: ""
    })

    setStatus("idle")

    console.info("Form was reset")
  }

  const validateForm = () => {
    let isValid = true

    const newErrors: Record<string, string> = {}

    const { nameErrors, emailErrors, messageErrors, telErrors } = validationErrors

    if (!form.name) {
      newErrors.name = nameErrors.required
      isValid = false
    } else if (form.name.length < 2) {
      newErrors.name = nameErrors.len ?? ""
      isValid = false
    }

    const looseTelRegex = /^\+?[0-9\s().-]{6,20}$/
    if (form.tel && !looseTelRegex.test(form.tel)) {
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

    if (!form.message) {
      newErrors.message = messageErrors.required
      isValid = false
    } else if (form.message.length < 8) {
      newErrors.message = messageErrors.len ?? ""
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
        const response = await fetch("/api/send-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        })

        await response.json()
        setStatus("success")

      } catch (error) {
        console.error("Error sending email:", error)
        setStatus("error")
      }
    }
  }

  return {
    form,
    errors,
    status,
    handleChange,
    handleSubmit,
    resetForm,
  }
}
