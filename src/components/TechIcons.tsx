import type { TechTileItem } from '@/data/profile';

export function TechVectorIcon({ id }: { id: TechTileItem['id'] }) {
  const props = {
    className: 'h-7 w-7',
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const
  };

  switch (id) {
    case 'nextjs':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" stroke="#E2E8F0" strokeWidth="1.6" />
          <path
            d="M8.5 16V8.5L16.5 17.5M15.5 8.5V13"
            stroke="#F8FAFC"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="1.8" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#2563EB" />
          <path
            d="M7 10.5H12M9.5 10.5V17M14.2 16.4C14.8 16.9 15.8 17.2 16.7 16.8C17.5 16.5 17.7 15.6 17.1 15C16.5 14.4 14.5 14.2 14.3 12.8C14.1 11.4 15.7 10.7 17.2 11.4"
            stroke="#F8FAFC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cisco':
      return (
        <svg {...props}>
          <path
            d="M4 11V14M7.2 8.5V15.5M10.4 6V16.5M13.6 8.5V15.5M16.8 6V16.5M20 11V14"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M5.5 18.2C9.5 16.4 14.5 16.4 18.5 18.2"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'wireshark':
      return (
        <svg {...props}>
          <rect
            x="3.5"
            y="4"
            width="17"
            height="16"
            rx="3.5"
            fill="#0284C7"
            fillOpacity="0.16"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 15.5C9.2 15.5 10.6 9.5 14 7.5C13.6 10.7 14.3 13.5 17.5 15.5"
            stroke="#7DD3FC"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...props}>
          <path
            d="M12 6C9.3 6 7.6 7.3 7 10C7.9 8.7 9 8.2 10.3 8.5C11.1 8.7 11.7 9.3 12.3 9.9C13.3 10.9 14.5 12 17 12C19.7 12 21.4 10.7 22 8C21.1 9.3 20 9.8 18.7 9.5C17.9 9.3 17.3 8.7 16.7 8.1C15.7 7.1 14.5 6 12 6ZM7 12C4.3 12 2.6 13.3 2 16C2.9 14.7 4 14.2 5.3 14.5C6.1 14.7 6.7 15.3 7.3 15.9C8.3 16.9 9.5 18 12 18C14.7 18 16.4 16.7 17 14C16.1 15.3 15 15.8 13.7 15.5C12.9 15.3 12.3 14.7 11.7 14.1C10.7 13.1 9.5 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'flutter':
      return (
        <svg {...props}>
          <path d="M13.5 3L4.5 12L7.3 14.8L19.1 3H13.5Z" fill="#38BDF8" />
          <path d="M13.5 11.2L8.7 16L13.5 20.8H19.1L14.3 16L19.1 11.2H13.5Z" fill="#0284C7" />
        </svg>
      );
    case 'dart':
      return (
        <svg {...props}>
          <path d="M6 6.5L13.5 3.5L19.5 9.5V17.5L15.5 20.5H8.5L4.5 16.5V9.5L6 6.5Z" fill="#0EA5E9" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M7.5 12H16.5M12 7.5V16.5" stroke="#7DD3FC" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'sqlite':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#F59E0B" strokeWidth="1.6" />
          <path d="M5 6.5V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V6.5" stroke="#F59E0B" strokeWidth="1.6" />
          <path d="M5 12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12" stroke="#F59E0B" strokeWidth="1.5" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...props}>
          <path
            d="M12 2.8L20 7.4V16.6L12 21.2L4 16.6V7.4L12 2.8Z"
            stroke="#22C55E"
            strokeWidth="1.6"
            fill="#22C55E"
            fillOpacity="0.12"
          />
          <path
            d="M9.5 14.8V9.2L14.5 14.8V9.2"
            stroke="#4ADE80"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'csharp':
      return (
        <svg {...props}>
          <path
            d="M12 3L19.8 7.5V16.5L12 21L4.2 16.5V7.5L12 3Z"
            fill="#8B5CF6"
            fillOpacity="0.18"
            stroke="#A78BFA"
            strokeWidth="1.6"
          />
          <path
            d="M11.8 9.2C10.2 8.4 8.2 9.4 8.2 12C8.2 14.6 10.2 15.6 11.8 14.8M14 10V14M16 10V14M13.2 11.2H16.8M13.2 12.8H16.8"
            stroke="#E9D5FF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path
            d="M12 3.5C9.2 3.5 8.8 4.8 8.8 6.8V8.5H13.5V9.5H7C5 9.5 3.8 10.9 3.8 13.3C3.8 15.7 5 17 7 17H8.5V15C8.5 13.2 9.8 11.8 11.7 11.8H15.2C16.7 11.8 17.5 10.8 17.5 9.2V6.8C17.5 4.8 15.8 3.5 12 3.5Z"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <path
            d="M12 20.5C14.8 20.5 15.2 19.2 15.2 17.2V15.5H10.5V14.5H17C19 14.5 20.2 13.1 20.2 10.7C20.2 8.3 19 7 17 7H15.5V9C15.5 10.8 14.2 12.2 12.3 12.2H8.8C7.3 12.2 6.5 13.2 6.5 14.8V17.2C6.5 19.2 8.2 20.5 12 20.5Z"
            stroke="#FACC15"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'git':
      return (
        <svg {...props}>
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.5"
            transform="rotate(45 12 2.5)"
            fill="#F97316"
            fillOpacity="0.18"
            stroke="#F97316"
            strokeWidth="1.5"
          />
          <circle cx="10.5" cy="10" r="1.4" fill="#FB923C" />
          <circle cx="10.5" cy="15.5" r="1.4" fill="#FB923C" />
          <circle cx="14.8" cy="12" r="1.4" fill="#FB923C" />
          <path d="M10.5 11.4V14.1M11.6 10.7L13.7 11.6" stroke="#FB923C" strokeWidth="1.4" />
        </svg>
      );
    case 'linux':
      return (
        <svg {...props}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="#94A3B8" strokeWidth="1.6" />
          <path d="M7.5 10L10 12.2L7.5 14.4M12 14.5H16" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'crypto':
      return (
        <svg {...props}>
          <path
            d="M12 3L19 6V11.5C19 16 16 19.6 12 21C8 19.6 5 16 5 11.5V6L12 3Z"
            fill="#F59E0B"
            fillOpacity="0.15"
            stroke="#F59E0B"
            strokeWidth="1.6"
          />
          <rect x="9.3" y="11" width="5.4" height="4.2" rx="1" stroke="#FCD34D" strokeWidth="1.4" />
          <path d="M10.5 11V9.6C10.5 8.8 11.2 8.2 12 8.2C12.8 8.2 13.5 8.8 13.5 9.6V11" stroke="#FCD34D" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function WorldDotMap() {
  const dots: Array<[number, number]> = [
    [18, 22], [24, 18], [30, 20], [36, 26], [26, 30], [20, 34], [28, 38],
    [34, 48], [38, 56], [40, 66], [36, 74],
    [52, 20], [58, 18], [64, 22], [56, 28], [62, 30],
    [54, 40], [60, 44], [64, 52], [58, 60], [62, 68],
    [72, 20], [80, 18], [88, 22], [96, 24], [104, 20], [112, 22],
    [76, 30], [84, 32], [92, 30], [100, 32], [108, 34],
    [82, 42], [90, 44], [98, 42], [106, 46],
    [94, 54], [102, 56], [108, 60], [104, 72], [112, 74], [118, 70]
  ];

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-subtle/80 bg-canvas/70 p-4"
      aria-hidden="true"
    >
      <svg viewBox="0 0 136 86" className="h-28 w-full opacity-90">
        {dots.map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="1.45"
            fill="#334155"
          />
        ))}
        {/* Active Southeast Asia / Indonesia Node */}
        <circle cx="102" cy="56" r="8" fill="#F59E0B" fillOpacity="0.18" />
        <circle cx="102" cy="56" r="4" fill="#F59E0B" fillOpacity="0.35" />
        <circle cx="102" cy="56" r="2.2" fill="#F59E0B" />
      </svg>
      <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-ink-muted">
        <span>UTC+7 · Remote Ready</span>
        <span className="text-accent">Indonesia Node</span>
      </div>
    </div>
  );
}
