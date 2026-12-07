export function GraduationIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

export function SunIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function MoonIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function SearchIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function EyeIcon({ size = 18, off = false }) {
  if (off) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

const MODULE_PATHS = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  study: (
    <>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </>
  ),
  assignments: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 7h8M8 11h8M8 15h5" />
    </>
  ),
  todo: (
    <>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </>
  ),
  notes: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </>
  ),
  attendance: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  cgpa: (
    <>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </>
  ),
  career: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </>
  ),
  assistant: (
    <>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </>
  ),
  budget: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </>
  ),
  food: (
    <>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </>
  ),
  transport: (
    <>
      <rect x="4" y="3" width="16" height="15" rx="2" />
      <path d="M4 11h16M8 18v3M16 18v3M8 15h.01M16 15h.01" />
    </>
  ),
  map: (
    <>
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" x2="9" y1="3" y2="18" />
      <line x1="15" x2="15" y1="6" y2="21" />
    </>
  ),
  events: (
    <>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </>
  ),
  weather: (
    <>
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </>
  ),
  github: (
    <>
      <path d="m8 9 3 3-3 3M13 15h3" />
      <rect x="3" y="4" width="18" height="16" rx="2" />
    </>
  ),
  packing: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  star: (
    <>
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" />
    </>
  ),
  emergency: (
    <>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    </>
  ),
  fun: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
    </>
  ),
};

export function ModuleIcon({ name = 'dashboard', size = 16 }) {
  const content = MODULE_PATHS[name] || MODULE_PATHS.dashboard;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {content}
    </svg>
  );
}

export function HomeHeroIllustration() {
  return (
    <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Student Survival Kit dark dashboard preview illustration">
      <defs>
        <linearGradient id="heroPurpleGrad" x1="0" y1="0" x2="480" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5946E8" />
          <stop offset="55%" stopColor="#8B45E8" />
          <stop offset="100%" stopColor="#C43DEB" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="448" height="328" rx="22" fill="#050718" stroke="#202B42" strokeWidth="1.5" />
      <rect x="36" y="36" width="408" height="288" rx="16" fill="#10192B" stroke="#202B42" strokeWidth="1.5" />
      <rect x="36" y="36" width="408" height="42" rx="16" fill="#080B18" />
      <line x1="36" y1="78" x2="444" y2="78" stroke="#202B42" strokeWidth="1" />
      <circle cx="62" cy="57" r="4.5" fill="#E11D48" />
      <circle cx="78" cy="57" r="4.5" fill="#F59E0B" />
      <circle cx="94" cy="57" r="4.5" fill="#10B981" />
      <rect x="122" y="51" width="144" height="12" rx="6" fill="#121C30" stroke="#293650" />

      <rect x="56" y="96" width="114" height="74" rx="10" fill="#121C30" stroke="#293650" />
      <text x="70" y="120" fill="#A0ABC0" fontSize="11" fontWeight="600" fontFamily="sans-serif">Attendance</text>
      <text x="70" y="150" fill="#F5F6FA" fontSize="22" fontWeight="700" fontFamily="sans-serif">82.5%</text>

      <rect x="183" y="96" width="114" height="74" rx="10" fill="#121C30" stroke="#293650" />
      <text x="197" y="120" fill="#A0ABC0" fontSize="11" fontWeight="600" fontFamily="sans-serif">CGPA</text>
      <text x="197" y="150" fill="#A78BFA" fontSize="22" fontWeight="700" fontFamily="sans-serif">8.68</text>

      <rect x="310" y="96" width="114" height="74" rx="10" fill="#121C30" stroke="#293650" />
      <text x="324" y="120" fill="#A0ABC0" fontSize="11" fontWeight="600" fontFamily="sans-serif">Savings</text>
      <text x="324" y="150" fill="#34D399" fontSize="22" fontWeight="700" fontFamily="sans-serif">₹3,000</text>

      <rect x="56" y="186" width="241" height="114" rx="10" fill="#0D1628" stroke="#202B42" />
      <text x="72" y="212" fill="#F5F6FA" fontSize="12" fontWeight="700" fontFamily="sans-serif">Today’s Focus</text>
      <rect x="72" y="228" width="192" height="10" rx="5" fill="#172239" />
      <rect x="72" y="228" width="136" height="10" rx="5" fill="#5946E8" />
      <rect x="72" y="249" width="192" height="10" rx="5" fill="#172239" />
      <rect x="72" y="249" width="112" height="10" rx="5" fill="#8B45E8" />
      <rect x="72" y="270" width="192" height="10" rx="5" fill="#172239" />
      <rect x="72" y="270" width="154" height="10" rx="5" fill="#C43DEB" />

      <rect x="310" y="186" width="114" height="114" rx="10" fill="url(#heroPurpleGrad)" />
      <text x="324" y="214" fill="#DCE1EC" fontSize="11" fontWeight="600" fontFamily="sans-serif">Campus Weather</text>
      <text x="324" y="250" fill="#F5F6FA" fontSize="26" fontWeight="700" fontFamily="sans-serif">24°C</text>
      <text x="324" y="276" fill="#F5F6FA" fontSize="11" fontFamily="sans-serif">Clear Sky • Safe</text>
    </svg>
  );
}
