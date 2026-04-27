import { useState, useEffect } from "react"
import { validationErrors } from "@/components/Form/data/validationErrors"
import type { ChangeEvent, FormEvent } from "react"
import type { Status } from "@/components/Form/types/form-types"

export type FormFields = {
  name: string
  email: string
  clientInfo: string
  location: string
  format: string
  date: string
  goals: string
  tier: string
}

export const useMasterclassForm = (

  presetType?: string,

  presetTier?: string,

  requireTier?: boolean,

  requireFormat?: boolean

) => {
  const [form, setForm] = useState<FormFields>({
    name: "",
    email: "",
    clientInfo: "",
    location: "",
    format: presetType || "",
    date: "",
    goals: "",
    tier: presetTier || ""
  })

  useEffect(() => {
    if (presetTier) {
      setForm(prev => ({ ...prev, tier: presetTier }));
    }
    if (presetType) {
      setForm(prev => ({ ...prev, format: presetType }));
    }
  }, [presetTier, presetType]);

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>("idle")

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validateForm = () => {
    let isValid = true

    const newErrors: Record<string, string> = {}

    const { nameErrors, emailErrors, generalErrors } = validationErrors

    if (!form.name) {
      newErrors.name = generalErrors.required
      isValid = false
    } else if (form.name.length < 2) {
      newErrors.name = nameErrors.len ?? ""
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

    if (!form.clientInfo) {
      newErrors.clientInfo = generalErrors.required
      isValid = false
    } else if (form.clientInfo.length < 6) {
      newErrors.clientInfo = generalErrors.len ?? ""
      isValid = false
    }

    if (!form.location) {
      newErrors.location = generalErrors.required
      isValid = false
    } else if (form.location.length < 2) {
      newErrors.location = generalErrors.len ?? ""
      isValid = false
    }

    if (requireFormat && !form.format) {
      newErrors.format = generalErrors.required
      isValid = false
    }

    if (requireTier && !form.tier) {
      newErrors.tier = generalErrors.required
      isValid = false
    }

    if (!form.date) {
      newErrors.date = generalErrors.required
      isValid = false
    } else if (form.date.length < 4) {
      newErrors.date = generalErrors.len ?? ""
      isValid = false
    }

    if (!form.goals) {
      newErrors.goals = generalErrors.required
      isValid = false
    } else if (form.goals.length < 8) {
      newErrors.goals = generalErrors.len ?? ""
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
        const response = await fetch("/api/send-masterclass-email", {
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
      email: "",
      clientInfo: "",
      location: "",
      format: presetType || "",
      date: "",
      goals: "",
      tier: presetTier || ""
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
