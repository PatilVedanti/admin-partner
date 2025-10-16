"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { AlignCenterHorizontal as AdjustmentsHorizontal } from "lucide-react"

export function FilterDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" className="rounded-full" title="Filter">
          <AdjustmentsHorizontal className="mr-2 h-4 w-4" />
          Filter
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Price</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-6">
          {/* Left rail */}
          <div className="space-y-4 pr-6 border-r">
            {["Product Type", "Brand", "Price", "Type 4", "Type 5", "Type 6"].map((t, i) => (
              <div key={t} className={`font-medium pb-2 border-b ${i === 2 ? "text-sky-600 border-sky-200" : ""}`}>
                {t}
              </div>
            ))}
          </div>
          {/* Right panel */}
          <div className="space-y-4">
            <Slider defaultValue={[40]} max={100} step={1} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Minimum" />
              <Input placeholder="Maximum" />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
