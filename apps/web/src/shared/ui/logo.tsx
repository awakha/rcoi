interface LogoProps {
  /** Белый круг для синего фона */
  isInverted?: boolean;
}

export function Logo({ isInverted }: LogoProps) {
  const [circle, sign, ring] = isInverted
    ? ['#fff', '#00447b', '#8db7da']
    : ['#00447b', '#fff', '#c9ced3'];

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-11.5 shrink-0">
      <circle cx="50" cy="50" r="48.5" fill={circle} stroke={ring} strokeWidth="3" />
      <path fill={sign} d="M6.6 32H12V41H3.9Z" />
      <path
        fill="none"
        stroke={sign}
        strokeWidth="9"
        d="M10 36.5H35.5a8.5 8.5 0 0 1 0 17H24M24 32V69M56 32V64.5H84V74M75.5 32V64.5"
      />
    </svg>
  );
}
