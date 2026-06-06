"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Tag } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useCart } from "@/components/boty/cart-context"
import { productsData, getProductPricing } from "@/lib/product-data"

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart()
  const [mounted, setMounted] = useState(false)
  const [promoCode, setPromoCode] = useState("")
  const [promoApplied, setPromoApplied] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#F7F4EF]">
        <Header />
        <div className="pt-32 pb-20 flex justify-center items-center">
          <div className="animate-pulse text-[#666] font-sans">Loading Cart...</div>
        </div>
        <Footer />
      </main>
    )
  }

  const shipping = 0
  const total = subtotal + shipping

  // Calculate total original MRP and discount saved
  const mrpSubtotal = items.reduce((sum, item) => {
    const product = productsData.find(p => p.id === item.productId)
    const pricing = product ? getProductPricing(product.basePrice, item.size, product.discountPercent) : { originalPrice: item.price }
    return sum + (pricing.originalPrice * item.quantity)
  }, 0)

  const totalDiscountSaved = mrpSubtotal - subtotal

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      setPromoApplied(true)
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F4EF] text-[#666]">
      <Header />

      <div className="pt-32 pb-20">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-[60px]">
          {/* Header */}
          <h1 className="font-serif text-[48px] text-[#1a1a1a] mb-12 leading-tight">
            Cart
          </h1>

          {items.length === 0 ? (
            <div className="bg-white rounded-[8px] p-12 text-center botanitual-shadow flex flex-col items-center">
              <ShoppingBag className="w-16 h-16 text-[#999] mb-4" />
              <h2 className="font-serif text-2xl text-[#1a1a1a] mb-2">Your cart is empty</h2>
              <p className="text-[#666] mb-8 font-sans">Looks like you haven&apos;t added any products to your ritual yet.</p>
              <Link
                href="/shop"
                style={{ backgroundColor: "#556B4D", height: "48px" }}
                className="inline-flex items-center justify-center px-8 rounded-[8px] text-white font-sans text-[16px] font-medium transition-opacity hover:opacity-90"
              >
                Go to Shop
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* Left Column: Cart Items (60%) */}
              <div className="w-full lg:w-[60%] space-y-5">
                {items.map((item) => {
                  const product = productsData.find(p => p.id === item.productId)
                  const pricing = product ? getProductPricing(product.basePrice, item.size, product.discountPercent) : { originalPrice: item.price, discountPercent: 0 }

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-[12px] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
                      style={{
                        boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
                        border: "1px solid rgba(0,0,0,0.04)"
                      }}
                    >
                      {/* Product Image & Info Group */}
                      <div className="flex gap-5 items-center flex-1">
                        <div className="relative w-[88px] h-[88px] flex-shrink-0 rounded-[10px] overflow-hidden bg-[#EFE9DF]">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          {/* Product name with size */}
                          <h3 className="font-serif text-[20px] text-[#1a1a1a] font-normal leading-snug mb-1">
                            {item.name}
                            <span className="text-[14px] text-[#888] font-sans ml-2">— {item.size}</span>
                          </h3>
                          <p className="text-xs text-[#666] font-sans mb-2.5 line-clamp-1">{item.description}</p>
                          
                          {/* Price & Discount */}
                          <div className="font-sans text-[15px] text-[#1a1a1a] flex items-center gap-1.5 flex-wrap">
                            <span style={{ textDecoration: "line-through", color: "#999" }}>
                              ${pricing.originalPrice}
                            </span>
                            <span className="font-semibold">${item.price}</span>
                            <span className="text-[#556B4D] font-semibold text-[13px] ml-0.5">
                              ({pricing.discountPercent}% OFF)
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Controls & Total Group */}
                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 pt-4 sm:pt-0 border-t border-[#EFE9DF] sm:border-0">
                        {/* Line Total — bolder and larger */}
                        <div className="text-left sm:text-right">
                          <span className="font-sans text-[18px] font-bold text-[#1a1a1a] block">
                            ${item.price * item.quantity}
                          </span>
                          <span className="text-[11px] text-[#999] font-sans">Line Total</span>
                        </div>

                        {/* Quantity controls & Remove */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border border-[#EFE9DF] rounded-full bg-white overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 hover:bg-[#F7F4EF] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5 text-[#666]" />
                            </button>
                            <span className="px-2.5 font-sans text-[14px] font-medium text-[#1a1a1a] min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 hover:bg-[#F7F4EF] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5 text-[#666]" />
                            </button>
                          </div>

                          {/* Remove button with text */}
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="flex items-center gap-1.5 px-2.5 py-1.5 text-[#999] hover:text-[#A65D57] hover:bg-red-50 rounded-md transition-colors font-sans text-[13px]"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Continue Shopping */}
                <div className="pt-4">
                  <Link
                    href="/shop"
                    style={{ borderColor: "#556B4D", color: "#556B4D" }}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[8px] border bg-white font-sans text-[15px] font-medium hover:bg-[#F7F4EF] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Right Column: Order Summary (40%) — STICKY */}
              <div className="w-full lg:w-[40%] lg:sticky lg:top-28" style={{ alignSelf: "flex-start" }}>
                {/* Promo Code Section */}
                <div
                  className="bg-white rounded-[12px] p-5 mb-5"
                  style={{
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
                    border: "1px solid rgba(0,0,0,0.04)"
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-[#556B4D]" />
                    <span className="font-sans text-[14px] text-[#1a1a1a] font-medium">Have a discount code?</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoApplied(false) }}
                      placeholder="Enter promo code"
                      className="flex-1 px-4 py-2.5 rounded-[8px] border border-[#EFE9DF] bg-[#F7F4EF] font-sans text-[14px] text-[#1a1a1a] placeholder:text-[#bbb] focus:outline-none focus:border-[#556B4D] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      style={{ backgroundColor: promoApplied ? "#556B4D" : "transparent", color: promoApplied ? "#fff" : "#556B4D", borderColor: "#556B4D" }}
                      className="px-5 py-2.5 rounded-[8px] border font-sans text-[14px] font-medium transition-all hover:bg-[#556B4D] hover:text-white"
                    >
                      {promoApplied ? "Applied ✓" : "Apply"}
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="mt-2 text-[12px] text-[#556B4D] font-sans">Promo code applied successfully!</p>
                  )}
                </div>

                {/* Order Summary Card */}
                <div
                  className="bg-[#EFE9DF] rounded-[12px] p-6"
                  style={{
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
                  }}
                >
                  <h2 className="font-serif text-2xl text-[#1a1a1a] mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-8 font-sans text-[15px]">
                    <div className="flex justify-between items-center">
                      <span className="text-[#666]">Subtotal (MRP)</span>
                      <span className="text-[#1a1a1a] font-medium">${mrpSubtotal}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[#666]">Saved Discount</span>
                      <span className="text-[#556B4D] font-semibold">-${totalDiscountSaved}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[#666]">Shipping</span>
                      <span className="text-[#1a1a1a] font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                    </div>
                    
                    {/* Total — focal point */}
                    <div className="flex justify-between items-center pt-5 mt-1 border-t-2 border-[#556B4D]/20">
                      <span className="text-[#1a1a1a] font-bold text-[20px]">Total</span>
                      <span className="text-[#556B4D] font-bold text-[24px]">${total}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Link
                    href="/checkout"
                    style={{ backgroundColor: "#556B4D", height: "52px" }}
                    className="w-full text-white font-sans text-[16px] font-semibold rounded-[8px] transition-all hover:opacity-90 hover:shadow-lg flex items-center justify-center"
                  >
                    Checkout
                  </Link>

                  {/* Security note */}
                  <p className="text-center text-[12px] text-[#999] font-sans mt-3">
                    🔒 Secure checkout · 30-day returns
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
