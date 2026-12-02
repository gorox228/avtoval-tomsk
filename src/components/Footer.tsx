import { ExternalLink, MapPin, Phone, Settings } from 'lucide-react'
import { COMPANY_INFO } from '../data/defaults'
import type { ServiceItem } from '../types/site'
import { Logo } from './Logo'

interface FooterProps {
  services: ServiceItem[]
  onSelectService: (title: string) => void
  onOpenAdmin: () => void
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({
  services,
  onSelectService,
  onOpenAdmin,
}: FooterProps) {
  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#0A0B0D] pb-28 pt-12 text-zinc-400 sm:pt-14 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Центр автомобильного сервиса в&nbsp;Томске: ремонт, обслуживание,
              тюнинг и&nbsp;эвакуация автомобилей.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={COMPANY_INFO.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#181A20] px-3 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-[#E63935]/50 hover:text-white"
              >
                <span>Яндекс Карты</span>
                <ExternalLink className="h-3 w-3 text-[#E63935]" />
              </a>
              <a
                href={COMPANY_INFO.twoGisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#181A20] px-3 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-[#E63935]/50 hover:text-white"
              >
                <span>2ГИС</span>
                <ExternalLink className="h-3 w-3 text-[#E63935]" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Разделы
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Главная', href: '#home' },
                { label: 'Услуги', href: '#services' },
                { label: 'О компании', href: '#about' },
                { label: 'Наши работы', href: '#portfolio' },
                { label: 'Записаться', href: '#booking' },
                { label: 'Контакты', href: '#contacts' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#E63935]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick List */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Основные услуги
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="cursor-pointer text-left transition-colors hover:text-[#E63935]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Контакты
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-[#E63935]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E63935]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <p className="flex items-start gap-2.5 text-zinc-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E63935]" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="text-xs text-zinc-500">
                {COMPANY_INFO.scheduleWeekdays}, Вс — выходной
              </p>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#181A20] px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <Settings className="h-3.5 w-3.5 text-[#E63935]" />
                <span>Админ-панель сайта</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {CURRENT_YEAR} АВТОВАЛ — автосервис в Томске.</p>
          <p>Информация на сайте не является публичной офертой.</p>
        </div>
      </div>
    </footer>
  )
}
