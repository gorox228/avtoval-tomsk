import { ChevronRight, Clock, MapPin, Menu, Phone, Settings, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { COMPANY_INFO } from '../data/defaults'
import { Logo } from './Logo'

interface HeaderProps {
  onOpenAdmin: () => void
  onSelectBooking: () => void
  onMobileMenuChange?: (open: boolean) => void
}

const NAV_ITEMS = [
  { label: 'Главная', href: '#home', id: 'home' },
  { label: 'Услуги', href: '#services', id: 'services' },
  { label: 'О компании', href: '#about', id: 'about' },
  { label: 'Наши работы', href: '#portfolio', id: 'portfolio' },
  { label: 'Контакты', href: '#contacts', id: 'contacts' },
]

export function Header({
  onOpenAdmin,
  onSelectBooking,
  onMobileMenuChange,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  const updateMobileOpen = (next: boolean) => {
    setMobileOpen(next)
    onMobileMenuChange?.(next)
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const scrollPos = window.scrollY + 130
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id)
        if (section && section.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id)
          break
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        onMobileMenuChange?.(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen, onMobileMenuChange])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-white/10 bg-[#101114]/95 py-2.5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:py-3'
            : 'border-b border-white/5 bg-gradient-to-b from-[#101114]/92 to-[#101114]/40 py-3 backdrop-blur-md sm:py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Logo />

          {/* Desktop Nav */}
          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#E63935] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={COMPANY_INFO.phoneHref}
              className="group flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold text-white transition-colors hover:text-[#E63935]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#202329] text-[#E63935] transition-colors group-hover:border-[#E63935] group-hover:bg-[#E63935] group-hover:text-white">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="whitespace-nowrap tracking-wide">
                {COMPANY_INFO.phoneDisplay}
              </span>
            </a>

            <button
              type="button"
              onClick={onSelectBooking}
              className="btn-crimson cursor-pointer whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#E63935]/20"
            >
              Записаться на ремонт
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              title="Управление услугами, фото и заявками"
              aria-label="Открыть панель управления сайтом"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#202329]/80 text-zinc-400 transition-all hover:border-white/25 hover:bg-[#2B2F37] hover:text-white"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Controls (44x44 touch targets) */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label={`Позвонить ${COMPANY_INFO.phoneDisplay}`}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E63935]/45 bg-[#E63935]/15 text-[#E63935] active:scale-95"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => updateMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#202329] text-white active:scale-95"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer rendered as sibling of <header> so backdrop-filter never clips fixed positioning */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col bg-[#101114] pt-[68px] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Навигационное меню"
        >
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5">
            <nav
              className="flex flex-col gap-1.5"
              aria-label="Мобильная навигация"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => updateMobileOpen(false)}
                    className={`flex min-h-[50px] items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'border border-[#E63935]/35 bg-[#202329] text-white'
                        : 'border border-transparent bg-[#16181D] text-zinc-200 active:bg-[#202329]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`h-4 w-4 ${
                        isActive ? 'text-[#E63935]' : 'text-zinc-500'
                      }`}
                    />
                  </a>
                )
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  updateMobileOpen(false)
                  onSelectBooking()
                }}
                className="btn-crimson flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl px-4 py-3.5 text-base font-bold text-white"
              >
                Записаться на ремонт
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#202329] px-4 py-3.5 text-base font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-[#E63935]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  updateMobileOpen(false)
                  onOpenAdmin()
                }}
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#16181D] px-4 py-3 text-sm font-medium text-zinc-300 active:text-white"
              >
                <Settings className="h-4 w-4 text-[#E63935]" />
                <span>Управление услугами и фото</span>
              </button>

              <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#16181D] p-3.5 text-xs text-zinc-400">
                <p className="flex items-center gap-2 text-zinc-200">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E63935]" />
                  <span>{COMPANY_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#E63935]" />
                  <span>{COMPANY_INFO.scheduleWeekdays} • Вс — выходной</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
