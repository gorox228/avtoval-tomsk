import { useCallback, useEffect, useState } from 'react'
import {
  DEFAULT_INTEGRATIONS,
  DEFAULT_PORTFOLIO,
  DEFAULT_SERVICES,
} from '../data/defaults'
import type {
  BookingPayload,
  IntegrationSettings,
  PortfolioItem,
  ServiceItem,
} from '../types/site'

const STORAGE_KEYS = {
  services: 'avtoval_services_v1',
  portfolio: 'avtoval_portfolio_v1',
  integrations: 'avtoval_integrations_v1',
  bookings: 'avtoval_bookings_v1',
} as const

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as T
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function normalizeLocalImage<T extends { image: string }>(items: T[]): T[] {
  return items.map((item) =>
    item.image.startsWith('/images/')
      ? { ...item, image: `.${item.image}` }
      : item,
  )
}

export function useSiteStore() {
  const [services, setServices] = useState<ServiceItem[]>(() =>
    normalizeLocalImage(loadFromStorage(STORAGE_KEYS.services, DEFAULT_SERVICES)),
  )
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() =>
    normalizeLocalImage(loadFromStorage(STORAGE_KEYS.portfolio, DEFAULT_PORTFOLIO)),
  )
  const [integrations, setIntegrations] = useState<IntegrationSettings>(() => {
    const saved = loadFromStorage<Partial<IntegrationSettings>>(
      STORAGE_KEYS.integrations,
      {},
    )
    return {
      telegramBotToken: saved.telegramBotToken ?? DEFAULT_INTEGRATIONS.telegramBotToken,
      telegramChatId: saved.telegramChatId ?? DEFAULT_INTEGRATIONS.telegramChatId,
      webhookUrl: saved.webhookUrl ?? DEFAULT_INTEGRATIONS.webhookUrl,
      contactEmail: saved.contactEmail ?? DEFAULT_INTEGRATIONS.contactEmail,
    }
  })
  const [bookings, setBookings] = useState<BookingPayload[]>(() =>
    loadFromStorage(STORAGE_KEYS.bookings, []),
  )

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services))
    } catch {
      // Storage quota exceeded (e.g. very large uploaded images)
    }
  }, [services])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.portfolio, JSON.stringify(portfolio))
    } catch {
      // Ignore quota errors gracefully
    }
  }, [portfolio])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.integrations, JSON.stringify(integrations))
    } catch {
      // Ignore
    }
  }, [integrations])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings))
    } catch {
      // Ignore
    }
  }, [bookings])

  // Services CRUD
  const addService = useCallback((service: Omit<ServiceItem, 'id'>) => {
    const id = `service-${Date.now()}`
    setServices((prev) => [...prev, { ...service, id }])
  }, [])

  const updateService = useCallback((id: string, patch: Partial<ServiceItem>) => {
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    )
  }, [])

  const deleteService = useCallback((id: string) => {
    setServices((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const resetServices = useCallback(() => {
    setServices(DEFAULT_SERVICES)
  }, [])

  // Portfolio CRUD
  const addPortfolioItem = useCallback(
    (item: Omit<PortfolioItem, 'id' | 'createdAt'>) => {
      const next: PortfolioItem = {
        ...item,
        id: `work-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setPortfolio((prev) => [next, ...prev])
    },
    [],
  )

  const updatePortfolioItem = useCallback(
    (id: string, patch: Partial<PortfolioItem>) => {
      setPortfolio((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      )
    },
    [],
  )

  const deletePortfolioItem = useCallback((id: string) => {
    setPortfolio((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const resetPortfolio = useCallback(() => {
    setPortfolio(DEFAULT_PORTFOLIO)
  }, [])

  // Integrations & Bookings
  const updateIntegrations = useCallback((patch: Partial<IntegrationSettings>) => {
    setIntegrations((prev) => ({ ...prev, ...patch }))
  }, [])

  const addBookingRecord = useCallback((record: BookingPayload) => {
    setBookings((prev) => [record, ...prev].slice(0, 50))
  }, [])

  const clearBookings = useCallback(() => {
    setBookings([])
  }, [])

  return {
    services,
    portfolio,
    integrations,
    bookings,
    addService,
    updateService,
    deleteService,
    resetServices,
    addPortfolioItem,
    updatePortfolioItem,
    deletePortfolioItem,
    resetPortfolio,
    updateIntegrations,
    addBookingRecord,
    clearBookings,
  }
}
