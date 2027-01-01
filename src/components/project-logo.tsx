// Each project's own app icon. The title beside it says the name, so a screen reader skips the picture.

function StrutLogo() {
  return (
    <svg viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#050b16" />
      <rect x="20" y="29" width="12.75" height="42" rx="4" fill="#e0624f" />
      <rect x="35.75" y="54.2" width="12.75" height="16.8" rx="4" fill="#f4f6f8" />
      <rect x="51.5" y="29" width="12.75" height="42" rx="4" fill="#e0624f" />
      <rect x="67.25" y="54.2" width="12.75" height="16.8" rx="4" fill="#f4f6f8" />
    </svg>
  );
}

function EarlyBootsLogo() {
  return (
    <svg viewBox="-13.44 -8.38 266.76 266.76">
      <rect x="-13.44" y="-8.38" width="266.76" height="266.76" fill="#22093a" />
      <path fill="#ffffff" d="M120 8C161.02 8 190.59 36.62 192.88 77.08L150 44L120 72L92 42L47.22 75.58C50.28 35.91 81.42 8 120 8ZM192.77 91.99C191.97 102.79 189.68 112.09 187.38 120.84L150 92L120 120L92 90L51.28 120.54C49.14 111.55 47.43 101.96 47 90.75L92 57L120 87L150 59L192.77 91.99Z" />
      <path fill="#ffdc2e" d="M60.45 208C59.62 204.86 59.13 201.53 59 198C58.61 190.13 58.99 183.2 59.35 176.58C59.91 166.37 60.43 156.92 58 146C57.04 142.17 56.01 138.4 54.97 134.63C54.83 134.12 54.69 133.6 54.55 133.09L92 105L120 135L150 107L184.18 133.37C183.22 137.57 182.43 141.74 182 146C180.96 155.4 182.09 163.71 183.28 172.35C184.36 180.26 185.48 188.44 185 198C184.87 201.53 184.35 204.86 183.46 208H166C166 183.15 145.85 163 121 163C96.15 163 76 183.15 76 208ZM91 208C91 191.43 104.43 178 121 178C137.57 178 151 191.43 151 208Z" />
      <path fill="#ffffff" d="M177.65 220C167.36 234.21 147.11 242 122 242C95.49 242 75.8 234.21 65.97 220H177.65Z" />
    </svg>
  );
}

function AndagainLogo() {
  return (
    <svg viewBox="0 0 160 160">
      <rect x="0" y="0" width="160" height="160" rx="0" fill="#161616" />
      <rect x="6" y="24" width="148" height="112" rx="22" fill="#FFD400" />
      <rect x="29" y="31" width="102" height="98" rx="8" fill="#161616" />
      <rect x="14" y="50" width="5" height="60" rx="2.5" fill="#161616" />
      <rect x="141" y="50" width="5" height="60" rx="2.5" fill="#161616" />
      <g transform="translate(34 59.45) scale(0.4380952380952381 0.5479066666666668)">
        <rect x="17" y="4" width="50" height="24" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="75" y="10" width="20" height="16" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="103" y="12" width="43" height="22" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="153" y="2" width="58" height="27" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="13" y="48" width="54" height="24" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="75" y="42" width="44" height="22" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="127" y="48" width="20" height="16" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
        <rect x="155" y="45" width="56" height="28" rx="6" fill="#FF5A3C" transform="skewX(-9)" />
      </g>
    </svg>
  );
}

const LOGOS = { strut: StrutLogo, "early-boots": EarlyBootsLogo, andagain: AndagainLogo };

export type LogoName = keyof typeof LOGOS;

export function ProjectLogo({ name }: { name: LogoName }) {
  const Logo = LOGOS[name];
  return (
    <span className="project-logo" aria-hidden="true">
      <Logo />
    </span>
  );
}
