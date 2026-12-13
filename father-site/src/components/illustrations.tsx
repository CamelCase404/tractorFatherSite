export type TractorVariant = 'backhoe' | 'loader' | 'mini'
export type AdvKey = 'park' | 'service' | 'time' | 'calendar'

const ADV_BLOB: Record<AdvKey, string> = {
  park: '#E7F3EA',
  service: '#E4EDF3',
  time: '#F6EFDF',
  calendar: '#ECEFF1',
}

function TractorShapes({ variant, withGround = true }: { variant: TractorVariant; withGround?: boolean }) {
  return (
    <>
      {withGround && <rect x="8" y="138" width="224" height="4" rx="2" fill="#DDE7EC" />}
      {variant === 'backhoe' && (
        <>
          <path d="M148 86 L180 56 L188 64 L158 92 Z" fill="#2B8A3E" />
          <path d="M180 56 L204 88 L196 94 L174 66 Z" fill="#2B8A3E" />
          <path d="M196 88 L214 92 L206 112 L192 104 Z" fill="#333333" />
          <path d="M162 100 L170 100 L166 132 L158 132 Z" fill="#2B8A3E" />
        </>
      )}
      {variant === 'mini' ? (
        <>
          <rect x="84" y="84" width="66" height="30" rx="5" fill="#2F9E44" />
          <rect x="106" y="58" width="32" height="30" rx="4" fill="#2F9E44" />
          <rect x="112" y="64" width="20" height="18" rx="3" fill="#DDE7EC" />
        </>
      ) : (
        <>
          <rect x="66" y="76" width="86" height="36" rx="6" fill="#2F9E44" />
          <rect x="96" y="44" width="42" height="36" rx="5" fill="#2F9E44" />
          <rect x="102" y="50" width="30" height="22" rx="3" fill="#DDE7EC" />
          <rect x="84" y="56" width="6" height="20" rx="2" fill="#333333" />
        </>
      )}
      {variant === 'loader' ? (
        <>
          <path d="M66 84 L36 90 L36 102 L66 98 Z" fill="#2B8A3E" />
          <path d="M12 82 L40 84 L38 120 L8 106 Z" fill="#333333" />
        </>
      ) : variant === 'mini' ? (
        <>
          <path d="M84 92 L60 96 L60 104 L84 102 Z" fill="#2B8A3E" />
          <path d="M44 88 L62 90 L60 112 L42 104 Z" fill="#333333" />
        </>
      ) : (
        <>
          <path d="M66 88 L34 94 L34 104 L66 100 Z" fill="#2B8A3E" />
          <path d="M18 90 L38 92 L36 118 L14 110 Z" fill="#333333" />
        </>
      )}
      {variant === 'mini' ? (
        <>
          <circle cx="98" cy="120" r="15" fill="#333333" />
          <circle cx="98" cy="120" r="6" fill="#F2F6F8" />
          <circle cx="136" cy="120" r="15" fill="#333333" />
          <circle cx="136" cy="120" r="6" fill="#F2F6F8" />
        </>
      ) : (
        <>
          <circle cx="92" cy="118" r="20" fill="#333333" />
          <circle cx="92" cy="118" r="8" fill="#F2F6F8" />
          <circle cx="140" cy="122" r="16" fill="#333333" />
          <circle cx="140" cy="122" r="6" fill="#F2F6F8" />
        </>
      )}
    </>
  )
}

export function TractorArt({ variant }: { variant: TractorVariant }) {
  return (
    <svg viewBox="0 0 240 160" role="img" aria-label="Иллюстрация техники">
      <TractorShapes variant={variant} />
    </svg>
  )
}

