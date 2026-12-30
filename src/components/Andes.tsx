import { usePreferences } from '../context/PreferencesContext'
export function Andes() {
  const { tr } = usePreferences()
  return (
    <svg
      className="andes"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty(
          '--dx',
          ((e.clientX - box.left) / box.width - 0.5) * 12 + 'px',
        )
      }}
      onPointerLeave={(e) => e.currentTarget.style.setProperty('--dx', '0px')}
      viewBox="0 0 540 480"
      role="img"
      aria-label={tr('Andes al atardecer', 'Andes at sunset')}
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#092535" />
          <stop offset=".69" stopColor="#339f9d" />
          <stop offset="1" stopColor="#ffe2ab" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#fff1be" />
          <stop offset="1" stopColor="#ff8655" />
        </linearGradient>
        <clipPath id="frame">
          <rect x="26" y="34" width="488" height="406" rx="190" />
        </clipPath>
      </defs>
      <g clipPath="url(#frame)">
        <path fill="url(#sky)" d="M0 0H540V480H0z" />
        {Array.from({ length: 85 }, (_, i) => (
          <circle
            className="star"
            style={{ animationDelay: (i % 9) * 0.15 + 's' }}
            key={i}
            cx={(i * 173) % 540}
            cy={(i * i * 17) % 213}
            r={(i % 3) * 0.45 + 0.4}
            fill="#fff"
            opacity=".7"
          />
        ))}
        <circle className="sun" cx="318" cy="201" r="97" fill="url(#sun)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            stroke="#67aeaa"
            strokeWidth={i + 1}
            d={'M208 ' + (204 + i * 14) + 'h220'}
          />
        ))}
        <path
          fill="#32787e"
          d="M0 255L82 160 127 213 189 182 264 260 366 179 396 209 455 145 540 216V480H0Z"
        />
        <path
          fill="#155366"
          d="M0 175L106 250 208 126 237 165 251 166 335 268 432 206 540 310V480H0Z"
        />
        <path
          fill="#9ce6d9"
          d="M124 228L208 126 237 165 251 166 289 213 241 178 247 194 215 158 210 187 199 163 168 212 173 188Z"
        />
        <path
          fill="#0b3649"
          d="M208 126L228 201 216 197 267 276 171 326 320 285 362 247 438 177 540 260V480H0V232L115 301 191 225Z"
        />
        <path className="ridge" fill="#092334" d="M0 213L135 268 259 350 411 281 540 210V480H0Z" />
        {Array.from({ length: 23 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke="#40cbb3"
            opacity=".6"
            d={
              'M0 ' +
              (226 + i * 9) +
              'C165 ' +
              (246 + i * 11) +
              ' 220 ' +
              (440 + i * 4) +
              ' 379 ' +
              (318 + i * 7) +
              'T580 ' +
              (248 + i * 10)
            }
          />
        ))}
      </g>
      <rect x="17" y="25" width="506" height="424" rx="201" stroke="#37616b" fill="none" />
      <path stroke="#80ffe5" strokeWidth="2" d="M77 72v32M61 88h32M465 369v40M445 389h40" />
    </svg>
  )
}
