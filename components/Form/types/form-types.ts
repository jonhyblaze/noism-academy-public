export type ValidationError = {
  required: string
  len?: string
  chars?: string
  invalid?: string
}

export type Status = "idle" | "submitting" | "success" | "error"
