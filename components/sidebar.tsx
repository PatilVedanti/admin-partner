"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Package, LineChart, Building2, Users, BookOpen, Settings } from "lucide-react"

const items = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/products", label: "Product", icon: Package },
  { href: "/reports", label: "Report", icon: LineChart },
  { href: "/company", label: "Company details", icon: Building2 },
  { href: "/clients", label: "Clients", icon: Users },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/settings", label: "Setting", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="hidden md:flex w-60 shrink-0 border-r bg-background/60 backdrop-blur">
      <div className="p-6 space-y-8 w-full">
        <div>
          <div className="text-lg font-semibold">HELLO, Kanchan !</div>
          <div className="text-xs text-muted-foreground mt-1">Have a wonderful day !!</div>
        </div>

        <nav className="space-y-2">
          {items.map(({ href, label, icon: Icon }) => {
            const active = pathname?.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                  active ? "bg-secondary font-medium" : "hover:bg-secondary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-8">
          <div className="text-sm text-muted-foreground">Support Manager</div>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted" />
            <div>
              <div className="text-sm font-medium">Atharv Savant</div>
              <div className="text-xs text-muted-foreground">+91 xxxxxxxxxx</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
