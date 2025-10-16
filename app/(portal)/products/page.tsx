"use client"

import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { SearchInput } from "@/components/search-input"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function ProductsPage() {
  const products = new Array(9).fill(0).map((_, i) => ({
    id: i + 1,
    title: "Smart Watch",
    rating: 4.0,
    count: i % 2 ? "120K+" : "200K+",
  }))

  const trainings = new Array(6).fill(0).map((_, i) => ({
    id: i + 1,
    title: `Training ${i + 1}`,
    rating: 4.5 - (i * 0.1),
    count: `${(i + 1) * 50}K+`,
  }))

  const [currentProductIndex, setCurrentProductIndex] = useState(0)
  const [currentTrainingIndex, setCurrentTrainingIndex] = useState(0)

  const cardsPerView = 3

  const nextProducts = () => {
    setCurrentProductIndex((prev) => 
      prev + cardsPerView >= products.length ? 0 : prev + cardsPerView
    )
  }

  const prevProducts = () => {
    setCurrentProductIndex((prev) => 
      prev - cardsPerView < 0 ? products.length - (products.length % cardsPerView || cardsPerView) : prev - cardsPerView
    )
  }

  const nextTrainings = () => {
    setCurrentTrainingIndex((prev) => 
      prev + cardsPerView >= trainings.length ? 0 : prev + cardsPerView
    )
  }

  const prevTrainings = () => {
    setCurrentTrainingIndex((prev) => 
      prev - cardsPerView < 0 ? trainings.length - (trainings.length % cardsPerView || cardsPerView) : prev - cardsPerView
    )
  }

  const visibleProducts = products.slice(currentProductIndex, currentProductIndex + cardsPerView)
  const visibleTrainings = trainings.slice(currentTrainingIndex, currentTrainingIndex + cardsPerView)

  return (
    <div className="space-y-8 overflow-x-hidden">
      <div className="flex items-center gap-4">
        <SearchInput className="flex-1" />
        <Button asChild className="bg-(--color-primary) text-(--color-primary-foreground) shadow">
          <a href="/products/new">Add New Products</a>
        </Button>
      </div>

      {/* My Products Section */}
      <section className="rounded-3xl bg-(--color-secondary) p-6 md:p-10 overflow-hidden">
        <div className="flex items-center justify-center mb-6">
          <h2 className="text-2xl font-bold text-center">My Products</h2>
        </div>
        
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevProducts}
            className="h-12 w-12 flex-shrink-0"
            disabled={currentProductIndex === 0}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <div className="flex gap-4 justify-center items-stretch w-full max-w-4xl mx-auto overflow-hidden">
            {visibleProducts.map((p) => (
              <div key={p.id} className="w-[250px] flex-shrink-0">
                <ProductCard
                  id={p.id}
                  title={p.title}
                  rating={p.rating}
                  count={p.count}
                  ctaLabel="Manage"
                  href={`/products/${p.id}`}
                />
              </div>
            ))}
          </div>
          
          <Button
            variant="outline"
            size="icon"
            onClick={nextProducts}
            className="h-12 w-12 flex-shrink-0"
            disabled={currentProductIndex + cardsPerView >= products.length}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </section>

      {/* My Business Trainings Section */}
      <section className="rounded-3xl bg-(--color-secondary) p-6 md:p-10 overflow-hidden">
        <div className="flex items-center justify-center mb-6">
          <h2 className="text-2xl font-bold text-center">My Business Trainings</h2>
        </div>
        
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevTrainings}
            className="h-12 w-12 flex-shrink-0"
            disabled={currentTrainingIndex === 0}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <div className="flex gap-4 justify-center items-stretch w-full max-w-4xl mx-auto overflow-hidden">
            {visibleTrainings.map((t) => (
              <div key={t.id} className="w-[250px] flex-shrink-0">
                <ProductCard
                  id={t.id}
                  title={t.title}
                  rating={t.rating}
                  count={t.count}
                  ctaLabel="View Training"
                  // Redirect to learn page instead of individual training pages
                  href="/learn"
                />
              </div>
            ))}
          </div>
          
          <Button
            variant="outline"
            size="icon"
            onClick={nextTrainings}
            className="h-12 w-12 flex-shrink-0"
            disabled={currentTrainingIndex + cardsPerView >= trainings.length}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </section>
    </div>
  )
}