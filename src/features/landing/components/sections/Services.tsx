import Card from '../../../../components/ui/Card'
import Container from '../../../../components/ui/Container'
import { services } from '../../content/services'

function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="services-heading"
      className="bg-[#F5F1E9] py-20 font-sans text-[#191919] sm:py-28 lg:py-32"
    >
      <Container>
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#4B55D9]">
            SERVIÇOS
          </p>
          <h2
            id="services-heading"
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-[#191919] sm:text-5xl"
          >
            O que podemos criar juntos
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {services.map((service) => (
            <li key={service.number} className="h-full">
              <Card className="h-full !border-[#191919] !bg-[#191919] !text-[#F5F1E9] motion-safe:transition-shadow motion-safe:duration-200 hover:shadow-md motion-reduce:transition-none">
                <div className="flex h-full flex-col">
                  <span
                    aria-hidden="true"
                    className="font-display text-sm font-semibold tracking-[0.12em] text-[#D7E879]"
                  >
                    {service.number}
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-semibold leading-snug text-[#F5F1E9] sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-4 leading-relaxed text-[#F5F1E9]">
                    {service.description}
                  </p>
                  <div className="mt-6 border-t border-[#F5F1E9]/20 pt-4">
                    <p className="text-sm font-semibold text-[#FF5B4D]">
                      Como contribui
                    </p>
                    <p className="mt-2 leading-relaxed text-[#F5F1E9]">
                      {service.benefit}
                    </p>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default Services
