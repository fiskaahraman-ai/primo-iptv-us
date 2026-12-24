// Own logo mark: a lamp-lit "P" inside a rounded square, drawn as inline SVG.
export function LogoMark({ size = 34 }) {
  return (
    <svg className="pmo-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="12" fill="#D87A3B" />
      <path d="M16 36V13h10.5a7.5 7.5 0 0 1 0 15H16" fill="none" stroke="#16100C" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="35" cy="35" r="3" fill="#16100C" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="pmo-logo">
      <LogoMark />
      <span className="pmo-logo-word">Primo <span>IPTV</span></span>
    </span>
  );
}
