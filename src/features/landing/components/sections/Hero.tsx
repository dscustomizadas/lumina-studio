import Container from '../../../../components/ui/Container'

function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[#F5F1E9] font-sans text-[#191919]"
    >
      <Container className="grid min-h-[calc(100svh-5rem)] min-w-0 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10 lg:py-24">
        <div className="min-w-0">
          <p className="mb-6 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 text-[0.6875rem] font-semibold tracking-[0.12em] text-[#4B55D9] sm:text-sm">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full bg-[#D7E879]"
            />
            <span className="min-w-0">ESTÚDIO CRIATIVO INDEPENDENTE</span>
          </p>

          <h1
            id="hero-heading"
            className="max-w-[13ch] font-display text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[#191919]"
          >
            Ideias fortes merecem uma presença à altura.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#191919] sm:text-xl">
            Estratégia, identidade visual e experiências digitais para marcas
            que querem comunicar com clareza, personalidade e intenção.
          </p>

          <div className="mt-9 flex flex-col gap-3 min-[480px]:flex-row">
            <a
              href="#contato"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#FF5B4D] px-6 py-3 text-center font-semibold text-[#191919] transition-[filter] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191919]"
            >
              Vamos conversar
            </a>
            <a
              href="#portfolio"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#191919] px-6 py-3 text-center font-semibold text-[#191919] transition-colors hover:bg-[#191919] hover:text-[#F5F1E9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191919]"
            >
              Explorar projetos
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto w-full min-w-0 max-w-[36rem]"
        >
          <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl bg-[#191919] sm:aspect-[4/3]">
            <div className="absolute -left-[6%] top-[12%] aspect-square w-[72%] rounded-full bg-[#FF5B4D]" />
            <div className="absolute -right-[4%] top-[17%] h-[59%] w-[43%] rotate-6 rounded-[2rem] bg-[#4B55D9]" />
            <div className="absolute bottom-[8%] left-[31%] aspect-square w-[29%] -rotate-12 rounded-full bg-[#D7E879]" />
            <div className="absolute left-[10%] top-[10%] h-[80%] w-px bg-[#F5F1E9]/70" />
            <div className="absolute bottom-[12%] right-[12%] h-px w-[31%] bg-[#F5F1E9]/70" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
