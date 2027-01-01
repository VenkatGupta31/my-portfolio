export default function EngineeringIllustration() {
  return (
    <div className="engineering-illustration" aria-hidden="true">
      <div className="illustration-bar">
        <span className="illustration-dots"><i /><i /><i /></span>
        <span>System architecture</span>
      </div>
      <svg viewBox="0 0 520 360" role="presentation" className="block w-full">
        <defs>
          <pattern id="architecture-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38506a" strokeWidth="0.7" />
          </pattern>
          <linearGradient id="core-fill" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#147da9" />
            <stop offset="1" stopColor="#174567" />
          </linearGradient>
          <filter id="core-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <rect width="520" height="360" fill="url(#architecture-grid)" />
        <g fill="none" stroke="#5189a8" strokeWidth="2">
          <path d="M 150 99 H 190 Q 202 99 202 111 V 149 Q 202 161 214 161 H 225" />
          <path d="M 150 265 H 190 Q 202 265 202 253 V 211 Q 202 199 214 199 H 225" />
          <path d="M 295 161 H 306 Q 318 161 318 149 V 111 Q 318 99 330 99 H 370" />
          <path d="M 295 199 H 306 Q 318 199 318 211 V 253 Q 318 265 330 265 H 370" />
        </g>
        <g className="architecture-pulses" fill="none" stroke="#67d8ff" strokeWidth="2.5" strokeDasharray="5 13">
          <path d="M 150 99 H 190 Q 202 99 202 111 V 149 Q 202 161 214 161 H 225" />
          <path d="M 295 199 H 306 Q 318 199 318 211 V 253 Q 318 265 330 265 H 370" />
        </g>
        <rect x="221" y="141" width="78" height="78" rx="18" fill="#38bdf8" opacity=".38" filter="url(#core-glow)" />
        <rect x="214" y="134" width="92" height="92" rx="18" fill="url(#core-fill)" stroke="#67d8ff" strokeWidth="1.5" />
        <g stroke="#d9f5ff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="m 244 164 -10 9 10 9 m 32 -18 10 9 -10 9 m -10 -22 -12 26" />
        </g>
        <text x="260" y="211" textAnchor="middle" fill="#e0f5ff" fontSize="11" fontWeight="600">Platform</text>
        {[
          { x: 20, y: 65, label: 'AI models', icon: 'M 0 0 L 10 0 M 5 -5 L 5 5 M -2 -4 L 12 4 M -2 4 L 12 -4' },
          { x: 20, y: 231, label: 'Interfaces', icon: 'M 0 -5 H 12 V 5 H 0 Z M 0 -2 H 12' },
          { x: 370, y: 65, label: 'API services', icon: 'M 0 -4 H 12 V 0 H 0 Z M 0 2 H 12 V 6 H 0 Z' },
          { x: 370, y: 231, label: 'Data storage', icon: 'M 0 -3 Q 6 -8 12 -3 V 4 Q 6 9 0 4 Z M 0 -3 Q 6 2 12 -3' }
        ].map(({ x, y, label, icon }) => (
          <g key={label} transform={`translate(${x} ${y})`}>
            <rect width="130" height="68" rx="11" fill="#152b40" stroke="#45637b" />
            <g transform="translate(18 20)" stroke="#75d7ff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={icon} />
            </g>
            <text x="15" y="51" fill="#e0edf8" fontSize="13" fontWeight="600">{label}</text>
          </g>
        ))}
      </svg>
      <div className="illustration-caption">
        <span><i /> Connected systems</span>
        <span>Architecture overview</span>
      </div>
    </div>
  )
}
