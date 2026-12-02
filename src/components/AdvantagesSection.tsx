import {
  Layers,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Wrench,
} from 'lucide-react'
import { ADVANTAGES } from '../data/defaults'
import { useReveal } from '../hooks/useReveal'

const ICON_MAP = {
  wrench: Wrench,
  layers: Layers,
  'shield-check': ShieldCheck,
  truck: Truck,
  sliders: SlidersHorizontal,
  'map-pin': MapPin,
} as const

export function AdvantagesSection() {
  const { ref, visible } = useReveal()

  return (
    <section
      id="advantages"
      className="relative overflow-hidden border-t border-white/5 bg-[#0D0E11] py-16 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 max-w-full rounded-full bg-[#E63935]/8 blur-[120px] sm:h-80 sm:w-80" />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mb-10 max-w-2xl sm:mb-14">
          <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E63935]">
            <span className="h-[2px] w-7 bg-[#E63935]" />
            Преимущества сервиса
          </div>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
            Почему выбирают <span className="text-[#E63935]">АВТОВАЛ</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            Сосредотачиваемся на качестве технических работ, понятной коммуникации
            и&nbsp;удобстве обслуживания автомобиля в&nbsp;одном центре.
          </p>
        </div>

        {/* 6 Advantage Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#202329]/85 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#E63935]/45 hover:bg-[#202329] sm:p-7"
              >
                {/* Corner accent */}
                <span className="font-display pointer-events-none absolute right-4 top-3 text-3xl font-bold text-white/[0.05] transition-colors group-hover:text-[#E63935]/15 sm:right-5 sm:top-4 sm:text-4xl">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="flex items-start gap-4 sm:block">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E63935]/30 bg-[#E63935]/12 text-[#E63935] transition-all duration-300 group-hover:bg-[#E63935] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#E63935]/30 sm:mb-5 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display pr-7 text-lg font-semibold uppercase leading-snug tracking-wide text-white sm:pr-0 sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:mt-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 hidden h-[2px] w-10 bg-white/10 transition-all duration-300 group-hover:w-16 group-hover:bg-[#E63935] sm:mt-5 sm:block" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
