export function TractorIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#F2C230" />
      {/* кабина */}
      <rect x="13" y="8" width="8" height="7" rx="1" fill="#26292B" />
      <rect x="14" y="9" width="6" height="4" rx="0.5" fill="#F2C230" opacity="0.4" />
      {/* корпус */}
      <rect x="10" y="15" width="14" height="6" rx="1" fill="#26292B" />
      {/* ковш спереди (слева) */}
      <path d="M6 17 L10 17 L10 21 L6 21 L5 19 Z" fill="#26292B" />
      {/* стрела сзади (справа) */}
      <path d="M24 15 L28 12 L29 13 L25 17 Z" fill="#26292B" />
      <path d="M27 13 L30 16 L29 17 L26 14 Z" fill="#26292B" />
      {/* колёса */}
      <circle cx="13" cy="23" r="2.5" fill="#26292B" />
      <circle cx="21" cy="23" r="2.5" fill="#26292B" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8.5 L6.5 12 L13 4.5" stroke="#F2C230" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 2 L14 14 M14 2 L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function SuccessIcon() {
  return (
    <svg width="42" height="42" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#EDEFEF" />
      <path d="M12 20 l6 6 l11 -12" stroke="#3A3F42" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CameraIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="3" y="8" width="22" height="15" rx="3" fill="none" stroke="#9AA0A3" strokeWidth="2" />
      <circle cx="14" cy="15.5" r="4.5" fill="none" stroke="#9AA0A3" strokeWidth="2" />
      <path d="M10 8 l2 -3 h4 l2 3" fill="none" stroke="#9AA0A3" strokeWidth="2" />
    </svg>
  )
}

export function CubeIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M14 3 L24 8.5 V19.5 L14 25 L4 19.5 V8.5 Z" fill="none" stroke="#9AA0A3" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 8.5 L14 14 L24 8.5 M14 14 V25" fill="none" stroke="#9AA0A3" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

/* Жёлтый экскаватор-погрузчик для первого экрана. */
export function TractorIllustration() {
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label="Экскаватор-погрузчик Volvo BL71">
      <ellipse cx="320" cy="372" rx="250" ry="16" fill="rgba(0,0,0,0.25)" />
      {/* задняя стрела с ковшом */}
      <path d="M470 250 L560 150 L585 175 L500 275 Z" fill="#D9A616" />
      <path d="M560 150 L610 210 L595 225 L545 168 Z" fill="#F2C230" />
      <path d="M595 210 L625 250 L600 262 L575 228 Z" fill="#26292B" />
      <path d="M480 268 L492 268 L486 312 L474 312 Z" fill="#D9A616" />
      {/* корпус */}
      <rect x="250" y="210" width="240" height="92" rx="10" fill="#F2C230" />
      <rect x="250" y="210" width="240" height="22" rx="10" fill="#D9A616" />
      {/* кабина */}
      <rect x="300" y="120" width="120" height="100" rx="10" fill="#F2C230" />
      <rect x="316" y="138" width="88" height="64" rx="6" fill="#26292B" />
      <rect x="322" y="144" width="76" height="52" rx="4" fill="#3A4043" />
      <rect x="286" y="150" width="10" height="46" rx="3" fill="#26292B" />
      {/* выхлоп */}
      <rect x="270" y="150" width="8" height="60" rx="3" fill="#26292B" />
      {/* передняя стрела с ковшом */}
      <path d="M250 250 L150 250 L150 278 L250 278 Z" fill="#D9A616" />
      <path d="M150 250 L92 262 L92 286 L150 278 Z" fill="#F2C230" />
      <path d="M92 262 L40 280 L48 332 L108 300 Z" fill="#26292B" />
      <path d="M40 280 L48 332 L30 322 L24 286 Z" fill="#3A4043" />
      {/* колёса */}
      <circle cx="318" cy="312" r="58" fill="#26292B" />
      <circle cx="318" cy="312" r="24" fill="#F2C230" />
      <circle cx="318" cy="312" r="9" fill="#26292B" />
      <circle cx="452" cy="316" r="46" fill="#26292B" />
      <circle cx="452" cy="316" r="19" fill="#F2C230" />
      <circle cx="452" cy="316" r="7" fill="#26292B" />
    </svg>
  )
}
