import { Gamepad2, Gift, Headphones, Joystick, Laptop, Mouse, Package, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'gamepad-2': Gamepad2,
  mouse: Mouse,
  gift: Gift,
  joystick: Joystick,
  laptop: Laptop,
  headphones: Headphones,
}

export function CategoryIcon({ name, className }: { name: string | null; className?: string }) {
  const Icon = (name && ICONS[name]) || Package
  return <Icon className={className} />
}
