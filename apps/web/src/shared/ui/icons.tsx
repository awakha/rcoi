import type { ComponentProps } from 'react';

type IconProps = ComponentProps<'svg'>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const MoonIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </Icon>
);

export const SunIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </Icon>
);

export const EyeIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);

export const MenuIcon = (props: IconProps) => (
  <Icon strokeWidth="2" {...props}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Icon>
);

export const CloseIcon = (props: IconProps) => (
  <Icon strokeWidth="2.2" {...props}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Icon>
);

export const ChevronIcon = (props: IconProps) => (
  <Icon width="16" height="16" strokeWidth="2.6" {...props}>
    <path d="M5 9l7 7 7-7" />
  </Icon>
);

export const ArrowIcon = (props: IconProps) => (
  <Icon width="20" height="14" viewBox="0 0 20 14" strokeWidth="2" strokeLinecap="butt" {...props}>
    <path d="M0 7h18M12 1l6 6-6 6" />
  </Icon>
);

export const CheckIcon = (props: IconProps) => (
  <Icon width="16" height="16" strokeWidth="3" {...props}>
    <path d="M4 12.5l5.5 5.5L20 7" />
  </Icon>
);
