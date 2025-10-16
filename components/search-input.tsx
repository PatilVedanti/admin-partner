"use client"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export function SearchInput({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Input placeholder="Search Products, category, and so on.." className="rounded-full pl-5 pr-10 shadow-sm" />
      <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
    </div>
  )
}
