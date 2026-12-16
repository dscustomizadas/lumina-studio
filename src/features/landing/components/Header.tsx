import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Container from '../../../components/ui/Container'

const navigationLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#portfolio' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const desktopBreakpoint = window.matchMedia('(min-width: 64rem)')

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    desktopBreakpoint.addEventListener('change', handleBreakpointChange)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      desktopBreakpoint.removeEventListener('change', handleBreakpointChange)
    }
  }, [isMenuOpen])

  function handleNavigation() {
    if (isMenuOpen) setIsMenuOpen(false)
  }

  return (
    <header
      id="top"
      className="sticky top-0 z-50 w-full border-b border-[#191919]/10 bg-[#F5F1E9]/95 backdrop-blur"
    >
      <Container className="flex min-h-20 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={handleNavigation}
          className="shrink-0 text-xl font-semibold tracking-tight text-[#191919] transition-colors duration-200 hover:text-[#4B55D9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B55D9] motion-reduce:transition-none"
          aria-label="Lumina Studio — início"
        >
          Lumina <span className="font-normal">Studio</span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {navigationLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={handleNavigation}
              className="text-sm font-medium text-[#191919] transition-colors duration-200 hover:text-[#4B55D9] active:text-[#4B55D9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B55D9] motion-reduce:transition-none"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          onClick={handleNavigation}
          className="hidden min-h-12 items-center justify-center rounded-lg bg-[#FF5B4D] px-5 py-3 font-semibold text-[#191919] transition-[filter] duration-150 hover:brightness-95 active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B55D9] motion-reduce:transition-none lg:inline-flex"
        >
          Vamos conversar
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-12 items-center justify-center rounded-lg text-[#191919] transition-colors duration-150 hover:bg-[#191919]/5 active:bg-[#191919]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B55D9] motion-reduce:transition-none lg:hidden"
          aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={22} />
          ) : (
            <Menu aria-hidden="true" size={22} />
          )}
        </button>
      </Container>

      <nav
        id="mobile-navigation"
        aria-label="Navegação principal em dispositivos móveis"
        hidden={!isMenuOpen}
        className="border-t border-[#191919]/10 bg-[#F5F1E9] lg:hidden"
      >
        <Container className="flex flex-col gap-1 py-4">
          {navigationLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={handleNavigation}
              className="rounded-lg px-3 py-3 font-medium text-[#191919] transition-colors duration-150 hover:bg-[#191919]/5 active:bg-[#191919]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B55D9] motion-reduce:transition-none"
            >
              {label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={handleNavigation}
            className="mt-2 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#FF5B4D] px-5 py-3 font-semibold text-[#191919] transition-[filter] duration-150 hover:brightness-95 active:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B55D9] motion-reduce:transition-none"
          >
            Vamos conversar
          </a>
        </Container>
      </nav>
    </header>
  )
}

export default Header
