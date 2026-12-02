import { ArrowRight, Clock, MapPin, Phone, Truck } from 'lucide-react'
import { COMPANY_INFO } from '../data/defaults'

interface HeroSectionProps {
  onBookClick: () => void
  onEvacuatorClick: () => void
}

export function HeroSection({ onBookClick, onEvacuatorClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#101114] pt-[68px] sm:pt-24"
    >
      {/* Background Photography with Balanced Mobile & Desktop Vignette */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="./images/hero-garage.jpg"
          alt="Автомобиль в современном автосервисе АВТОВАЛ в Томске"
          className="h-full w-full scale-[1.02] object-cover object-[64%_center] sm:object-center"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101114]/88 via-[#101114]/65 to-[#101114] sm:bg-gradient-to-r sm:from-[#101114] sm:via-[#101114]/82 sm:to-[#101114]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-[#101114]/55" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#E63935]/12 blur-[110px] sm:h-96 sm:w-96" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          {/* Location & Status Eyebrow */}
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-[#101114]/78 px-3.5 py-1.5 backdrop-blur-md sm:mb-6 sm:gap-2.5 sm:px-4">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E63935] shadow-[0_0_10px_#E63935]" />
            <span className="truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-200 sm:text-xs sm:tracking-[0.18em]">
              Томск • ул. Шевченко, 49Б, стр. 7
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-display text-[32px] font-bold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]">
            <span className="text-[#E63935]">АВТОВАЛ</span> — профессиональный
            подход к&nbsp;вашему автомобилю
          </h1>

          {/* Red Architectural Accent Divider */}
          <div className="my-4 flex items-center gap-3 sm:my-6">
            <span className="h-[3px] w-14 bg-[#E63935] sm:w-16" />
            <span className="h-px w-20 bg-white/20 sm:w-24" />
          </div>

          {/* Subtitle */}
          <p className="max-w-2xl text-[15px] leading-relaxed text-zinc-200 sm:text-lg md:text-xl">
            Ремонт, обслуживание, тюнинг и&nbsp;эвакуация автомобилей в&nbsp;Томске.
            Помогаем вашему автомобилю оставаться в&nbsp;отличной форме.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="btn-crimson group inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-[#E63935]/25 sm:px-7 sm:py-4"
            >
              <span>Записаться на ремонт</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-[#202329]/80 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:bg-[#2B2F37] sm:px-7 sm:py-4"
            >
              <Phone className="h-4 w-4 text-[#E63935] transition-transform group-hover:scale-110" />
              <span>Позвонить нам</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Fact Strip (compact on mobile, 3 columns on md+) */}
      <div className="relative z-10 border-t border-white/10 bg-[#101114]/88 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          <a
            href="#contacts"
            className="group flex items-center gap-3.5 py-3.5 transition-colors hover:bg-white/[0.02] sm:gap-4 sm:py-4 md:pr-6"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202329] text-[#E63935] sm:h-11 sm:w-11">
              <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Адрес автосервиса
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold text-white transition-colors group-hover:text-[#E63935]">
                {COMPANY_INFO.address}
              </p>
            </div>
          </a>

          <div className="flex items-center gap-3.5 py-3.5 sm:gap-4 sm:py-4 md:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202329] text-[#E63935] sm:h-11 sm:w-11">
              <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Режим работы
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {COMPANY_INFO.scheduleWeekdays} • Вс — выходной
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEvacuatorClick}
            className="group flex cursor-pointer items-center gap-3.5 py-3.5 text-left transition-colors hover:bg-white/[0.02] sm:gap-4 sm:py-4 md:pl-6"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E63935]/30 bg-[#E63935]/15 text-[#E63935] transition-colors group-hover:bg-[#E63935] group-hover:text-white sm:h-11 sm:w-11">
              <Truck className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Помощь на дороге
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-[#E63935]">
                <span>Заказать эвакуатор в Томске</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
