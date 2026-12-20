import React from "react"
import { Ship, Globe2, FileCheck2, Compass, Building2, Stethoscope, type LucideIcon } from "lucide-react"

// Division icons by name (content.json). Only the icons listed here are bundled:
// add the import + entry when a new icon name is used in the content.
const ICONS: Record<string, LucideIcon> = { Ship, Globe2, FileCheck2, Compass, Building2, Stethoscope }

export default function DynamicIcon({ name, size = 22, className, strokeWidth = 1.6 }: { name?: string | null; size?: number; className?: string; strokeWidth?: number }) {
  const Cmp = (name && ICONS[name]) || Globe2
  return <Cmp size={size} className={className} strokeWidth={strokeWidth} />
}
