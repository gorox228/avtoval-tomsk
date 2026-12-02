import { Expand, Info, Plus, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem,
} from '../types/site'

interface PortfolioSectionProps {
  items: PortfolioItem[]
  onOpenAdminPortfolio: () => void
}

export function PortfolioSection({
  items,
  onOpenAdminPortfolio,
}: PortfolioSectionProps) {
  const { ref, visible } = useReveal()
  const [selectedCategory, setSelectedCategory] = useState<
    'Все' | PortfolioCategory
  >('Все')
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null)

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Все') return items
    return items.filter((item) => item.category === selectedCategory)
  }, [items, selectedCategory])

  const hasDemoItems = useMemo(
    () => items.some((item) => item.isDemo),
    [items],
  )

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-white/5 bg-[#101114] py-16 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Header Row */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-10 lg:flex-row lg:items-end lg:gap-6">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E63935]">
              <span className="h-[2px] w-7 bg-[#E63935]" />
              Автомобильное портфолио
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Наши работы
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:mt-3 sm:text-base">
              Галерея направлений ремонта, обслуживания, автоэлектрики и
              тюнинга. Новые фотографии выполненных проектов добавляются через
              административную панель сайта.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdminPortfolio}
            className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#202329] px-4 py-3 text-sm font-semibold text-white transition-all hover:border-[#E63935]/60 hover:bg-[#2B2F37] sm:w-auto lg:self-auto"
          >
            <Plus className="h-4 w-4 text-[#E63935]" />
            <span>Добавить фото работы</span>
          </button>
        </div>

        {/* Honest Disclosure Banner for Demo Images */}
        {hasDemoItems && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-xs leading-relaxed text-zinc-300 sm:mb-8 sm:py-3.5 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <p>
              <span className="font-semibold text-amber-200">
                Демонстрационные материалы:
              </span>{' '}
              карточки с пометкой «Демо-пример» используют иллюстративные
              фотографии для показа оформления галереи и не выдаются за реальные
              выполненные работы компании. Вы можете заменить их реальными фото
              мастерской в&nbsp;
              <button
                type="button"
                onClick={onOpenAdminPortfolio}
                className="cursor-pointer font-semibold text-white underline decoration-[#E63935] underline-offset-4 hover:text-[#E63935]"
              >
                панели администратора
              </button>
              .
            </p>
          </div>
        )}

        {/* Category Filter Tabs: horizontal swipe strip on mobile, wrapped row on sm+ */}
        <div
          className="no-scrollbar -mx-4 mb-7 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label="Категории портфолио"
        >
          {(['Все', ...PORTFOLIO_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat
            const count =
              cat === 'Все'
                ? items.length
                : items.filter((i) => i.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 sm:px-4 sm:py-2.5 ${
                  active
                    ? 'bg-[#E63935] text-white shadow-lg shadow-[#E63935]/25'
                    : 'border border-white/10 bg-[#202329] text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                    active
                      ? 'bg-black/25 text-white'
                      : 'bg-[#101114] text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#202329]/40 px-6 py-14 text-center">
            <p className="text-base font-semibold text-white">
              В категории «{selectedCategory}» пока нет фотографий
            </p>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Загрузите реальные фотографии выполненных работ через панель
              управления.
            </p>
            <button
              type="button"
              onClick={onOpenAdminPortfolio}
              className="btn-crimson mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Загрузить первую работу
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#202329] transition-all duration-300 hover:-translate-y-1 hover:border-[#E63935]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#14161A] sm:aspect-[16/11]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/25 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                  {/* Badges */}
                  <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center justify-between gap-1.5 sm:left-3.5 sm:right-3.5 sm:top-3.5">
                    <span className="rounded-md bg-[#101114]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-zinc-100 backdrop-blur-md sm:text-[11px]">
                      {item.category}
                    </span>
                    {item.isDemo ? (
                      <span className="rounded-md border border-amber-400/40 bg-amber-500/20 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-amber-200 backdrop-blur-md sm:px-2.5 sm:text-[11px]">
                        Демо-пример
                      </span>
                    ) : (
                      <span className="rounded-md border border-emerald-400/35 bg-emerald-500/20 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-emerald-200 backdrop-blur-md sm:px-2.5 sm:text-[11px]">
                        Работа сервиса
                      </span>
                    )}
                  </div>

                  {/* Zoom Indicator */}
                  <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#101114]/80 text-white opacity-90 transition-all duration-200 sm:opacity-0 sm:group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  {item.vehicle && (
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E63935] sm:text-xs">
                      {item.vehicle}
                    </p>
                  )}
                  <h3 className="font-display mt-1 text-lg font-semibold uppercase leading-snug tracking-wide text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-400 sm:mt-2">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal (bottom-sheet on mobile, centered on sm+) */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/88 p-0 backdrop-blur-md sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border-t border-white/15 bg-[#181A20] shadow-2xl sm:rounded-2xl sm:border"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Закрыть просмотр"
              className="absolute right-3.5 top-3.5 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#101114]/85 text-white hover:bg-[#E63935]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[55dvh] overflow-hidden bg-black sm:max-h-[62vh]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="h-full max-h-[55dvh] w-full object-contain sm:max-h-[62vh]"
              />
            </div>

            <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#E63935] px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">
                  {lightboxItem.category}
                </span>
                {lightboxItem.isDemo && (
                  <span className="rounded-md border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-200">
                    Демонстрационное изображение (не реальное фото сервиса)
                  </span>
                )}
              </div>
              <h3 className="font-display mt-3 text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
