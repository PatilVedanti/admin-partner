// app/dashboard/page.tsx
"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { SearchInput } from "@/components/search-input"
import { Search, TrendingUp, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useState, useRef } from "react"

type KPICardProps = { 
  label: string; 
  value: string;
  progress: number;
}

function KPICard({ label, value, progress }: KPICardProps) {
  const circumference = 2 * Math.PI * 50;
  
  return (
    <div className="relative flex flex-col items-center">
      <div
        className={cn(
          "relative h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40",
          "rounded-full bg-blue-50/80 backdrop-blur-sm",
          "flex items-center justify-center",
          "border-2 border-blue-100/60",
          "transform transition-all duration-300 hover:scale-105",
          "shadow-lg"
        )}
      >
        <svg className="absolute inset-[-12px] h-[calc(100%+24px)] w-[calc(100%+24px)] transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="50"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-blue-100/60"
          />
          <circle
            cx="50%"
            cy="50%"
            r="50"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (progress / 100) * circumference}
            strokeLinecap="round"
            className="text-blue-500 transition-all duration-1000 ease-out"
          />
        </svg>

        <div className="relative z-10 text-center">
          <div className="text-[11px] sm:text-xs font-semibold text-gray-700 mb-1">{label}</div>
          <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">{value}</div>
        </div>
      </div>
    </div>
  )
}

