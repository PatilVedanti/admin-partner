"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState } from "react"

// QR Code Generator Component
function QRCodeGenerator({ value, size = 180 }: { value: string; size?: number }) {
  const [qrCodeUrl, setQrCodeUrl] = useState("")

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        // Using a QR code generation service
        const encodedValue = encodeURIComponent(value)
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedValue}&format=png&margin=10`
        setQrCodeUrl(qrUrl)
      } catch (error) {
        console.error('Error generating QR code:', error)
        // Fallback to a placeholder if QR generation fails
        setQrCodeUrl("/placeholder.svg?height=180&width=180&text=QR+Error")
      }
    }

    generateQRCode()
  }, [value, size])

  return (
    <div className="rounded-xl bg-white shadow w-48 h-48 flex items-center justify-center p-2">
      {qrCodeUrl ? (
        <img
          src={qrCodeUrl}
          alt="QR Code"
          width={size}
          height={size}
          className="rounded-lg"
        />
      ) : (
        <div className="text-sm text-gray-500">Generating QR...</div>
      )}
    </div>
  )
}

// Product data - you can replace this with your actual data source
const products = [
  {
    id: "123",
    name: "Smart Watch: IPX 6 Waterproof",
    image: "/images/partner-product.png",
    badges: ["ICB Choice", "Customers Choice"],
    baseLink: "careforbharat.org/pro?pid="
  },
  {
    id: "124", 
    name: "Wireless Earbuds: Pro Edition",
    image: "/images/partner-product.png",
    badges: ["Best Seller", "New"],
    baseLink: "careforbharat.org/pro?pid="
  },
  {
    id: "125",
    name: "Fitness Tracker: Advanced",
    image: "/images/partner-product.png", 
    badges: ["ICB Choice", "Limited Time"],
    baseLink: "careforbharat.org/pro?pid="
  }
]

export default function ReferPage({ searchParams }: { searchParams: { product?: string } }) {
  const [selectedProduct, setSelectedProduct] = useState(products[0])
  const [userCode] = useState("123") // This would typically come from user session

  // Generate referral link with product ID and user code
  const referralLink = `${selectedProduct.baseLink}${selectedProduct.id}&cid=${userCode}`

  // Handle product selection from URL params or default
  useEffect(() => {
    if (searchParams.product) {
      const product = products.find(p => p.id === searchParams.product)
      if (product) {
        setSelectedProduct(product)
      }
    }
  }, [searchParams.product])

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Check out ${selectedProduct.name}`,
          text: `I found this amazing product: ${selectedProduct.name}`,
          url: referralLink,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(referralLink)
        alert('Referral link copied to clipboard!')
      } catch (error) {
        console.log('Error copying to clipboard:', error)
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = referralLink
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
        alert('Referral link copied to clipboard!')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Product Selection */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Share Products</h1>
        
        {/* Product Selection Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {products.map((product) => (
            <Button
              key={product.id}
              variant={selectedProduct.id === product.id ? "default" : "outline"}
              onClick={() => setSelectedProduct(product)}
              className={`rounded-full px-4 py-2 ${
                selectedProduct.id === product.id 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              {product.name.split(':')[0]} {/* Show only product name without description */}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left: Product preview */}
          <Card className="rounded-3xl shadow-lg border-0">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-3">{selectedProduct.name}</h2>
                <div className="flex gap-2 flex-wrap">
                  {selectedProduct.badges.map((badge, index) => (
                    <Badge 
                      key={index}
                      className={`text-white px-3 py-1 rounded-full ${
                        index === 0 ? 'bg-sky-500' : 'bg-red-500'
                      }`}
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Product Details */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <h3 className="font-semibold text-gray-800">Product Features:</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• High quality materials</li>
                  <li>• 1 year warranty</li>
                  <li>• Free shipping</li>
                  <li>• 30-day return policy</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Right: Referral card */}
          <div className="flex flex-col items-center gap-6 p-6">
            {/* User Info */}
            <div className="text-center space-y-3">
              {/* <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                <AvatarImage src="/images/avatar.jpg" alt="User" />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xl font-bold">
                  U
                </AvatarFallback>
              </Avatar> */}
              <div className="space-y-1">
                {/* <div className="text-2xl font-extrabold text-gray-800">Username</div> */}
                <div className="text-sm text-gray-500">Share this product and earn rewards!</div>
              </div>
            </div>

            {/* QR Code */}
            <div className="text-center space-y-3">
              <QRCodeGenerator value={referralLink} size={200} />
              <div className="text-sm text-gray-500 font-medium">
                Scan QR Code to View Product
              </div>
            </div>

            {/* Referral Link */}
            <div className="w-full max-w-md space-y-3">
              <div className="text-sm font-medium text-gray-700 text-center">
                Or Share the Referral Link:
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-lg border border-gray-200">
                <div className="flex-1">
                  <div className="text-sm text-gray-600 font-mono truncate">
                    {referralLink}
                  </div>
                </div>
                <Button 
                  onClick={handleShare}
                  size="sm" 
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-2 font-medium shadow-md"
                >
                  Share
                </Button>
              </div>
            </div>

            {/* Share Stats */}
            <Card className="w-full max-w-md border-0 shadow-lg">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">24</div>
                    <div className="text-xs text-gray-500">Shares</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">12</div>
                    <div className="text-xs text-gray-500">Clicks</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">3</div>
                    <div className="text-xs text-gray-500">Sales</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}