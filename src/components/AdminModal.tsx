import {
  CheckCircle2,
  Edit3,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Save,
  Send,
  Trash2,
  Upload,
  Wrench,
  X,
} from 'lucide-react'
import { type ChangeEvent, useState } from 'react'
import {
  PORTFOLIO_CATEGORIES,
  type BookingPayload,
  type IntegrationSettings,
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceItem,
} from '../types/site'
import { processImageFile } from '../utils/imageUpload'

export type AdminTab = 'portfolio' | 'services' | 'integrations'

interface AdminModalProps {
  open: boolean
  initialTab: AdminTab
  onClose: () => void
  services: ServiceItem[]
  portfolio: PortfolioItem[]
  integrations: IntegrationSettings
  bookings: BookingPayload[]
  onAddService: (service: Omit<ServiceItem, 'id'>) => void
  onUpdateService: (id: string, patch: Partial<ServiceItem>) => void
  onDeleteService: (id: string) => void
  onResetServices: () => void
  onAddPortfolio: (item: Omit<PortfolioItem, 'id' | 'createdAt'>) => void
  onUpdatePortfolio: (id: string, patch: Partial<PortfolioItem>) => void
  onDeletePortfolio: (id: string) => void
  onResetPortfolio: () => void
  onUpdateIntegrations: (patch: Partial<IntegrationSettings>) => void
  onClearBookings: () => void
}

