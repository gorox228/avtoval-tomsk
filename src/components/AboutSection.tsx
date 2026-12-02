import { ArrowRight, Check } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

interface AboutSectionProps {
  onBookClick: () => void
}

const FOCUS_AREAS = [
  'Диагностика и ремонт бензиновых двигателей',
  'Ремонт подвески, автоэлектрики, стартеров и генераторов',
  'Тюнинг легковых автомобилей и подготовка внедорожников',
  'Шумоизоляция салона, автосвет и услуги эвакуатора',
]

export function AboutSection({ onBookClick }: AboutSectionProps) {
  const { ref, visible } = useReveal()

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/5 bg-[#0D0E11] py-16 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Copy Column */}
          <div className="lg:col-span-5">
            <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E63935]">
              <span className="h-[2px] w-7 bg-[#E63935]" />
              О компании
            </div>

            <h2 className="font-display text-3xl font-bold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              <span className="text-[#E63935]">АВТОВАЛ</span> — центр
              автомобильного сервиса в&nbsp;Томске
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-zinc-200 sm:mt-6 sm:text-lg">
              АВТОВАЛ — центр автомобильного сервиса, специализирующийся на
              ремонте, обслуживании, тюнинге и&nbsp;эвакуации автомобилей. Мы
              предлагаем комплексный подход к&nbsp;решению автомобильных задач:
              от ремонта отдельных узлов до модернизации автомобиля.
            </p>

            {/* Factual Scope Summary */}
            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 sm:mt-7 sm:space-y-3 sm:pt-7">
              {FOCUS_AREAS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#E63935]/15 text-[#E63935]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 sm:mt-8">
              <button
                type="button"
                onClick={onBookClick}
                className="btn-crimson group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto"
              >
                <span>Записаться на обслуживание</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Large Workshop Photo Column */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#202329] p-1.5 shadow-2xl shadow-black/60 sm:p-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <img
                  src="./images/about-workshop.jpg"
                  alt="Рабочая зона автосервиса — ремонт и обслуживание автомобилей"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#101114]/65 via-transparent to-transparent" />

                {/* Desktop Overlay Caption */}
                <div className="absolute bottom-4 left-4 right-4 hidden flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#101114]/82 px-4 py-3 backdrop-blur-md sm:flex">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E63935]">
                      Томск • Центр автосервиса
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      ул. Шевченко, 49Б, строение 7
                    </p>
                  </div>
                  <span className="rounded-lg border border-white/10 bg-[#202329] px-3 py-1.5 text-xs font-semibold text-zinc-200">
                    Ремонт • Тюнинг • Эвакуация
                  </span>
                </div>
              </div>

              {/* Mobile Clean Caption Below Image (keeps workshop photo unobstructed) */}
              <div className="flex flex-col gap-1.5 px-3 py-3 sm:hidden">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E63935]">
                  Томск • Центр автосервиса
                </p>
                <p className="text-sm font-semibold text-white">
                  ул. Шевченко, 49Б, строение 7
                </p>
                <p className="text-xs text-zinc-400">
                  Ремонт • Тюнинг • Эвакуация автомобилей
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
