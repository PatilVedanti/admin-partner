"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ProductCard({
  id,
  title,
  rating,
  count,
  ctaLabel,
  href,
}: {
  id: number
  title: string
  rating: number
  count: string
  ctaLabel: string
  href: string
}) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardContent className="p-3">
        <Link href={href} className="block">
          <Image
            src="/images/partner-product.png"
            alt={title}
            width={400}
            height={320}
            className="rounded-xl w-full object-cover"
          />
        </Link>
        <div className="mt-3">
          <div className="flex items-center justify-between">
            <div className="font-semibold">{title}</div>
            <div className="text-sm text-muted-foreground">{rating.toFixed(1)}</div>
          </div>
          <div className="text-xs text-muted-foreground mt-1">{count}</div>
          <div className="mt-3">
            <Button asChild variant="secondary" className="rounded-full">
              <Link href={href}>{ctaLabel}</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