export function AdminModal({
  open,
  initialTab,
  onClose,
  services,
  portfolio,
  integrations,
  bookings,
  onAddService,
  onUpdateService,
  onDeleteService,
  onResetServices,
  onAddPortfolio,
  onUpdatePortfolio,
  onDeletePortfolio,
  onResetPortfolio,
  onUpdateIntegrations,
  onClearBookings,
}: AdminModalProps) {
  const [tab, setTab] = useState<AdminTab>(initialTab)
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab)
  if (initialTab !== prevInitialTab) {
    setPrevInitialTab(initialTab)
    setTab(initialTab)
  }

  // Portfolio form state
  const [editingWorkId, setEditingWorkId] = useState<string | null>(null)
  const [workTitle, setWorkTitle] = useState('')
  const [workCategory, setWorkCategory] =
    useState<PortfolioCategory>('Ремонт автомобилей')
  const [workVehicle, setWorkVehicle] = useState('')
  const [workDescription, setWorkDescription] = useState('')
  const [workImage, setWorkImage] = useState('')
  const [workIsDemo, setWorkIsDemo] = useState(false)

  // Service form state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null)
  const [svcTitle, setSvcTitle] = useState('')
  const [svcTag, setSvcTag] = useState('')
  const [svcShortDesc, setSvcShortDesc] = useState('')
  const [svcDetailsText, setSvcDetailsText] = useState('')
  const [svcImage, setSvcImage] = useState('./images/service-engine.jpg')

  // Integration local draft
  const [tgToken, setTgToken] = useState(integrations.telegramBotToken)
  const [tgChatId, setTgChatId] = useState(integrations.telegramChatId)
  const [webhookUrl, setWebhookUrl] = useState(integrations.webhookUrl)
  const [contactEmail, setContactEmail] = useState(integrations.contactEmail)
  const [savedToast, setSavedToast] = useState('')

  if (!open) return null

  const showToast = (msg: string) => {
    setSavedToast(msg)
    setTimeout(() => setSavedToast(''), 2500)
  }

  const handleFileUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    setter: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await processImageFile(file)
      setter(dataUrl)
    } catch {
      showToast('Не удалось обработать изображение')
    }
  }

  // Portfolio handlers
  const resetWorkForm = () => {
    setEditingWorkId(null)
    setWorkTitle('')
    setWorkCategory('Ремонт автомобилей')
    setWorkVehicle('')
    setWorkDescription('')
    setWorkImage('')
    setWorkIsDemo(false)
  }

  const handleSaveWork = () => {
    if (!workTitle.trim() || !workImage.trim()) {
      showToast('Укажите название работы и загрузите фото (или URL)')
      return
    }
    const data = {
      title: workTitle.trim(),
      category: workCategory,
      vehicle: workVehicle.trim() || undefined,
      description: workDescription.trim(),
      image: workImage.trim(),
      isDemo: workIsDemo,
    }
    if (editingWorkId) {
      onUpdatePortfolio(editingWorkId, data)
      showToast('Карточка работы обновлена')
    } else {
      onAddPortfolio(data)
      showToast('Фотография работы добавлена в галерею')
    }
    resetWorkForm()
  }

  const startEditWork = (item: PortfolioItem) => {
    setEditingWorkId(item.id)
    setWorkTitle(item.title)
    setWorkCategory(item.category)
    setWorkVehicle(item.vehicle ?? '')
    setWorkDescription(item.description)
    setWorkImage(item.image)
    setWorkIsDemo(item.isDemo)
  }

  // Service handlers
  const resetServiceForm = () => {
    setEditingServiceId(null)
    setSvcTitle('')
    setSvcTag('')
    setSvcShortDesc('')
    setSvcDetailsText('')
    setSvcImage('./images/service-engine.jpg')
  }

  const handleSaveService = () => {
    if (!svcTitle.trim() || !svcShortDesc.trim()) {
      showToast('Заполните название и краткое описание услуги')
      return
    }
    const data = {
      title: svcTitle.trim(),
      tag: svcTag.trim() || 'Автосервис',
      shortDescription: svcShortDesc.trim(),
      details: svcDetailsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      image: svcImage.trim() || './images/about-workshop.jpg',
    }
    if (editingServiceId) {
      onUpdateService(editingServiceId, data)
      showToast('Услуга обновлена')
    } else {
      onAddService(data)
      showToast('Новая услуга добавлена')
    }
    resetServiceForm()
  }

  const startEditService = (svc: ServiceItem) => {
    setEditingServiceId(svc.id)
    setSvcTitle(svc.title)
    setSvcTag(svc.tag)
    setSvcShortDesc(svc.shortDescription)
    setSvcDetailsText(svc.details.join('\n'))
    setSvcImage(svc.image)
  }

  const handleSaveIntegrations = () => {
    onUpdateIntegrations({
      telegramBotToken: tgToken.trim(),
      telegramChatId: tgChatId.trim(),
      webhookUrl: webhookUrl.trim(),
      contactEmail: contactEmail.trim(),
    })
    showToast('Настройки интеграций сохранены')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/84 p-0 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Панель управления контентом АВТОВАЛ"
      onClick={onClose}
    >
      <div
        className="flex h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border-t border-white/15 bg-[#14161B] shadow-2xl sm:h-auto sm:max-h-[92vh] sm:rounded-2xl sm:border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#101114] px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E63935]">
              Административная панель
            </p>
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
              Управление сайтом АВТОВАЛ
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть панель администратора"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#202329] text-zinc-200 transition-colors hover:border-[#E63935] hover:bg-[#E63935] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-col gap-2 border-b border-white/10 bg-[#181A20] px-4 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto sm:flex-wrap">
            <button
              type="button"
              onClick={() => setTab('portfolio')}
              className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                tab === 'portfolio'
                  ? 'bg-[#E63935] text-white'
                  : 'bg-[#202329] text-zinc-300 hover:text-white'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Наши работы ({portfolio.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('services')}
              className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                tab === 'services'
                  ? 'bg-[#E63935] text-white'
                  : 'bg-[#202329] text-zinc-300 hover:text-white'
              }`}
            >
              <Wrench className="h-3.5 w-3.5" />
              Услуги ({services.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('integrations')}
              className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                tab === 'integrations'
                  ? 'bg-[#E63935] text-white'
                  : 'bg-[#202329] text-zinc-300 hover:text-white'
              }`}
            >
              <Send className="h-3.5 w-3.5" />
              Заявки и Telegram ({bookings.length})
            </button>
          </div>

          {savedToast && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {savedToast}
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {/* TAB 1: PORTFOLIO */}
          {tab === 'portfolio' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-white/10 bg-[#202329] p-5 lg:col-span-5">
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  {editingWorkId ? 'Редактировать фото' : 'Добавить фото работы'}
                </h3>

                <div className="mt-4 space-y-3.5 text-sm">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Название работы *
                    </label>
                    <input
                      type="text"
                      value={workTitle}
                      onChange={(e) => setWorkTitle(e.target.value)}
                      placeholder="Например, Замена цепи ГРМ и ТО"
                      className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2.5 text-sm text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Категория
                    </label>
                    <select
                      value={workCategory}
                      onChange={(e) =>
                        setWorkCategory(e.target.value as PortfolioCategory)
                      }
                      className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2.5 text-sm text-white outline-none focus:border-[#E63935]"
                    >
                      {PORTFOLIO_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Автомобиль (необязательно)
                    </label>
                    <input
                      type="text"
                      value={workVehicle}
                      onChange={(e) => setWorkVehicle(e.target.value)}
                      placeholder="Например, Toyota Land Cruiser Prado"
                      className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2.5 text-sm text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Фотография (файл или URL) *
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={workImage}
                        onChange={(e) => setWorkImage(e.target.value)}
                        placeholder="/images/... или https://..."
                        className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                      />
                      <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#101114] px-3 py-2 text-xs font-semibold text-zinc-200 hover:border-[#E63935]">
                        <Upload className="h-3.5 w-3.5 text-[#E63935]" />
                        <span>Файл</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, setWorkImage)}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Краткое описание
                    </label>
                    <textarea
                      rows={3}
                      value={workDescription}
                      onChange={(e) => setWorkDescription(e.target.value)}
                      placeholder="Какие работы выполнены по автомобилю..."
                      className="w-full resize-none rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={workIsDemo}
                      onChange={(e) => setWorkIsDemo(e.target.checked)}
                      className="h-4 w-4 accent-[#E63935]"
                    />
                    <span>Пометить как «Демо-пример» (иллюстративное фото)</span>
                  </label>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleSaveWork}
                      className="btn-crimson inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      {editingWorkId ? (
                        <Save className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {editingWorkId ? 'Сохранить' : 'Добавить в галерею'}
                      </span>
                    </button>
                    {editingWorkId && (
                      <button
                        type="button"
                        onClick={resetWorkForm}
                        className="cursor-pointer rounded-lg border border-white/15 px-3 py-2 text-xs text-zinc-300 hover:text-white"
                      >
                        Отмена
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                    Текущие карточки в галерее
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onResetPortfolio()
                      showToast('Галерея сброшена к исходным примерам')
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Сбросить
                  </button>
                </div>

                <div className="space-y-2.5">
                  {portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#202329]/70 p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-16 w-24 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-[#101114] px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-300">
                            {item.category}
                          </span>
                          {item.isDemo && (
                            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                              Демо
                            </span>
                          )}
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold text-white">
                          {item.title}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditWork(item)}
                          aria-label="Редактировать"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#101114] text-zinc-300 hover:border-white/30 hover:text-white"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePortfolio(item.id)}
                          aria-label="Удалить"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#101114] text-zinc-400 hover:border-[#E63935] hover:text-[#E63935]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SERVICES */}
          {tab === 'services' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-white/10 bg-[#202329] p-5 lg:col-span-5">
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  {editingServiceId ? 'Редактировать услугу' : 'Добавить услугу'}
                </h3>

                <div className="mt-4 space-y-3.5 text-sm">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Название услуги *
                    </label>
                    <input
                      type="text"
                      value={svcTitle}
                      onChange={(e) => setSvcTitle(e.target.value)}
                      placeholder="Например, Компьютерная диагностика"
                      className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2.5 text-sm text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Категория / метка
                    </label>
                    <input
                      type="text"
                      value={svcTag}
                      onChange={(e) => setSvcTag(e.target.value)}
                      placeholder="Например, Диагностика"
                      className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2.5 text-sm text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Краткое описание *
                    </label>
                    <textarea
                      rows={3}
                      value={svcShortDesc}
                      onChange={(e) => setSvcShortDesc(e.target.value)}
                      placeholder="Описание для карточки услуги..."
                      className="w-full resize-none rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-sm text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Подробный список работ (каждый пункт с новой строки)
                    </label>
                    <textarea
                      rows={4}
                      value={svcDetailsText}
                      onChange={(e) => setSvcDetailsText(e.target.value)}
                      placeholder="Пункт 1&#10;Пункт 2"
                      className="w-full resize-none rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-zinc-300">
                      Изображение услуги
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={svcImage}
                        onChange={(e) => setSvcImage(e.target.value)}
                        className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                      />
                      <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#101114] px-3 py-2 text-xs font-semibold text-zinc-200 hover:border-[#E63935]">
                        <Upload className="h-3.5 w-3.5 text-[#E63935]" />
                        <span>Файл</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, setSvcImage)}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleSaveService}
                      className="btn-crimson inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                    >
                      {editingServiceId ? (
                        <Save className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {editingServiceId ? 'Сохранить изменения' : 'Добавить'}
                      </span>
                    </button>
                    {editingServiceId && (
                      <button
                        type="button"
                        onClick={resetServiceForm}
                        className="cursor-pointer rounded-lg border border-white/15 px-3 py-2 text-xs text-zinc-300 hover:text-white"
                      >
                        Отмена
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                    Список услуг на сайте
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onResetServices()
                      showToast('Список услуг восстановлен по умолчанию')
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-zinc-400 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Сбросить
                  </button>
                </div>

                <div className="space-y-2.5">
                  {services.map((svc) => (
                    <div
                      key={svc.id}
                      className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#202329]/70 p-3"
                    >
                      <img
                        src={svc.image}
                        alt={svc.title}
                        className="h-14 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">
                          {svc.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">
                          {svc.shortDescription}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditService(svc)}
                          aria-label="Редактировать услугу"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#101114] text-zinc-300 hover:border-white/30 hover:text-white"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteService(svc.id)}
                          aria-label="Удалить услугу"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#101114] text-zinc-400 hover:border-[#E63935] hover:text-[#E63935]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INTEGRATIONS & BOOKINGS */}
          {tab === 'integrations' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-white/10 bg-[#202329] p-5 lg:col-span-6">
                <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  Подключение доставки заявок
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Укажите параметры Telegram-бота или Email-webhook (например,
                  Formspree / собственный сервер). Для продакшн-сборки значения
                  также можно задать через переменные окружения в{' '}
                  <code className="rounded bg-[#101114] px-1.5 py-0.5 text-zinc-200">
                    .env
                  </code>
                  .
                </p>

                <div className="mt-4 space-y-4 text-sm">
                  <div className="rounded-xl border border-white/10 bg-[#14161B] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E63935]">
                      Telegram Bot API
                    </p>
                    <div className="mt-3 space-y-3">
                      <div>
                        <label className="mb-1 block text-xs text-zinc-300">
                          Bot Token (от @BotFather)
                        </label>
                        <input
                          type="password"
                          value={tgToken}
                          onChange={(e) => setTgToken(e.target.value)}
                          placeholder="123456789:AAH..."
                          className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-zinc-300">
                          Chat ID (группа или менеджер)
                        </label>
                        <input
                          type="text"
                          value={tgChatId}
                          onChange={(e) => setTgChatId(e.target.value)}
                          placeholder="-1001234567890"
                          className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#14161B] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                      Email / Webhook
                    </p>
                    <div className="mt-3 space-y-3">
                      <div>
                        <label className="mb-1 block text-xs text-zinc-300">
                          Webhook URL (POST JSON, напр. Formspree)
                        </label>
                        <input
                          type="url"
                          value={webhookUrl}
                          onChange={(e) => setWebhookUrl(e.target.value)}
                          placeholder="https://formspree.io/f/xxxxxxx"
                          className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-zinc-300">
                          Email для быстрой отправки из почтового клиента
                        </label>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="service@example.ru"
                          className="w-full rounded-lg border border-white/12 bg-[#101114] px-3 py-2 text-xs text-white outline-none focus:border-[#E63935]"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveIntegrations}
                    className="btn-crimson inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    <Save className="h-4 w-4" />
                    Сохранить настройки интеграций
                  </button>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                    Журнал заявок в этом браузере
                  </h3>
                  {bookings.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearBookings}
                      className="cursor-pointer text-xs text-zinc-400 hover:text-[#E63935]"
                    >
                      Очистить журнал
                    </button>
                  )}
                </div>

                {bookings.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/12 bg-[#202329]/40 p-8 text-center text-xs text-zinc-400">
                    Заявок пока нет. После заполнения формы на сайте записи
                    появятся здесь со статусом доставки.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {bookings.map((req) => (
                      <div
                        key={req.id}
                        className="rounded-xl border border-white/10 bg-[#202329]/70 p-4 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-white">
                            {req.name} • {req.phone}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                              req.deliveryStatus === 'sent_telegram' ||
                              req.deliveryStatus === 'sent_webhook'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-amber-500/20 text-amber-200'
                            }`}
                          >
                            {req.deliveryStatus === 'sent_telegram'
                              ? 'Отправлено в Telegram'
                              : req.deliveryStatus === 'sent_webhook'
                                ? 'Отправлено на Webhook'
                                : req.deliveryStatus === 'unconfigured_draft'
                                  ? 'Не отправлено (нет интеграции)'
                                  : 'Ошибка отправки'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-zinc-300">
                          {req.car} — {req.service}
                        </p>
                        {req.description && (
                          <p className="mt-1 text-zinc-400">{req.description}</p>
                        )}
                        <p className="mt-2 text-[11px] text-zinc-500">
                          {req.createdAt}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
