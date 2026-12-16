import Card from '../../../../components/ui/Card'
import Container from '../../../../components/ui/Container'
import { portfolioProjects } from '../../content/portfolio'

type PortfolioProject = (typeof portfolioProjects)[number]

function ProjectPreview({ project }: { project: PortfolioProject }) {
  return (
    <div
      role="img"
      aria-label={project.previewDescription}
      className={`relative aspect-[4/3] overflow-hidden rounded-xl ${
        project.artwork === 'vibrant' ? 'bg-[#191919]' : 'bg-[#E8D8C0]'
      }`}
    >
      <div aria-hidden="true" className="absolute inset-0">
        {project.artwork === 'organic' && (
          <>
            <div className="absolute -left-[8%] top-[10%] aspect-square w-[66%] rounded-[48%_52%_58%_42%] bg-[#8A6247]" />
            <div className="absolute left-[26%] top-[19%] aspect-square w-[43%] rotate-12 rounded-[42%_58%_36%_64%] bg-[#F5F1E9]" />
            <div className="absolute bottom-[8%] right-[8%] aspect-square w-[31%] rounded-full bg-[#B87955]" />
            <div className="absolute right-[13%] top-[12%] h-[7%] w-[24%] rounded-full bg-[#514638]" />
          </>
        )}

        {project.artwork === 'editorial' && (
          <>
            <div className="absolute inset-[9%] border border-[#624737]/50" />
            <div className="absolute left-[16%] top-[17%] font-display text-[clamp(1.5rem,5vw,3.5rem)] font-semibold tracking-[-0.06em] text-[#3C2B22]">
              NOMA
            </div>
            <div className="absolute left-[17%] top-[43%] h-px w-[65%] bg-[#624737]" />
            <div className="absolute bottom-[14%] left-[17%] h-[24%] w-[28%] rounded-t-full bg-[#A66C4C]" />
            <div className="absolute bottom-[14%] right-[17%] h-[24%] w-[28%] rounded-t-full bg-[#D0AD7C]" />
          </>
        )}

        {project.artwork === 'vibrant' && (
          <>
            <div className="absolute -left-[12%] top-[15%] aspect-square w-[58%] rotate-12 rounded-full bg-[#FF5B4D]" />
            <div className="absolute right-[8%] top-[7%] h-[66%] w-[42%] -rotate-6 rounded-[45%_10%_45%_10%] bg-[#4B55D9]" />
            <div className="absolute bottom-[8%] left-[36%] h-[30%] w-[48%] rotate-6 bg-[#D7E879]" />
            <div className="absolute left-[12%] top-[43%] font-display text-[clamp(1.25rem,4vw,2.5rem)] font-bold tracking-[-0.06em] text-[#191919]">
              RITMO
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function Portfolio() {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-[#F5F1E9] py-20 font-sans text-[#191919] sm:py-28 lg:py-32"
    >
      <Container>
        <div className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#4B55D9]">
            PORTFÓLIO
          </p>
          <h2
            id="portfolio-heading"
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-[#191919] sm:text-5xl"
          >
            Ideias em forma de projeto
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#191919]">
            Uma seleção conceitual de exercícios criativos desenvolvidos para
            demonstrar abordagens, linguagens e possibilidades visuais.
          </p>
        </div>

        <p className="mb-8 border-l-2 border-[#FF5B4D] pl-4 text-base font-semibold leading-relaxed text-[#191919] sm:text-lg">
          Projetos conceituais fictícios — criados exclusivamente para
          demonstração, sem vínculo com clientes reais.
        </p>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {portfolioProjects.map((project) => (
            <li key={project.name} className="h-full">
              <Card className="h-full !bg-[#F5F1E9] motion-safe:transition-shadow motion-safe:duration-200 hover:shadow-md motion-reduce:transition-none">
                <article>
                  <ProjectPreview project={project} />
                  <p className="mt-6 text-sm font-semibold tracking-[0.1em] text-[#4B55D9]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#191919]">
                    {project.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#191919]">
                    {project.description}
                  </p>
                </article>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default Portfolio
