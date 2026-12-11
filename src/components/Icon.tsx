export type IconName =
  | 'dashboard'
  | 'fund-transfer'
  | 'p2m-payment'
  | 'transactions'
  | 'menu'
  | 'close'

// Simple stroke icons kept inline to avoid an icon-library dependency.
const PATHS: Record<IconName, string> = {
  dashboard: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
  'fund-transfer': 'M4 7h14l-4-4M20 17H6l4 4',
  'p2m-payment': 'M3 9l1.5-5h15L21 9M3 9h18v11H3zM9 20v-6h6v6',
  transactions: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M6 6l12 12M18 6L6 18',
}

interface IconProps {
  name: IconName
  size?: number
}

function Icon({ name, size = 20 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

export default Icon
