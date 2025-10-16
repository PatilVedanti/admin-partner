"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, CheckCircle2, MoreVertical } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function VideoPlayerPage() {
  const sections = [
    { title: "Section Name", videos: Array.from({ length: 6 }).map((_, i) => `Section Video ${i + 1}`) },
    { title: "Section Name", videos: Array.from({ length: 5 }).map((_, i) => `Section Video ${i + 1}`) },
    { title: "Section Name", videos: Array.from({ length: 6 }).map((_, i) => `Section Video ${i + 1}`) },
  ]

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-6">
      {/* Left: Curriculum list */}
      <div>
        <Button asChild variant="outline" className="rounded-full mb-4 bg-transparent">
          <Link href="/learn">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Catalog
          </Link>
        </Button>

        <Card className="rounded-2xl p-0 overflow-hidden">
          <div className="divide-y">
            <Accordion type="multiple" defaultValue={["s0", "s1"]}>
              {sections.map((s, idx) => (
                <AccordionItem key={idx} value={`s${idx}`} className="border-b">
                  <AccordionTrigger className="px-4 py-3 text-left text-sm font-semibold">{s.title}</AccordionTrigger>
                  <AccordionContent className="px-2 pb-2">
                    <ul className="space-y-1">
                      {s.videos.map((v, i) => (
                        <li
                          key={i}
                          className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-muted transition"
                        >
                          <span className="text-sm">{v}</span>
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Card>
      </div>

      {/* Right: Player */}
      <div className="space-y-3">
        <h2 className="text-xl md:text-2xl font-semibold">Video Title</h2>

        <div className="relative rounded-2xl overflow-hidden bg-muted h-[380px] md:h-[480px]">
          <Image
            src="/images/video-poster.jpg"
            alt="Video poster"
            width={1600}
            height={900}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <button
            aria-label="Play"
            className="absolute inset-0 m-auto h-16 w-16 rounded-full bg-red-500 text-white shadow-lg grid place-items-center"
          >
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>

        <div className="relative rounded-xl bg-background/60 p-3 pr-28 border">
          <div className="text-sm">
            <div className="font-medium mb-1">Description</div>
            <p className="text-muted-foreground leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has survived not only five
              centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
            </p>
          </div>

          {/* Resources dropdown on the right edge */}
          <div className="absolute right-3 top-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-full bg-transparent">
                  Resources
                  <MoreVertical className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>Notes</DropdownMenuItem>
                <DropdownMenuItem>Transcript</DropdownMenuItem>
                <DropdownMenuItem>Presentation</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  )
}