export function HeroArt() {
  return (
    <svg viewBox="0 0 520 360" role="img" aria-label="Трактор с оператором на городском объекте">
      <rect x="36" y="96" width="72" height="204" fill="#DDE7EC" />
      <rect x="118" y="64" width="58" height="236" fill="#E4EDF3" />
      <rect x="186" y="116" width="84" height="184" fill="#DDE7EC" />
      <rect x="352" y="84" width="66" height="216" fill="#E4EDF3" />
      <rect x="428" y="128" width="58" height="172" fill="#DDE7EC" />
      <rect x="0" y="300" width="520" height="6" rx="3" fill="#DDE7EC" />
      <path d="M120 230 L136 214 L141 219 L125 236 Z" fill="#2B8A3E" />
      <circle cx="140" cy="214" r="5" fill="#E8B48C" />
      <circle cx="110" cy="214" r="11" fill="#E8B48C" />
      <path d="M99 212 a11 11 0 0 1 22 0 Z" fill="#2B8A3E" />
      <rect x="98" y="226" width="24" height="42" rx="6" fill="#2B8A3E" />
      <rect x="98" y="240" width="24" height="4" fill="#F2F6F8" />
      <rect x="102" y="268" width="7" height="32" fill="#333333" />
      <rect x="112" y="268" width="7" height="32" fill="#333333" />
      <g transform="translate(168 137) scale(1.15)">
        <TractorShapes variant="backhoe" withGround={false} />
      </g>
    </svg>
  )
}

export function AdvArt({ kind }: { kind: AdvKey }) {
  return (
    <svg width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">
      <path d="M56 6 C84 4 106 26 104 54 C102 84 82 108 52 106 C24 104 4 82 6 52 C8 22 28 8 56 6 Z" fill={ADV_BLOB[kind]} />
      {kind === 'park' && (
        <>
          <path d="M28 52 L56 32 L84 52 Z" fill="#2B8A3E" />
          <rect x="32" y="52" width="48" height="30" rx="3" fill="#FFFFFF" />
          <rect x="46" y="62" width="24" height="20" fill="#DDE7EC" />
          <rect x="44" y="70" width="24" height="10" rx="2" fill="#2F9E44" />
          <circle cx="50" cy="82" r="5" fill="#333333" />
          <circle cx="63" cy="82" r="5" fill="#333333" />
        </>
      )}
      {kind === 'service' && (
        <>
          <rect x="38" y="30" width="46" height="56" rx="4" fill="#FFFFFF" />
          <rect x="52" y="25" width="18" height="9" rx="2" fill="#333333" />
          <rect x="46" y="44" width="30" height="4" rx="2" fill="#DDE7EC" />
          <rect x="46" y="54" width="30" height="4" rx="2" fill="#DDE7EC" />
          <path d="M47 70 l8 8 l16 -16" stroke="#2F9E44" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {kind === 'time' && (
        <>
          <circle cx="50" cy="50" r="24" fill="#FFFFFF" />
          <rect x="48" y="36" width="4" height="16" rx="2" fill="#333333" />
          <rect x="48" y="48" width="13" height="4" rx="2" fill="#333333" />
          <rect x="62" y="70" width="26" height="12" rx="2" fill="#2F9E44" />
          <rect x="86" y="74" width="10" height="8" rx="2" fill="#2B8A3E" />
          <circle cx="70" cy="84" r="5" fill="#333333" />
          <circle cx="88" cy="84" r="5" fill="#333333" />
        </>
      )}
      {kind === 'calendar' && (
        <>
          <rect x="32" y="32" width="48" height="50" rx="4" fill="#FFFFFF" />
          <path d="M32 36 a4 4 0 0 1 4 -4 h40 a4 4 0 0 1 4 4 v10 h-48 Z" fill="#2F9E44" />
          <rect x="42" y="26" width="4" height="10" rx="2" fill="#333333" />
          <rect x="66" y="26" width="4" height="10" rx="2" fill="#333333" />
          <path d="M41 60 l5 5 l9 -9" stroke="#2F9E44" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M41 72 l5 5 l9 -9" stroke="#2F9E44" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M61 60 l5 5 l9 -9" stroke="#2F9E44" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}

export function LogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#2F9E44" />
      <path d="M8 14 h16 l-4.5 9 h-8 Z" fill="#FFFFFF" />
      <rect x="21" y="8" width="3" height="8" rx="1.5" fill="#FFFFFF" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8.5 L6.5 12 L13 4.5" stroke="#2F9E44" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#E7F3EA" />
      <path d="M12 20 l6 6 l11 -12" stroke="#2F9E44" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
