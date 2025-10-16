"use client"

import Image from "next/image"

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 bg-background/70 backdrop-blur border-b">
      <div className="flex items-center justify-between px-6 md:px-8 h-16">
        <div className="md:hidden font-semibold">ICB Portal</div>
        <div className="hidden md:block" />
        <div className="flex items-center gap-3">
          <Image src="/images/avatar.png" alt="User avatar" width={32} height={32} className="rounded-full" />
          <div className="text-sm leading-tight">
            <div className="font-medium">Kanchan Patil</div>
            <div className="text-xs text-muted-foreground">Employee ID - xxxxxxx</div>
          </div>
        </div>
      </div>
    </header>
  )
}
