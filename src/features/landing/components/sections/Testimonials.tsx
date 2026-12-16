import Card from '../../../../components/ui/Card'
import Container from '../../../../components/ui/Container'
import { testimonialContent } from '../../content/testimonials'

function Testimonials() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="bg-[#191919] py-20 font-sans text-[#F5F1E9] sm:py-28 lg:py-32"
    >
      <Container>
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#D7E879]">
            DEPOIMENTOS
          </p>
          <h2
            id="testimonials-heading"
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-[#F5F1E9] sm:text-5xl"
          >
            O valor de uma boa parceria
          </h2>
        </div>

        <p className="mb-8 border-l-2 border-[#FF5B4D] pl-4 text-base font-semibold leading-relaxed text-[#F5F1E9] sm:text-lg">
          {testimonialContent.notice}
        </p>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonialContent.profiles.map((profile) => (
            <li key={profile}>
              <Card className="h-full !bg-[#F5F1E9] !text-[#191919]">
                <figure className="flex h-full flex-col">
                  <blockquote className="flex-1 font-display text-xl leading-relaxed text-[#191919] sm:text-2xl">
                    “{testimonialContent.quote}”
                  </blockquote>
                  <figcaption className="mt-8 border-t border-[#191919]/15 pt-4 text-sm font-semibold text-[#4B55D9]">
                    {profile}
                  </figcaption>
                </figure>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default Testimonials
