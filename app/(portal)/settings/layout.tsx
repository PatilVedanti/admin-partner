"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { User2, Bell, BadgeInfo } from "lucide-react"

const subnav = [
  { href: "/settings/general", label: "General Details", icon: BadgeInfo },
  { href: "/settings/profile", label: "Profile", icon: User2 },
  { href: "/settings/notification", label: "Notification", icon: Bell },
]

export default function SettingsLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
      <aside className="rounded-2xl bg-(--color-secondary) p-4">
        <div className="text-sm text-muted-foreground mb-3">MENU</div>
        <nav className="space-y-2">
          {subnav.map(({ href, label, icon: Icon }) => {
            const active = pathname?.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                  active ? "bg-background font-medium shadow" : "hover:bg-background"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>
      <section className="space-y-6">{children}</section>
    </div>
  )
}
