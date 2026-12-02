import { ArrowUpRight, CheckCircle2, Phone, X } from 'lucide-react'
import { useState } from 'react'
import { COMPANY_INFO } from '../data/defaults'
import { useReveal } from '../hooks/useReveal'
import type { ServiceItem } from '../types/site'

interface ServicesSectionProps {
  services: ServiceItem[]
  onSelectService: (serviceTitle: string) => void
}

export function ServicesSection({
  services,
  onSelectService,
}: ServicesSectionProps) {
  const { ref, visible } = useReveal()
  const [activeService, setActiveService] = useState<ServiceItem | null>(null)

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/5 bg-[#101114] py-16 sm:py-24 lg:py-28"
    >
      <div className="bg-automotive-grid pointer-events-none absolute inset-0 opacity-60" />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E63935]">
              <span className="h-[2px] w-7 bg-[#E63935]" />
              Направления работы
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Услуги автосервиса <span className="text-[#E63935]">АВТОВАЛ</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Выполняем диагностику, ремонт основных узлов, модернизацию и
            эвакуацию автомобилей в&nbsp;Томске. Выберите нужное направление, чтобы
            узнать подробности или оставить заявку.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#202329] transition-all duration-300 hover:-translate-y-1 hover:border-[#E63935]/50 hover:shadow-2xl hover:shadow-black/60"
            >
              {/* Top Accent Bar */}
              <div className="absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-[#E63935] transition-transform duration-300 group-hover:scale-x-100" />

              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-[#16181D] sm:h-56">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202329] via-[#101114]/35 to-transparent" />

                {/* Number & Tag */}
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2 sm:left-4 sm:top-4">
                  <span className="rounded-md border border-white/15 bg-[#101114]/82 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-200 backdrop-blur-md">
                    {service.tag}
                  </span>
                </div>
                <span className="font-display absolute right-3.5 top-2.5 text-2xl font-bold text-white/20 transition-colors group-hover:text-[#E63935]/60 sm:right-4 sm:top-3">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-[22px] font-semibold uppercase leading-snug tracking-wide text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:mt-3">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="mt-5 flex items-center gap-2.5 border-t border-white/10 pt-4 sm:mt-6 sm:gap-3 sm:pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="btn-crimson flex min-h-[44px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white sm:rounded-lg sm:px-4"
                  >
                    Оставить заявку
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-white/15 bg-[#101114]/65 px-3.5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/35 hover:bg-[#101114] hover:text-white sm:rounded-lg"
                  >
                    <span>Подробнее</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E63935]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal (bottom-sheet on mobile, centered modal on sm+) */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/82 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveService(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border-t border-white/15 bg-[#181A20] shadow-2xl sm:rounded-2xl sm:border"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Handle */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-white/20" />
            </div>

            <div className="relative mt-2 h-48 w-full overflow-hidden sm:mt-0 sm:h-60">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181A20] via-[#101114]/45 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Закрыть окно услуги"
                className="absolute right-3.5 top-3.5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#101114]/85 text-white transition-colors hover:border-[#E63935] hover:bg-[#E63935]"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="absolute bottom-3.5 left-5 rounded-md bg-[#E63935] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white sm:bottom-4 sm:left-6">
                {activeService.tag}
              </span>
            </div>

            <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-8">
              <h3
                id="service-modal-title"
                className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl"
              >
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-base">
                {activeService.shortDescription}
              </p>

              {activeService.details.length > 0 && (
                <div className="mt-5 sm:mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                    Основные направления работ
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeService.details.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200 sm:gap-3"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E63935]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:mt-8 sm:flex-row sm:pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title
                    setActiveService(null)
                    onSelectService(title)
                  }}
                  className="btn-crimson min-h-[48px] flex-1 cursor-pointer rounded-xl px-6 py-3.5 text-sm font-bold text-white"
                >
                  Записаться на эту услугу
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#202329] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-[#2B2F37]"
                >
                  <Phone className="h-4 w-4 text-[#E63935]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
