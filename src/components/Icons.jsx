const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

function Svg({ size = 20, children, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      {children}
    </svg>
  );
}

export function ArrowRight(props) {
  return (
    <Svg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" {...strokeProps} />
    </Svg>
  );
}

export function ArrowLeft(props) {
  return (
    <Svg {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" {...strokeProps} />
    </Svg>
  );
}

export function Bowl(props) {
  return (
    <Svg {...props}>
      <path d="M3 12h18a9 9 0 0 1-18 0Z" {...strokeProps} />
      <path d="M8 8c0-1.7 1.5-2 1.5-3.6M12.5 8c0-1.7 1.5-2 1.5-3.6" {...strokeProps} />
    </Svg>
  );
}

export function Check(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 12.5l5 5 10-11" {...strokeProps} strokeWidth={2.6} />
    </Svg>
  );
}

export function Plus(props) {
  return (
    <Svg {...props}>
      <path d="M12 5v14M5 12h14" {...strokeProps} strokeWidth={2.4} />
    </Svg>
  );
}

export function Minus(props) {
  return (
    <Svg {...props}>
      <path d="M5 12h14" {...strokeProps} strokeWidth={2.4} />
    </Svg>
  );
}

export function Close(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6L6 18" {...strokeProps} strokeWidth={2.2} />
    </Svg>
  );
}

export function Chili(props) {
  return (
    <Svg {...props}>
      <path
        d="M15.4 7.2c2.8.4 4.5 2.4 4.1 5.1-.8 4.7-6.7 8.4-12.4 7.4-.8-.1-1.5-.5-1.9-1.1 3.1.2 5.9-1.4 7.6-4.2 1-1.7 1.7-3.7 1.8-6 .1-.5.4-.9.8-1.2Z"
        fill="currentColor"
      />
      <path d="M15.4 7.2c-.2-2 1.2-3.7 3.4-4.2" {...strokeProps} strokeWidth={2.2} />
    </Svg>
  );
}

export function Leaf(props) {
  return (
    <Svg {...props}>
      <path d="M5 19c0-8 5-13 14-14 0 9-4 14-11 14-1.2 0-2.2 0-3-.3" {...strokeProps} />
      <path d="M5 19c3-5 6-8 10-10" {...strokeProps} />
    </Svg>
  );
}

export function Info(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" {...strokeProps} />
      <path d="M12 11v5" {...strokeProps} />
      <circle cx="12" cy="8" r="1.2" fill="currentColor" />
    </Svg>
  );
}

export function Bag(props) {
  return (
    <Svg {...props}>
      <path d="M5 8h14l-1 12H6L5 8Z" {...strokeProps} />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" {...strokeProps} />
    </Svg>
  );
}

export function Scooter(props) {
  return (
    <Svg {...props}>
      <circle cx="6" cy="17" r="2.5" {...strokeProps} />
      <circle cx="18" cy="17" r="2.5" {...strokeProps} />
      <path d="M8.5 17h7M14 5h3l1.5 9.5M9 9h5l3 8M6 8.5h2.5V12" {...strokeProps} />
    </Svg>
  );
}

export function Cash(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" {...strokeProps} />
      <circle cx="12" cy="12" r="2.5" {...strokeProps} />
      <path d="M6.5 9.5h.01M17.5 14.5h.01" {...strokeProps} strokeWidth={2.4} />
    </Svg>
  );
}

export function QrCode(props) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="6" height="6" rx="1" {...strokeProps} />
      <rect x="14" y="4" width="6" height="6" rx="1" {...strokeProps} />
      <rect x="4" y="14" width="6" height="6" rx="1" {...strokeProps} />
      <path
        d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"
        fill="currentColor"
      />
    </Svg>
  );
}

export function Bank(props) {
  return (
    <Svg {...props}>
      <path d="M3 9.5 12 4l9 5.5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" {...strokeProps} />
    </Svg>
  );
}

export function Clock(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" {...strokeProps} />
      <path d="M12 7v5l3.5 2" {...strokeProps} />
    </Svg>
  );
}

export function MapPin(props) {
  return (
    <Svg {...props}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" {...strokeProps} />
      <circle cx="12" cy="10" r="2.5" {...strokeProps} />
    </Svg>
  );
}

export function Star(props) {
  return (
    <Svg {...props}>
      <path
        d="M12 2c.7 6.3 3 8.6 9.3 9.3-6.3.7-8.6 3-9.3 9.3-.7-6.3-3-8.6-9.3-9.3C9 10.6 11.3 8.3 12 2Z"
        fill="currentColor"
      />
    </Svg>
  );
}

export function WhatsAppIcon({ size = 20, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.89 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.23-6.16-3.48-8.41Z" />
    </svg>
  );
}
