"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ListFilter } from "lucide-react"

const options = [
  "Sort By Price ↑",
  "Sort By Price ↓",
  "Sort By Popularity ↑",
  "Sort By Popularity ↓",
  "Sort By Arrival ↑",
  "Sort By Arrival ↓",
]

export function SortDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" className="rounded-full" title="Sort">
          <ListFilter className="mr-2 h-4 w-4" />
          Sort
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Sort</DialogTitle>
        </DialogHeader>
        <div className="divide-y rounded-xl overflow-hidden">
          {options.map((o, i) => (
            <button
              key={o}
              className={`w-full text-left px-4 py-3 hover:bg-secondary ${i === 1 ? "text-sky-600 font-medium" : ""}`}
            >
              {o}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
