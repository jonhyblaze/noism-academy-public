import { SEOHead } from "@/components/SEO/SEOHead"
import routes from "@/data/routes"
import { en as text } from "@/data/terms-and-conditions"
import { cn } from "@/lib/utils"
import type { NextPage } from "next"

const TermsPage: NextPage = () => {
  return (
    <>
      <SEOHead
        title="Terms And Conditions"
        description="Our official terms of service and conditions. Learn about your rights and responsibilities when using this website."
        url={routes.terms}
        type="website"
      />
      <main className="flex flex-col px-5 py-8 md:py-12 md:px-8 lg:py-16 lg:px-12 xl:px-30 xl:py-20 max-w-screen-3xl 3xl:mx-auto">
        <header className="pb-10 lg:pb-16">
          <h1 className="h2 pb-4">{text.header.title}</h1>
          <p className="body-l">{text.header.label}</p>
        </header>
        {text.body.map((chapter) => {
          return (
            <section key={chapter.title} className="mb-10 lg:w-5/6 2xl:w-2/3">
              <h4 className="h4 pb-4">{chapter.title}</h4>
              <article className="flex flex-col gap-4">
                {chapter.header && (
                  <ul>
                    {chapter.header.map((paragraph, index) => (
                      <p
                        key={chapter.title + paragraph}
                        className={cn("body-l", index !== chapter.header.length - 1 && "pb-4")}>
                        {paragraph}
                      </p>
                    ))}
                  </ul>
                )}
                {chapter.ul && (
                  <ul className="flex flex-col gap-4 list-square ml-7 md:ml-10 ">
                    {chapter.ul.map((item) => (
                      <li key={chapter.title + item} className="body-l">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {chapter.ol && (
                  <ol className="flex flex-col gap-4">
                    {chapter.ol.map((item) => (
                      <li key={chapter.title + item} className="body-l">
                        <p>{item[0]}</p>
                        <p>{item[1]}</p>
                      </li>
                    ))}
                  </ol>
                )}

                {chapter.footer && (
                  <ul>
                    {chapter.footer.map((item, index) => (
                      <li
                        key={item + chapter.title}
                        className={cn("body-l", index !== chapter.footer.length - 1 && "pb-4")}>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </section>
          )
        })}

        <footer className="flex flex-col w-full justify-between body-l pt-6 md:gap-2 md:flex-row lg:pt-16">
          <div>
            <p>{text.footer.name}</p>
            <p>{text.footer.address}</p>
            <a href={`mailto:${text.footer.email}`} className="underline">
              {text.footer.email}
            </a>
          </div>
          <aside className="md:self-end">
            <p>{text.footer.copyright}</p>
          </aside>
        </footer>
      </main>
    </>
  )
}

export default TermsPage
