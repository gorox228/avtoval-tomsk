import { CalendarCheck, Phone } from 'lucide-react'
import { COMPANY_INFO } from '../data/defaults'

interface MobileCallBarProps {
  hidden?: boolean
  onBookClick: () => void
}

export function MobileCallBar({ hidden = false, onBookClick }: MobileCallBarProps) {
  if (hidden) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 w-full max-w-[100vw] border-t border-white/15 bg-[#101114]/96 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={COMPANY_INFO.phoneHref}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#202329] px-3 py-2.5 text-sm font-bold text-white active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#E63935]" />
          <span>Позвонить</span>
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="btn-crimson flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-white active:scale-[0.98]"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" />
          <span>Записаться</span>
        </button>
      </div>
    </div>
  )
}
