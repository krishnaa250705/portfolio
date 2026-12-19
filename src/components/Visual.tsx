import { useId } from 'react'

export type VisualKind = 'digital' | 'social' | 'video' | 'event'

export function ServiceVisual({ kind }: { kind: VisualKind }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const fill = (name: string) => 'url(#' + id + name + ')'
  return (
    <svg className="service-visual" viewBox="0 0 320 178" aria-hidden="true">
      <defs>
        <linearGradient id={id + 'bg'} x2="1" y2="1"><stop stopColor="#eaf5ff"/><stop offset="1" stopColor="#c5dfff"/></linearGradient>
        <linearGradient id={id + 'face'} x2="1" y2="1"><stop stopColor="#45c6ff"/><stop offset=".55" stopColor="#1677db"/><stop offset="1" stopColor="#093d91"/></linearGradient>
        <linearGradient id={id + 'side'} x2="1" y2="1"><stop stopColor="#174e9c"/><stop offset="1" stopColor="#092d5b"/></linearGradient>
        <pattern id={id + 'grid'} width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0v18" fill="none" stroke="#6ea7df" strokeOpacity=".22"/></pattern>
      </defs>
      <rect width="320" height="178" fill={fill('bg')}/>
      <rect width="320" height="178" fill={fill('grid')}/>
      <ellipse cx="161" cy="151" rx="86" ry="11" fill="#3979c4" opacity=".16"/>
      {kind === 'digital' && <g>
        <path d="m72 51 133-19 27 13-132 22z" fill="#5e9cde"/>
        <path d="m205 32 27 13v75l-27-12z" fill={fill('side')}/>
        <path d="m72 51 133-19v76L72 128z" fill="#164b98"/>
        <path d="m80 57 117-17v61L80 119z" fill={fill('face')}/>
        <path d="m91 102 23-26 17 12 25-36 30 42" fill="none" stroke="#9af0ff" strokeWidth="4" strokeLinejoin="round"/>
        <path d="m125 120 25-4v21l-25 4z" fill="#2765ac"/>
        <path d="m109 142 50-8 18 5-50 8z" fill="#184d94"/>
        <circle cx="182" cy="58" r="5" fill="#b1f0ff"/>
      </g>}
      {kind === 'social' && <g>
        <path d="m116 36 62-9 14 9v99l-63 10-13-8z" fill={fill('side')}/>
        <path d="m116 36 63-9v101l-63 10z" fill="#1965b9"/>
        <path d="m122 44 51-8v85l-51 8z" fill={fill('face')}/>
        <path d="m130 53 35-5v30l-35 5z" fill="#b5ebff" opacity=".8"/>
        <path d="m130 78 12-15 8 8 8-13 7 16z" fill="#3389d6"/>
        <path d="m130 93 30-5m-30 12 22-3" stroke="#b5ebff" strokeWidth="3"/>
        <path d="m181 72 33-5 9 5v24l-34 6-8-5z" fill="#14529e"/>
        <path d="m181 72 33-5v23l-33 7z" fill="#4cc9ff"/>
        <path d="M191 78c4-5 8-1 9 1 2-4 7-7 9-3 3 5-5 12-9 15-4-2-13-7-9-13z" fill="#fff"/>
      </g>}
      {kind === 'video' && <g>
        <path d="m82 69 93-15 35 17-94 17z" fill="#64b4ef"/>
        <path d="m82 69 34 19v46l-34-18z" fill="#1a58a6"/>
        <path d="m116 88 94-17v46l-94 17z" fill={fill('face')}/>
        <path d="m115 65 8-20 37-6 13 18-9 2-10-12-24 4-6 12z" fill="#12478c"/>
        <path d="m201 78 27-5 16 9v30l-27 6-16-8z" fill={fill('side')}/>
        <ellipse cx="229" cy="95" rx="14" ry="21" fill="#1f72ca" transform="rotate(12 229 95)"/>
        <ellipse cx="231" cy="95" rx="9" ry="15" fill="#07336e" transform="rotate(12 231 95)"/>
        <path d="m128 101 25-5m-25 12 17-3" stroke="#a9eaff" strokeWidth="3"/>
      </g>}
      {kind === 'event' && <g>
        <path d="m66 124 104-22 82 23-106 24z" fill="#286abd"/>
        <path d="m66 124 80 25v7l-80-25z" fill="#164988"/>
        <path d="m146 149 106-24v7l-106 24z" fill="#0d356e"/>
        <path d="m91 62 78-17 51 14-80 19z" fill="#4baef4"/>
        <path d="m91 62 49 16v53l-49-15z" fill="#1657a4"/>
        <path d="m140 78 80-19v54l-80 18z" fill={fill('side')}/>
        <path d="m148 83 64-15v37l-64 15z" fill={fill('face')}/>
        <path d="m158 105 13-20 14 10 16-21" stroke="#aff2ff" strokeWidth="3" fill="none"/>
        <path d="m96 65 5 2v48l-5-2zm12 4 5 2v48l-5-2z" fill="#53b7f4"/>
      </g>}
    </svg>
  )
}
