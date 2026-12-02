interface LogoProps {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="АВТОВАЛ — на главную"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#202329] transition-colors duration-300 group-hover:border-[#E63935]/70">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6 31L16.2 9H22.2L32.4 31H26.4L24.2 26H14.2L12 31H6ZM16.3 21.2H22.1L19.2 14.5L16.3 21.2Z"
            fill="#FFFFFF"
          />
          <path d="M23.5 31H34.5L32 26H25.8L23.5 31Z" fill="#E63935" />
        </svg>
        <span className="pointer-events-none absolute -bottom-px left-2 right-2 h-[2px] bg-[#E63935] opacity-80 transition-opacity group-hover:opacity-100" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-[0.14em] text-white sm:text-2xl">
          АВТО<span className="text-[#E63935]">ВАЛ</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
            Автосервис • Томск
          </span>
        )}
      </div>
    </a>
  )
}
