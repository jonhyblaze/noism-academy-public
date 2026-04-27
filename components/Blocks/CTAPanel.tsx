import Button from "@/components/UI/Button"

const CTAPanel = (text: { title: string; list: string[]; button: string }, link?: string) => (
  <>
    <h3 className="h3 my-4 text-center md:text-start">{text.title}</h3>
    <p className="subtitle lg:w-4/5 mb-10 "></p>
    <ul className="flex flex-col gap-10 pb-10 lg:w-11/12">
      {text.list.map((item, index) => (
        <li key={index} className="inline-flex items-start gap-6">
          <span className="italic-title text-black text-2xl">✓</span>
          <p className="body-m">{item}</p>
        </li>
      ))}
    </ul>
    <a href={link}>
      <Button variation="outline-black" className="w-full md:w-fit lg:w-64 md:ml-10">
        {text.button}
      </Button>
    </a>
  </>
)

export default CTAPanel
