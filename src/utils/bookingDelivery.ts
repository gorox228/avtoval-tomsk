import type { IntegrationSettings } from '../types/site'

export interface BookingFormValues {
  name: string
  phone: string
  car: string
  service: string
  description: string
}

export interface DeliveryResult {
  ok: boolean
  status: 'sent_telegram' | 'sent_webhook' | 'unconfigured_draft' | 'failed'
  message: string
}

export function getDeliveryCapabilities(settings: IntegrationSettings) {
  const hasTelegram = Boolean(
    settings.telegramBotToken.trim() && settings.telegramChatId.trim(),
  )
  const hasWebhook = Boolean(settings.webhookUrl.trim())
  const hasEmail = Boolean(settings.contactEmail.trim())

  return {
    hasTelegram,
    hasWebhook,
    hasEmail,
    isAutoDeliveryConfigured: hasTelegram || hasWebhook,
  }
}

export function formatBookingPlainText(data: BookingFormValues): string {
  const lines = [
    'Новая заявка — Автосервис АВТОВАЛ (Томск)',
    `Имя: ${data.name.trim()}`,
    `Телефон: ${data.phone.trim()}`,
    `Автомобиль: ${data.car.trim()}`,
    `Услуга: ${data.service.trim()}`,
    `Описание проблемы: ${data.description.trim() || 'Не указано'}`,
  ]
  return lines.join('\n')
}

export function buildMailtoHref(data: BookingFormValues, email: string): string {
  const subject = encodeURIComponent(
    `Заявка в АВТОВАЛ: ${data.service} (${data.car})`,
  )
  const body = encodeURIComponent(formatBookingPlainText(data))
  return `mailto:${encodeURIComponent(email.trim())}?subject=${subject}&body=${body}`
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export async function deliverBooking(
  data: BookingFormValues,
  settings: IntegrationSettings,
): Promise<DeliveryResult> {
  const { hasTelegram, hasWebhook } = getDeliveryCapabilities(settings)

  if (!hasTelegram && !hasWebhook) {
    return {
      ok: false,
      status: 'unconfigured_draft',
      message:
        'Автоматическая отправка заявок в Telegram или на почту ещё не подключена. Мы не имитируем отправку: вы можете сразу позвонить нам, скопировать текст заявки или подключить Telegram / Webhook в панели администратора.',
    }
  }

  // 1. Try Telegram Bot API if configured
  if (hasTelegram) {
    const token = settings.telegramBotToken.trim()
    const chatId = settings.telegramChatId.trim()
    const text = [
      '<b>Новая заявка с сайта АВТОВАЛ</b>',
      '',
      `<b>Клиент:</b> ${escapeHtml(data.name.trim())}`,
      `<b>Телефон:</b> ${escapeHtml(data.phone.trim())}`,
      `<b>Автомобиль:</b> ${escapeHtml(data.car.trim())}`,
      `<b>Услуга:</b> ${escapeHtml(data.service.trim())}`,
      `<b>Описание:</b> ${escapeHtml(data.description.trim() || 'Не указано')}`,
    ].join('\n')

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: 'HTML',
          }),
        },
      )

      const json = (await response.json().catch(() => null)) as {
        ok?: boolean
        description?: string
      } | null

      if (response.ok && json?.ok) {
        return {
          ok: true,
          status: 'sent_telegram',
          message:
            'Заявка успешно отправлена в Telegram автосервиса АВТОВАЛ. Мы свяжемся с вами в рабочее время для подтверждения записи.',
        }
      }

      const reason = json?.description || `HTTP ${response.status}`
      if (!hasWebhook) {
        return {
          ok: false,
          status: 'failed',
          message: `Не удалось отправить заявку через Telegram API (${reason}). Проверьте токен и Chat ID в настройках или свяжитесь с нами по телефону.`,
        }
      }
    } catch {
      if (!hasWebhook) {
        return {
          ok: false,
          status: 'failed',
          message:
            'Ошибка сети при обращении к Telegram API. Пожалуйста, позвоните нам напрямую по телефону +7 (3822) 97-77-48.',
        }
      }
    }
  }

  // 2. Try custom Webhook / Formspree email endpoint if configured
  if (hasWebhook) {
    try {
      const response = await fetch(settings.webhookUrl.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          source: 'АВТОВАЛ (Томск)',
          ...data,
          submittedAt: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        return {
          ok: true,
          status: 'sent_webhook',
          message:
            'Заявка успешно отправлена. Мы получили ваши данные и свяжемся с вами в рабочее время для уточнения деталей.',
        }
      }

      return {
        ok: false,
        status: 'failed',
        message: `Сервер обработки заявок вернул ошибку (HTTP ${response.status}). Пожалуйста, позвоните нам напрямую по телефону +7 (3822) 97-77-48.`,
      }
    } catch {
      return {
        ok: false,
        status: 'failed',
        message:
          'Не удалось соединиться с сервером отправки заявок. Пожалуйста, позвоните нам по телефону +7 (3822) 97-77-48.',
      }
    }
  }

  return {
    ok: false,
    status: 'failed',
    message: 'Не удалось отправить заявку. Пожалуйста, свяжитесь с нами по телефону.',
  }
}
