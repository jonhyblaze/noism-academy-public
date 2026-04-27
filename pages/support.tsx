import Input from "@/components/Form/Input"
import Button from "@/components/UI/Button"
import Accordion from "@/components/UI/Accordion"
import WithUnderline from "@/components/UI/WithUnderline"
import { FormLoading } from "@/components/Form/FormStates"
import { Status } from "@/components/Form/types/form-types"
import { ChangeEvent, FormEvent, Fragment, useState } from "react"
import { validationErrors } from "@/components/Form/data/validationErrors"
import { faqs } from "@/data/faqs"
import { cn } from "@/lib/utils"
import { QA } from "@/types/models"
import type { NextPage } from "next"

export type SupportFaqT = {
  title: string
  list: Pick<QA, "answer" | "question">[]
}

// AUTO-GENERATED KEY TYPE:
export type FaqKey = keyof typeof faqs

const SupportPage: NextPage = () => {
  const [selectedTab, setSelectedTab] = useState<FaqKey>("video")
  const sidebarItems: FaqKey[] = Object.keys(faqs) as FaqKey[]

  const changeTab = (tabname: FaqKey) => {
    setSelectedTab(tabname)
  }

  return (
    <main>
      <section className="px-5 py-8 md:py-12 md:px-8 lg:py-16 lg:px-12 xl:px-34 xl:pt-20 xl:pb-30 max-w-screen-3xl 3xl:mx-auto">
        <h2 className="h3 text-center">FAQ</h2>
        <div aria-label="faq-frame" className="flex flex-col sm:grid sm:grid-cols-5 gap-4 pt-10">
          <Sidebar>
            {sidebarItems.map((item) => (
              <Fragment key={item}>
                <WithUnderline
                  className={cn("w-fit", selectedTab === item && "font-medium-extended")}
                  isActive={selectedTab === item}>
                  <li className="w-fit hover:cursor-pointer" onClick={() => changeTab(item)}>
                    {item}
                  </li>
                </WithUnderline>
              </Fragment>
            ))}
          </Sidebar>

          <div className="col-span-4" aria-label="questions & answers">
            <h4 className="h4 capitalize pb-6 hidden sm:block">{selectedTab}</h4>
            <ul>
              <Accordion key={selectedTab} text={faqs[selectedTab].list} variant="expanded-all" />
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-[#1a1a1a]  md:bg-black md:pb-10 md:pt-20">
        <SupportForm />
      </section>
    </main>
  )
}

const Sidebar = ({ children }: any) => (
  <aside aria-label="sidebar" className="col-span-1">
    <ul className="flex flex-wrap gap-4 menu-item text-sm w-fit pb-6 text-balance sm:flex-col sm:gap-10">
      {children}
    </ul>
  </aside>
)

type FormFields = {
  name: string
  tel: string
  message: string
}
const SupportForm = () => {
  const [status, setStatus] = useState<Status>("idle")
  const [state, setState] = useState({
    name: "",
    tel: "",
    message: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const fields: { name: keyof FormFields; label: string; type?: string }[] = [
    { name: "name", label: "Name" },
    { name: "tel", label: "Phone" },
    { name: "message", label: "Message", type: "message" }
  ]

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const resetForm = () => {
    setState({
      name: "",
      tel: "",
      message: ""
    })
    setStatus("idle")
  }

  const validateForm = () => {
    let isValid = true

    const newErrors: Record<string, string> = {}

    const { nameErrors, telErrors, generalErrors } = validationErrors

    if (!state.name) {
      newErrors.name = generalErrors.required
      isValid = false
    } else if (state.name.length < 2) {
      newErrors.name = nameErrors.len ?? ""
      isValid = false
    }

    const looseTelRegex = /^\+?[0-9\s().-]{6,20}$/

    if (!looseTelRegex.test(state.tel)) {
      newErrors.tel = telErrors.invalid ?? ""
      isValid = false
    }

    if (!state.message) {
      newErrors.message = generalErrors.required
      isValid = false
    } else if (state.message.length < 16) {
      newErrors.message = generalErrors.len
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
        const response = await fetch("/api/send-support-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(state)
        })
        await response.json()
        setStatus("success")
      } catch (error) {
        setStatus("error")
        console.error("Error sending email:", error)
      }
    }
  }

  const formViews: Record<Status, JSX.Element> = {
    idle: (
      <form
        onSubmit={handleSubmit}
        className="bg-[#1a1a1a] px-8 py-10 md:py-16 md:px-20 max-w-screen-sm mx-auto">
        <header className="text-white text-center pb-10">
          <h3 className="h3 pb-4 text-white">Need further help?</h3>
          <p className="body-l">Fill out this short form — we usually respond within 24h</p>
        </header>
        <fieldset className="flex flex-col gap-8 mb-10 min-w-[200px]">
          {fields.map((f) => (
            <Input
              key={f.name}
              name={f.name}
              type={f.type || "text"}
              value={state[f.name]}
              label={f.label}
              error={errors[f.name]}
              onChange={handleChange}
              colorStyle="dark"
            />
          ))}
        </fieldset>
        <Button type="submit" className="w-full hover:bg-white group" variation="outline-white">
          <span className="text-white group-hover:text-black duration-200 transition-all">
            Send Request
          </span>
        </Button>
      </form>
    ),
    submitting: <FormLoading />,
    success: (
      <div className={cn("text-white text-center self-center place-self-center")}>
        <h3 className="h3 pb-5">Thank you!</h3>
        <p className="pb-10 pl-1 lg:body-l">
          We have received support request ticket. We will get back to you shortly.
        </p>
        <Button
          onClick={resetForm}
          variation="solid-white"
          className="w-full sm:w-72 self-cente place-self-center">
          Ok
        </Button>
      </div>
    ),
    error: (
      <div className={cn("text-white text-center self-center place-self-center")}>
        <h3 className="h3 pb-5">Error has occured</h3>
        <p className="pb-4 lg:pb-8 lg:body-l">
          Something went wrong while sending your message, please it try again!
        </p>
        <Button
          onClick={resetForm}
          variation="solid-white"
          className="w-full sm:w-72 self-cente place-self-center">
          Reload Form
        </Button>
      </div>
    )
  }

  return formViews[status]
}

export default SupportPage
