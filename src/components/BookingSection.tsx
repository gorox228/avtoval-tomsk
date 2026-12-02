import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Send,
  Settings,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { COMPANY_INFO } from '../data/defaults'
import { useReveal } from '../hooks/useReveal'
import type {
  BookingPayload,
  IntegrationSettings,
  ServiceItem,
} from '../types/site'
import {
  buildMailtoHref,
  deliverBooking,
  formatBookingPlainText,
  getDeliveryCapabilities,
  type BookingFormValues,
} from '../utils/bookingDelivery'
import { formatPhoneInput } from '../utils/imageUpload'

interface BookingSectionProps {
  services: ServiceItem[]
  preselectedService: string
  integrations: IntegrationSettings
  onRecordBooking: (record: BookingPayload) => void
  onOpenAdminIntegrations: () => void
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; message: string; snapshot: BookingFormValues }
  | { kind: 'unconfigured'; message: string; snapshot: BookingFormValues }
  | { kind: 'error'; message: string; snapshot: BookingFormValues }

export function BookingSection({
  services,
  preselectedService,
  integrations,
  onRecordBooking,
  onOpenAdminIntegrations,
}: BookingSectionProps) {
  const { ref, visible } = useReveal()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [car, setCar] = useState('')
  const [service, setService] = useState(
    preselectedService || services[0]?.title || 'Ремонт двигателя',
  )
  const [prevPreselected, setPrevPreselected] = useState(preselectedService)
  if (preselectedService && preselectedService !== prevPreselected) {
    setPrevPreselected(preselectedService)
    setService(preselectedService)
  }
  const [description, setDescription] = useState('')
  const [validationError, setValidationError] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  const capabilities = getDeliveryCapabilities(integrations)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setValidationError('')

    const cleanDigits = phone.replace(/\D/g, '')
    if (!name.trim()) {
      setValidationError('Пожалуйста, укажите ваше имя.')
      return
    }
    if (cleanDigits.length < 10) {
      setValidationError('Пожалуйста, введите корректный номер телефона.')
      return
    }
    if (!car.trim()) {
      setValidationError('Укажите марку и модель автомобиля.')
      return
    }

    const payload: BookingFormValues = {
      name: name.trim(),
      phone: phone.trim(),
      car: car.trim(),
      service,
      description: description.trim(),
    }

    setSubmitState({ kind: 'submitting' })
    const result = await deliverBooking(payload, integrations)

    onRecordBooking({
      id: `req-${Date.now()}`,
      ...payload,
      createdAt: new Date().toLocaleString('ru-RU'),
      deliveryStatus: result.status,
      deliveryNote: result.message,
    })

    if (result.ok) {
      setSubmitState({
        kind: 'success',
        message: result.message,
        snapshot: payload,
      })
      setName('')
      setPhone('')
      setCar('')
      setDescription('')
      return
    }

    if (result.status === 'unconfigured_draft') {
      setSubmitState({
        kind: 'unconfigured',
        message: result.message,
        snapshot: payload,
      })
      return
    }

    setSubmitState({
      kind: 'error',
      message: result.message,
      snapshot: payload,
    })
  }

  const handleCopyText = async (snapshot: BookingFormValues) => {
    try {
      await navigator.clipboard.writeText(formatBookingPlainText(snapshot))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="booking"
      className="relative overflow-hidden border-t border-white/5 bg-[#101114] py-16 sm:py-24 lg:py-28"
    >
      <div className="bg-automotive-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-full max-w-[36rem] -translate-x-1/2 rounded-full bg-[#E63935]/10 blur-[130px]" />

      <div
        ref={ref}
        className={`reveal relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Side Context */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E63935]">
              <span className="h-[2px] w-7 bg-[#E63935]" />
              Онлайн-запись
            </div>

            <h2 className="font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Запишитесь на&nbsp;ремонт в&nbsp;
              <span className="text-[#E63935]">АВТОВАЛ</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-300">
              Оставьте контакты, марку автомобиля и&nbsp;описание задачи —
              мастер свяжется с&nbsp;вами для согласования удобного времени
              визита или подачи эвакуатора.
            </p>

            {/* Quick Direct Call Card */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#202329] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                Нужна срочная консультация или эвакуатор?
              </p>
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-display mt-2 inline-flex items-center gap-3 text-2xl font-bold tracking-wide text-white transition-colors hover:text-[#E63935] sm:text-3xl"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E63935] text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {COMPANY_INFO.address} • {COMPANY_INFO.scheduleWeekdays}
              </p>
            </div>

            {/* Honest Integration Status Box */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#181A20] px-4 py-3 text-xs text-zinc-400">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    capabilities.isAutoDeliveryConfigured
                      ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                      : 'bg-amber-400'
                  }`}
                />
                <span>
                  {capabilities.hasTelegram
                    ? 'Интеграция Telegram подключена'
                    : capabilities.hasWebhook
                      ? 'Email / Webhook-интеграция подключена'
                      : 'Интеграция Telegram / Email не настроена'}
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenAdminIntegrations}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 font-semibold text-zinc-200 transition-colors hover:text-[#E63935]"
              >
                <Settings className="h-3.5 w-3.5" />
                <span>Настроить</span>
              </button>
            </div>
          </div>

          {/* Right Side Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-[#202329] p-5 shadow-2xl shadow-black/50 sm:p-8 lg:p-10">
              {submitState.kind === 'success' ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="font-display mt-5 text-3xl font-bold uppercase tracking-wide text-white">
                    Заявка успешно отправлена
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
                    {submitState.message}
                  </p>
                  <div className="mx-auto mt-6 max-w-md rounded-xl border border-white/10 bg-[#101114]/70 p-4 text-left text-xs text-zinc-300">
                    <p>
                      <span className="text-zinc-500">Автомобиль:</span>{' '}
                      {submitState.snapshot.car}
                    </p>
                    <p className="mt-1">
                      <span className="text-zinc-500">Услуга:</span>{' '}
                      {submitState.snapshot.service}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitState({ kind: 'idle' })}
                    className="mt-7 cursor-pointer rounded-xl border border-white/15 bg-[#101114] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#E63935] hover:text-[#E63935]"
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300"
                      >
                        Имя <span className="text-[#E63935]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Например, Алексей"
                        className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#101114] px-4 py-3 text-base text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#E63935] sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300"
                      >
                        Номер телефона <span className="text-[#E63935]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        value={phone}
                        onChange={(e) =>
                          setPhone(formatPhoneInput(e.target.value))
                        }
                        placeholder="+7 (999) 123-45-67"
                        className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#101114] px-4 py-3 text-base text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#E63935] sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-car"
                        className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300"
                      >
                        Марка и модель автомобиля{' '}
                        <span className="text-[#E63935]">*</span>
                      </label>
                      <input
                        id="booking-car"
                        type="text"
                        required
                        value={car}
                        onChange={(e) => setCar(e.target.value)}
                        placeholder="Например, Toyota Land Cruiser"
                        className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#101114] px-4 py-3 text-base text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#E63935] sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service"
                        className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300"
                      >
                        Необходимая услуга
                      </label>
                      <select
                        id="booking-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="min-h-[48px] w-full cursor-pointer rounded-xl border border-white/12 bg-[#101114] px-4 py-3 text-base text-white outline-none transition-colors focus:border-[#E63935] sm:text-sm"
                      >
                        {services.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                        <option value="Другая задача / диагностика">
                          Другая задача / диагностика
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-description"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-zinc-300"
                    >
                      Описание проблемы или задачи
                    </label>
                    <textarea
                      id="booking-description"
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Кратко опишите симптомы неисправности, желаемые работы или адрес подачи эвакуатора..."
                      className="w-full resize-none rounded-xl border border-white/12 bg-[#101114] px-4 py-3 text-base text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#E63935] sm:text-sm"
                    />
                  </div>

                  {validationError && (
                    <div className="rounded-xl border border-[#E63935]/40 bg-[#E63935]/12 px-4 py-3 text-sm font-medium text-red-200">
                      {validationError}
                    </div>
                  )}

                  {/* Honest feedback when integration is not yet connected or returns error */}
                  {(submitState.kind === 'unconfigured' ||
                    submitState.kind === 'error') && (
                    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-zinc-200">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                        <div className="space-y-3">
                          <p className="font-semibold text-amber-200">
                            {submitState.kind === 'unconfigured'
                              ? 'Заявка не отправлена автоматически — канал доставки не подключён'
                              : 'Не удалось доставить заявку автоматически'}
                          </p>
                          <p className="text-xs leading-relaxed text-zinc-300">
                            {submitState.message}
                          </p>

                          <div className="flex flex-wrap gap-2 pt-1">
                            <a
                              href={COMPANY_INFO.phoneHref}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E63935] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#F24B47]"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              Позвонить {COMPANY_INFO.phoneDisplay}
                            </a>

                            {capabilities.hasEmail && (
                              <a
                                href={buildMailtoHref(
                                  submitState.snapshot,
                                  integrations.contactEmail,
                                )}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#101114] px-3.5 py-2 text-xs font-semibold text-white hover:border-white/30"
                              >
                                <Mail className="h-3.5 w-3.5 text-[#E63935]" />
                                Отправить через почту
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                handleCopyText(submitState.snapshot)
                              }
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#101114] px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-white/30 hover:text-white"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                                  Скопировано
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Скопировать заявку
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={onOpenAdminIntegrations}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/35 bg-transparent px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/10"
                            >
                              <Settings className="h-3.5 w-3.5" />
                              Подключить Telegram / Email
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitState.kind === 'submitting'}
                    className="btn-crimson flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-base font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitState.kind === 'submitting'
                        ? 'Отправка заявки...'
                        : 'Отправить заявку'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
