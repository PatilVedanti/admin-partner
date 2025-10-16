"use client"

import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/search-input"
import { FilterDialog } from "@/components/filter-dialog"
import { SortDialog } from "@/components/sort-dialog"

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <SearchInput className="flex-1" />
        <FilterDialog />
        <SortDialog />
      </div>

      <Card className="rounded-3xl">
        <CardContent className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center">
            <Image
              src="/images/partner-product.png"
              alt="Smart Watch"
              width={640}
              height={480}
              className="rounded-xl object-cover w-full h-auto"
            />
            <div className="flex gap-2 mt-4">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/50" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/20" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold">Smart Watch: IPX 6 Waterproof</h2>
                <div className="mt-2 flex gap-2">
                  <Badge className="bg-sky-500 text-white">ICB Choice</Badge>
                  <Badge className="bg-red-500 text-white">Customers Choice</Badge>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">4.0</div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">About Product</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {
                  '"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."'
                }
              </p>
              <ul className="list-disc pl-6 text-sm space-y-1">
                <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
                <li>Etiam laoreet urna hendrerit finibus pellentesque.</li>
                <li>Pellentesque vel nisl sit amet eros vulputate tempor id quis libero.</li>
                <li>Nulla eu nunc et lorem iaculis tincidunt.</li>
                <li>Curabitur bibendum eros sit amet dui maximus ullamcorper.</li>
              </ul>
            </div>

            <Button className="rounded-full" onClick={() => router.push(`/refer?product=${id}`)}>
              Refer Product
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
