export function Brand({ light = false }: { light?: boolean }) {
  return <a className={'brand items-center ' + (light ? 'brand-light' : '')} href="#home" aria-label="Triveda Adds home">
    <svg viewBox="0 0 48 48" aria-hidden="true" className="brand-mark">
      <path d="M3 7h42L36 18H26v24H15V18H3z" fill="currentColor"/>
      <path d="M30 25h15L30 42z" fill="#27a8f5"/>
    </svg>
    <span>TRIVEDA <b>ADDS</b></span>
  </a>
}
