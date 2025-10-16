"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function LearnPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-(--color-secondary) p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="rounded-2xl">
            <CardContent className="p-0">
              <Image
                src="/images/partner-product.png"
                alt="Course Image"
                width={1200}
                height={800}
                className="w-full h-80 md:h-[28rem] object-cover rounded-2xl"
              />
            </CardContent>
          </Card>

          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-5xl font-bold">Title</h1>
            <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
              industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
              scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into
              electronic typesetting, remaining essentially unchanged.
            </p>

            <div className="mt-8 flex gap-3">
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="rounded-full bg-red-500 hover:bg-red-500/90 shadow-md">
                    View Description
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl p-0 overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="bg-(--color-secondary) p-6 md:p-10">
                      <div className="relative h-64 md:h-[28rem] w-full rounded-2xl overflow-hidden flex items-center justify-center">
                        <Image
                          src="/images/partner-product.png"
                          alt="Course Image"
                          width={1200}
                          height={800}
                          className="absolute inset-0 h-full w-full object-cover opacity-90"
                        />
                        <span className="relative z-10 text-xl md:text-2xl font-semibold text-white drop-shadow">
                          Course Image
                        </span>
                      </div>
                    </div>
                    <div className="p-6 md:p-10">
                      <DialogHeader>
                        <DialogTitle className="text-3xl md:text-5xl font-bold">Title</DialogTitle>
                      </DialogHeader>
                      <p className="mt-6 text-sm md:text-base leading-relaxed text-muted-foreground">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. It was popularised in
                        the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently
                        with desktop publishing software.
                      </p>
                      <div className="mt-10">
                        <Button
                          asChild
                          size="lg"
                          className="rounded-full bg-red-500 hover:bg-red-500/90 text-white shadow-lg"
                          onClick={() => setOpen(false)}
                        >
                          <Link href="/learn/1">Start Learning</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline" className="rounded-full bg-transparent" asChild>
                <Link href="/learn/1">Skip to Player</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Simple suggestions row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="rounded-2xl">
            <CardContent className="p-4">
              <Image
                src="/images/partner-product.png"
                alt="Course"
                width={800}
                height={600}
                className="w-full h-40 object-cover rounded-xl"
              />
              <div className="mt-3 flex items-center justify-between">
                <div className="font-medium">Course {i + 1}</div>
                <Button size="sm" asChild className="rounded-full">
                  <Link href="/learn/1">Learn</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
