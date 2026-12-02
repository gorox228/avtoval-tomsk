import {
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react'
import { useState } from 'react'
import { COMPANY_INFO } from '../data/defaults'
import { useReveal } from '../hooks/useReveal'

export function ContactsSection() {
  const { ref, visible } = useReveal()
  const [mapProvider, setMapProvider] = useState<'yandex' | 'osm'>('yandex')

  const { lat, lng } = COMPANY_INFO.coordinates
  const yandexEmbedUrl = `https://yandex.ru/map-widget/v1/?ll=${lng}%2C${lat}&z=16&pt=${lng}%2C${lat}%2Cpm2rdl&l=map`
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.008}%2C${lat - 0.004}%2C${lng + 0.008}%2C${lat + 0.004}&layer=mapnik&marker=${lat}%2C${lng}`

  return (
    <section
      id="contacts"
      className="relative overflow-hidden border-t border-white/5 bg-[#0D0E11] py-16 sm:py-24 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end md:gap-6">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E63935]">
              <span className="h-[2px] w-7 bg-[#E63935]" />
              Как нас найти
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ждём вас в <span className="text-[#E63935]">АВТОВАЛ</span>
            </h2>
          </div>

          {/* Mobile: full-width primary route button + 2-column map links; sm+: inline row */}
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            <a
              href={COMPANY_INFO.yandexRouteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-crimson col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
            >
              <Navigation className="h-4 w-4" />
              <span>Построить маршрут</span>
            </a>
            <a
              href={COMPANY_INFO.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#202329] px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/30 hover:bg-[#2B2F37]"
            >
              <span>Яндекс Карты</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#E63935]" />
            </a>
            <a
              href={COMPANY_INFO.twoGisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#202329] px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/30 hover:bg-[#2B2F37]"
            >
              <span>2ГИС</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#E63935]" />
            </a>
          </div>
        </div>

        {/* Contact Info + Interactive Map */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          {/* Contact Cards Column */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#202329] p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E63935]">
                Автосервис в Томске
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl">
                {COMPANY_INFO.name}
              </h3>

              <div className="mt-5 space-y-4 border-t border-white/10 pt-5 sm:mt-6 sm:space-y-5 sm:pt-6">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101114] text-[#E63935] sm:h-11 sm:w-11">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
                      Адрес
                    </p>
                    <p className="mt-1 text-[15px] font-semibold text-white sm:text-base">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101114] text-[#E63935] sm:h-11 sm:w-11">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
                      Телефон
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-display mt-1 inline-block text-2xl font-bold tracking-wide text-white transition-colors hover:text-[#E63935]"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Нажмите на номер для звонка
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101114] text-[#E63935] sm:h-11 sm:w-11">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">
                      График работы
                    </p>
                    <p className="mt-1 text-[15px] font-semibold text-white sm:text-base">
                      Понедельник — суббота: 09:00–20:00
                    </p>
                    <p className="text-sm font-medium text-zinc-300">
                      {COMPANY_INFO.scheduleSunday}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                      {COMPANY_INFO.scheduleNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Map Provider Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#181A20] px-4 py-3.5 text-xs text-zinc-400 sm:px-5 sm:py-4">
              <span>56.467917, 84.995443</span>
              <div className="inline-flex rounded-lg border border-white/10 bg-[#101114] p-0.5">
                <button
                  type="button"
                  onClick={() => setMapProvider('yandex')}
                  className={`min-h-[34px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    mapProvider === 'yandex'
                      ? 'bg-[#E63935] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Яндекс Карта
                </button>
                <button
                  type="button"
                  onClick={() => setMapProvider('osm')}
                  className={`min-h-[34px] cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    mapProvider === 'osm'
                      ? 'bg-[#E63935] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  OpenStreetMap
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#202329] p-1.5 shadow-2xl shadow-black/50 lg:col-span-7">
            <div className="relative h-[300px] w-full overflow-hidden rounded-xl bg-[#14161B] sm:h-[420px] lg:h-full lg:min-h-[450px]">
              <iframe
                key={mapProvider}
                title="Карта расположения автосервиса АВТОВАЛ в Томске"
                src={mapProvider === 'yandex' ? yandexEmbedUrl : osmEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