function HeroBanner() {
  const [progressValues, setProgressValues] = useState([0, 0, 0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressValues([
        Math.floor(Math.random() * 30) + 70,
        Math.floor(Math.random() * 40) + 60,
        Math.floor(Math.random() * 35) + 65
      ]);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-background px-3 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-4 lg:px-10">
      <div 
        className="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
        style={{
          backgroundImage: "linear-gradient(to bottom right, rgba(59, 130, 246, 0.85), rgba(37, 99, 235, 0.9)), url('/images/hero-bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        
        <span className="pointer-events-none absolute left-6 top-6 hidden text-white/30 sm:block text-xl">{"×"}</span>
        <span className="pointer-events-none absolute left-1/3 top-10 hidden text-white/30 sm:block text-lg">{"×"}</span>
        <span className="pointer-events-none absolute left-[15%] top-1/2 hidden h-6 w-6 rounded-full border-2 border-white/40 sm:block" />
        <span className="pointer-events-none absolute left-[45%] top-[30%] hidden h-8 w-8 rounded-full border-2 border-white/40 sm:block" />

        <div className="relative z-10 max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl mb-2">
            {"Welcome to ICB !"}
          </h2>
        </div>

        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block -mr-4 lg:-mr-8">
          <div className="relative h-full w-[280px] lg:w-[350px] xl:w-[380px]">
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2 h-28 w-28 lg:h-32 lg:w-32 rounded-full border-4 border-white/50" />
            
            <div className="relative h-full w-full -mt-4">
              <Image
                src={"/images/partner-hero.png"}
                alt="Team members"
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 350px, 280px"
                className="object-contain object-right"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-[-3.5rem] sm:mt-[-4rem] grid grid-cols-3 gap-4 px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="flex justify-start">
          <KPICard 
            label="Revenue" 
            value="1500" 
            progress={progressValues[0]}
          />
        </div>
        
        <div className="flex justify-center transform translate-y-[-1.5rem] sm:translate-y-[-2rem]">
          <KPICard 
            label="Total Customers" 
            value="1500" 
            progress={progressValues[1]}
          />
        </div>
        
        <div className="flex justify-end">
          <KPICard 
            label="Products" 
            value="10" 
            progress={progressValues[2]}
          />
        </div>
      </div>
    </section>
  )
}

function BarGraphSection() {
  const monthlySales = [
    { month: 'Jan', sales: 12000 },
    { month: 'Feb', sales: 19000 },
    { month: 'Mar', sales: 15000 },
    { month: 'Apr', sales: 22000 },
    { month: 'May', sales: 18000 },
    { month: 'Jun', sales: 25000 },
    { month: 'Jul', sales: 21000 },
    { month: 'Aug', sales: 28000 },
    { month: 'Sep', sales: 24000 },
    { month: 'Oct', sales: 30000 },
    { month: 'Nov', sales: 26000 },
    { month: 'Dec', sales: 35000 }
  ];

  const maxSales = Math.max(...monthlySales.map(item => item.sales));
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Calculate statistics
  const totalSales = monthlySales.reduce((sum, item) => sum + item.sales, 0);
  const averageSales = Math.round(totalSales / monthlySales.length);
  const highestMonth = monthlySales.reduce((max, item) => item.sales > max.sales ? item : max, monthlySales[0]);

  const getBarColor = (sales: number) => {
    const percentage = (sales / maxSales) * 100;
    if (percentage > 80) return "from-green-500 to-emerald-600";
    if (percentage > 60) return "from-blue-500 to-cyan-600";
    if (percentage > 40) return "from-indigo-500 to-blue-600";
    return "from-purple-500 to-indigo-600";
  };

  return (
    <section className="rounded-3xl bg-white p-6 sm:p-8 md:p-10 mx-4 sm:mx-0 shadow-lg border">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Monthly Sales Overview</h3>
          <p className="text-sm text-gray-600 mt-1">Track your sales performance and growth trends</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
              <DollarSign size={16} />
              Total
            </div>
            <div className="font-bold text-gray-800">${(totalSales / 1000).toFixed(0)}K</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
              <TrendingUp size={16} />
              Average
            </div>
            <div className="font-bold text-gray-800">${(averageSales / 1000).toFixed(0)}K</div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
              🏆 Peak
            </div>
            <div className="font-bold text-gray-800">{highestMonth.month}</div>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-gray-500 py-2">
          <span>${(maxSales / 1000).toFixed(0)}K</span>
          <span>${(maxSales * 0.75 / 1000).toFixed(0)}K</span>
          <span>${(maxSales * 0.5 / 1000).toFixed(0)}K</span>
          <span>${(maxSales * 0.25 / 1000).toFixed(0)}K</span>
          <span>$0</span>
        </div>

        {/* Bars Container - Fixed height container */}
        <div className="ml-12 h-64 relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {[0, 0.25, 0.5, 0.75, 1].map((position, index) => (
              <div
                key={index}
                className="border-t border-gray-200"
              />
            ))}
          </div>

          {/* Bars positioned absolutely */}
          <div className="absolute bottom-0 left-0 right-0 h-full flex items-end justify-between gap-2 sm:gap-3 md:gap-4">
            {monthlySales.map((item, index) => {
              const barHeight = (item.sales / maxSales) * 100;
              return (
                <div 
                  key={item.month} 
                  className="flex flex-col items-center flex-1 relative group"
                  onMouseEnter={() => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                  style={{ height: '100%' }}
                >
                  {/* Tooltip */}
                  {hoveredBar === index && (
                    <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap z-10 shadow-lg">
                      <div className="font-semibold">{item.month} 2024</div>
                      <div>Sales: ${item.sales.toLocaleString()}</div>
                      {/* Tooltip arrow */}
                      <div className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
                    </div>
                  )}

                  {/* Bar - positioned at bottom */}
                  <div 
                    className={cn(
                      "w-full rounded-t transition-all duration-300 cursor-pointer relative",
                      "bg-gradient-to-t hover:shadow-lg",
                      getBarColor(item.sales),
                      hoveredBar === index && "transform scale-105"
                    )}
                    style={{ 
                      height: `${barHeight}%`,
                      minHeight: '12px'
                    }}
                  >
                    {/* Bar value label */}
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      ${(item.sales / 1000).toFixed(0)}K
                    </div>
                  </div>

                  {/* X-axis labels */}
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-full text-center">
                    <span className="text-xs font-medium text-gray-600">
                      {item.month}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-12 pt-6 border-t border-gray-200 gap-4">
        <div className="flex items-center text-sm text-gray-600">
          <div className="w-3 h-3 bg-gradient-to-t from-blue-500 to-cyan-600 rounded mr-2"></div>
          Monthly Sales (USD)
          <div className="w-3 h-3 bg-gradient-to-t from-green-500 to-emerald-600 rounded mx-4 mr-2"></div>
          High Performance
        </div>
      </div>
    </section>
  )
}

function SliderSection({ title, items, ctaLabel, hrefPrefix, isTraining = false }: { 
  title: string; 
  items: Array<{ id: number; title: string; rating: number; count: string }>;
  ctaLabel: string;
  hrefPrefix: string;
  isTraining?: boolean;
}) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)

  const slidesToShow = {
    base: 1,
    sm: 2,
    lg: 3
  }

  const getSlidesToShow = () => {
    if (typeof window === 'undefined') return slidesToShow.base
    if (window.innerWidth >= 1024) return slidesToShow.lg
    if (window.innerWidth >= 640) return slidesToShow.sm
    return slidesToShow.base
  }

  const maxSlide = Math.max(0, items.length - getSlidesToShow())

  const nextSlide = () => {
    setCurrentSlide(current => Math.min(current + 1, maxSlide))
  }

  const prevSlide = () => {
    setCurrentSlide(current => Math.max(current - 1, 0))
  }

  useEffect(() => {
    const updateSlidesToShow = () => {
      const newMaxSlide = Math.max(0, items.length - getSlidesToShow())
      if (currentSlide > newMaxSlide) {
        setCurrentSlide(newMaxSlide)
      }
    }

    window.addEventListener('resize', updateSlidesToShow)
    return () => window.removeEventListener('resize', updateSlidesToShow)
  }, [currentSlide, items.length])

  return (
    <section className="rounded-3xl bg-(--color-secondary) p-4 sm:p-6 md:p-10 mx-4 sm:mx-0">
      <div className="relative">
        {/* Previous Button */}
        <button
          aria-label="Previous"
          className={`absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 rounded-full border bg-background p-2 shadow md:inline-flex ${
            currentSlide === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'
          }`}
          type="button"
          onClick={prevSlide}
          disabled={currentSlide === 0}
        >
          {"‹"}
        </button>

        {/* Next Button */}
        <button
          aria-label="Next"
          className={`absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 rounded-full border bg-background p-2 shadow md:inline-flex ${
            currentSlide >= maxSlide ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'
          }`}
          type="button"
          onClick={nextSlide}
          disabled={currentSlide >= maxSlide}
        >
          {"›"}
        </button>

        <h3 className="mb-6 text-center text-xl sm:text-2xl font-bold">{title}</h3>
        
        {/* Slider Container */}
        <div className="overflow-hidden">
          <div 
            ref={sliderRef}
            className="flex transition-transform duration-300 ease-in-out gap-4 sm:gap-6"
            style={{
              transform: `translateX(-${currentSlide * (100 / getSlidesToShow())}%)`
            }}
          >
            {items.map((item) => (
              <div 
                key={item.id}
                className="flex-shrink-0"
                style={{
                  width: `calc(${100 / getSlidesToShow()}% - ${(getSlidesToShow() - 1) * 16 / getSlidesToShow()}px)`
                }}
              >
                <ProductCard
                  id={item.id}
                  title={item.title}
                  rating={item.rating}
                  count={item.count}
                  ctaLabel={ctaLabel}
                  // Redirect training courses to /learn page
                  href={isTraining ? "/learn" : `${hrefPrefix}/${item.id}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: maxSlide + 1 }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-blue-500' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function DashboardPage() {
  const products = [
    {
      id: 1,
      title: "Smart Watch",
      rating: 4.0,
      count: "200K+",
    },
    {
      id: 2,
      title: "Wireless Earbuds",
      rating: 4.5,
      count: "150K+",
    },
    {
      id: 3,
      title: "Fitness Tracker",
      rating: 4.2,
      count: "180K+",
    },
    {
      id: 4,
      title: "Bluetooth Speaker",
      rating: 4.3,
      count: "120K+",
    },
    {
      id: 5,
      title: "Phone Case",
      rating: 4.1,
      count: "250K+",
    }
  ]

  const trainingPrograms = [
    {
      id: 1,
      title: "Sales Mastery",
      rating: 4.8,
      count: "5K+ Enrolled",
    },
    {
      id: 2,
      title: "Leadership Skills",
      rating: 4.6,
      count: "3.2K+ Enrolled",
    },
    {
      id: 3,
      title: "Digital Marketing",
      rating: 4.7,
      count: "4.1K+ Enrolled",
    },
    {
      id: 4,
      title: "Financial Planning",
      rating: 4.5,
      count: "2.8K+ Enrolled",
    },
    {
      id: 5,
      title: "Customer Service",
      rating: 4.4,
      count: "3.5K+ Enrolled",
    }
  ]

  return (
    <div className="space-y-8 p-6">
      <div className="flex flex-col sm:flex-row items-center gap-4 px-4 sm:px-0">
        <SearchInput className="flex-1 w-full sm:w-auto" />
        <Button asChild className="bg-(--color-primary) text-(--color-primary-foreground) shadow w-full sm:w-auto">
          <a href="/products/new">Add New Products</a>
        </Button>
        <Button asChild className="bg-green-600 hover:bg-green-700 text-white shadow w-full sm:w-auto">
          <a href="/partners/new">Add New Partner</a>
        </Button>
      </div>

      <HeroBanner />

      <BarGraphSection />

      <SliderSection 
        title="My Products"
        items={products}
        ctaLabel="Manage"
        hrefPrefix="/products"
        isTraining={false}
      />

      <SliderSection 
        title="My Business Training"
        items={trainingPrograms}
        ctaLabel="View Course"
        hrefPrefix="/training"
        isTraining={true} // This will redirect to /learn page
      />
    </div>
  )
}