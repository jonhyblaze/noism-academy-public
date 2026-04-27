import Button from "@/components/UI/Button"

type FormFeedback = {
  title: string
  body: string
  button: string
}

export const FormSuccess = ({ success, resetForm }: { success: FormFeedback; resetForm: () => void }) => {
  return (
    <div className="px-5 pb-8 h-fit md:px-8 lg:px-0 mb:pb-0 xl:p-0 xl:w-full lg:self-center">
      <h3 className="h3 pb-5">{success.title}</h3>
      <p className="pb-10 pl-1 sm:text-balance sm:w-5/6 body-m lg:body-l">{success.body}</p>
      <Button onClick={resetForm} className="w-full sm:w-72">
        OK
      </Button>
    </div>
  )
}

export const FormError = ({ error, resetForm }: { error: FormFeedback; resetForm: () => void }) => {
  return (
    <div className="flex flex-col pt-8 pb-16 px-4 md:self-center">
      <h3 className="h3 pb-5">{error.title}</h3>
      <p className="text-lg pb-4 lg:pb-8 body-m md:w-4/5 lg:body-l">{error.body}</p>
      <Button className="w-full sm:w-72" onClick={resetForm}>
        {error.button}
      </Button>
    </div>
  )
}

export const FormLoading = () => {
  return (
    <div className="flex justify-center items-center py-24 lg:py-0">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-gray-900" />
    </div>
  )
}
