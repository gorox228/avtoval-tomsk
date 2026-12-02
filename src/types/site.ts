export type PortfolioCategory =
  | 'Ремонт автомобилей'
  | 'Ремонт двигателей'
  | 'Ремонт подвески'
  | 'Тюнинг'
  | 'Внедорожники'
  | 'Автоэлектрика'

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Ремонт автомобилей',
  'Ремонт двигателей',
  'Ремонт подвески',
  'Тюнинг',
  'Внедорожники',
  'Автоэлектрика',
]

export interface ServiceItem {
  id: string
  title: string
  shortDescription: string
  details: string[]
  image: string
  tag: string
}

export interface PortfolioItem {
  id: string
  title: string
  category: PortfolioCategory
  description: string
  image: string
  vehicle?: string
  /** True for illustrative/placeholder photography; false when company uploads real workshop photos */
  isDemo: boolean
  createdAt: string
}

export interface IntegrationSettings {
  telegramBotToken: string
  telegramChatId: string
  webhookUrl: string
  contactEmail: string
}

export interface BookingPayload {
  id: string
  name: string
  phone: string
  car: string
  service: string
  description: string
  createdAt: string
  deliveryStatus: 'sent_telegram' | 'sent_webhook' | 'unconfigured_draft' | 'failed'
  deliveryNote?: string
}

export interface CompanyInfo {
  name: string
  city: string
  address: string
  phoneDisplay: string
  phoneHref: string
  scheduleWeekdays: string
  scheduleSunday: string
  scheduleNote: string
  coordinates: {
    lat: number
    lng: number
  }
  twoGisUrl: string
  yandexMapsUrl: string
  yandexRouteUrl: string
}
