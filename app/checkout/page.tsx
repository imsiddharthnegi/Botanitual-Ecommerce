"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useCart } from "@/components/boty/cart-context"
import { productsData, getProductPricing } from "@/lib/product-data"
import { CreditCard, CheckCircle2, Loader2, AlertCircle } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal } = useCart()
  const [mounted, setMounted] = useState(false)
  const [useShippingForBilling, setUseShippingForBilling] = useState(true)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: ""
  })
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }))
  }

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("botanitual_checkout_form")
    if (saved) {
      try {
        setFormData(JSON.parse(saved))
      } catch (e) {}
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("botanitual_checkout_form", JSON.stringify(formData))
    }
  }, [formData, mounted])

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#F7F4EF]">
        <Header />
        <div className="pt-32 pb-20 flex justify-center items-center">
          <div className="animate-pulse text-[#666] font-sans">Loading Checkout...</div>
        </div>
        <Footer />
      </main>
    )
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '')
    const formatted = val.replace(/(\d{4})/g, '$1 ').trim().substring(0, 19)
    setFormData({...formData, cardNumber: formatted})
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '')
    if (val.length >= 2) {
      val = val.substring(0, 2) + '/' + val.substring(2, 4)
    }
    setFormData({...formData, expiryDate: val})
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 3)
    setFormData({...formData, cvv: val})
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^\d\s\+\-\(\)]/g, '')
    setFormData({...formData, phone: val})
  }

  const phoneDigits = formData.phone.replace(/\D/g, '').length
  const phoneError = formData.phone && phoneDigits < 10 ? "At least 10 digits required" : ""
  const isPhoneValid = phoneDigits >= 10

  const cardError = formData.cardNumber && formData.cardNumber.replace(/\D/g, '').length !== 16 ? "Card number must be 16 digits" : ""
  const expiryError = formData.expiryDate && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate) ? "Invalid expiry format" : ""
  const cvvError = formData.cvv && formData.cvv.length !== 3 ? "CVV must be 3 digits" : ""

  const isCardValid = formData.cardNumber.replace(/\D/g, '').length === 16
  const isExpiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate)
  const isCvvValid = formData.cvv.length === 3

  const isFormValid = !!(
    formData.fullName && formData.email && isPhoneValid && 
    formData.address && formData.city && formData.postalCode && 
    isCardValid && isExpiryValid && isCvvValid
  )

  const shipping = 0
  const total = subtotal + shipping

  const mrpSubtotal = items.reduce((sum, item) => {
    const product = productsData.find(p => p.id === item.productId)
    const pricing = product ? getProductPricing(product.basePrice, item.size, product.discountPercent) : { originalPrice: item.price }
    return sum + (pricing.originalPrice * item.quantity)
  }, 0)

  const totalDiscountSaved = mrpSubtotal - subtotal

  const nameError = touched.fullName && !formData.fullName ? "Full name is required" : ""
  const emailError = touched.email && (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) ? "Valid email is required" : ""
  const addressError = touched.address && !formData.address ? "Address is required" : ""
  const cityError = touched.city && !formData.city ? "City is required" : ""
  const postalCodeError = touched.postalCode && !formData.postalCode ? "Postal code is required" : ""

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid || isSubmitting) return

    setIsSubmitting(true)
    setSubmitError("")

    try {
      // Simulate API call
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // 10% chance to fail
          if (Math.random() < 0.1) {
            reject(new Error("Payment failed. Please try again."))
          } else {
            resolve(true)
          }
        }, 1500)
      })

      setSubmitSuccess(true)

      // Wait a moment to show success state before redirecting
      setTimeout(() => {
        const orderData = {
          orderId: `ORD-${Math.floor(Date.now() / 1000)}`,
          email: formData.email,
          items: items,
          total: total,
          date: Date.now()
        }
        
        localStorage.setItem("botanitual_last_order", JSON.stringify(orderData))
        localStorage.removeItem("botanitual_checkout_form")
        
        router.push("/order-confirmation")
      }, 500)

    } catch (err: any) {
      setSubmitError(err.message || "Payment failed. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F4EF] text-[#666]">
      <Header />

      <div className="pt-32 pb-20">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-[60px]">
          {/* Progress Indicator */}
          <div className="flex items-center gap-2 sm:gap-4 mb-8 font-sans text-sm sm:text-[15px]">
            <Link href="/cart" className="text-[#888] hover:text-[#1a1a1a] transition-colors">Cart</Link>
            <span className="text-[#ccc]">&rarr;</span>
            <span className="text-[#1a1a1a] font-medium bg-[#EFE9DF] px-3 py-1 rounded-full">Checkout</span>
            <span className="text-[#ccc]">&rarr;</span>
            <span className="text-[#888]">Confirmation</span>
          </div>

          <h1 className="font-serif text-[48px] text-[#1a1a1a] mb-12 leading-tight">
            Order Review
          </h1>

          {items.length === 0 ? (
            <div className="bg-white rounded-[8px] p-12 text-center botanitual-shadow">
              <h2 className="font-serif text-2xl text-[#1a1a1a] mb-4">Your cart is empty</h2>
              <Link
                href="/shop"
                style={{ backgroundColor: "#556B4D", height: "48px" }}
                className="inline-flex items-center justify-center px-8 rounded-full text-white font-sans text-[15px] font-medium transition-opacity hover:opacity-90"
              >
                Return to Shop
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Left Column: Forms (60%) */}
              <div className="w-full lg:w-[60%] space-y-10">
                <form id="checkout-form" onSubmit={handleCompleteOrder} className="space-y-10">
                  
                  {/* Shipping Address */}
                  <div className="bg-white rounded-[12px] p-6 sm:p-8 border border-[#EFE9DF] botanitual-shadow">
                    <h2 className="font-serif text-[28px] font-bold text-[#1a1a1a] mb-6">Shipping Address</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="sm:col-span-2 relative pb-1">
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Full Name</label>
                        <input
                          required
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          onBlur={() => handleBlur("fullName")}
                          className={`w-full px-4 py-3 rounded-[8px] border bg-[#F7F4EF] font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors ${nameError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                          placeholder="Jane Doe"
                        />
                        {nameError && <p className="text-red-500 text-[11px] mt-1 font-sans absolute">{nameError}</p>}
                      </div>
                      <div className="relative pb-1">
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Email Address</label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          onBlur={() => handleBlur("email")}
                          className={`w-full px-4 py-3 rounded-[8px] border bg-[#F7F4EF] font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors ${emailError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                          placeholder="jane@example.com"
                        />
                        {emailError && <p className="text-red-500 text-[11px] mt-1 font-sans absolute">{emailError}</p>}
                      </div>
                      <div className="relative pb-1">
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Phone Number</label>
                        <input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          className={`w-full px-4 py-3 rounded-[8px] border bg-[#F7F4EF] font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors ${phoneError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                          placeholder="+1 (555) 000-0000 or your local format"
                        />
                        {phoneError && <p className="text-red-500 text-[11px] mt-1 font-sans absolute">{phoneError}</p>}
                      </div>
                      <div className="sm:col-span-2 relative pb-1">
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Address</label>
                        <input
                          required
                          type="text"
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          onBlur={() => handleBlur("address")}
                          className={`w-full px-4 py-3 rounded-[8px] border bg-[#F7F4EF] font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors ${addressError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                          placeholder="123 Botanitual Lane"
                        />
                        {addressError && <p className="text-red-500 text-[11px] mt-1 font-sans absolute">{addressError}</p>}
                      </div>
                      <div className="relative pb-1">
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">City</label>
                        <input
                          required
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({...formData, city: e.target.value})}
                          onBlur={() => handleBlur("city")}
                          className={`w-full px-4 py-3 rounded-[8px] border bg-[#F7F4EF] font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors ${cityError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                          placeholder="New York"
                        />
                        {cityError && <p className="text-red-500 text-[11px] mt-1 font-sans absolute">{cityError}</p>}
                      </div>
                      <div className="relative pb-1">
                        <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Postal Code</label>
                        <input
                          required
                          type="text"
                          value={formData.postalCode}
                          onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                          onBlur={() => handleBlur("postalCode")}
                          className={`w-full px-4 py-3 rounded-[8px] border bg-[#F7F4EF] font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors ${postalCodeError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                          placeholder="10001"
                        />
                        {postalCodeError && <p className="text-red-500 text-[11px] mt-1 font-sans absolute">{postalCodeError}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="bg-white rounded-[12px] p-6 sm:p-8 border border-[#EFE9DF] botanitual-shadow">
                    <h2 className="font-serif text-[28px] font-bold text-[#1a1a1a] mb-6">Payment Method</h2>
                    
                    <div className="bg-[#F7F4EF] rounded-[8px] p-6 border border-[#EFE9DF] mb-6">
                      <div className="flex items-center gap-3 mb-6">
                        <CreditCard className="w-5 h-5 text-[#556B4D]" />
                        <span className="font-medium text-[#1a1a1a] font-sans text-[15px]">Credit Card</span>
                      </div>
                      
                      <div className="space-y-5">
                        <div className="relative">
                          <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Card Number</label>
                          <div className="relative">
                            <input
                              required
                              type="text"
                              value={formData.cardNumber}
                              onChange={handleCardNumberChange}
                              className={`w-full px-4 py-3 rounded-[8px] border bg-white font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors pr-10 ${cardError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                              placeholder="•••• •••• •••• ••••"
                            />
                            {isCardValid && <CheckCircle2 className="w-5 h-5 text-[#556B4D] absolute right-3 top-1/2 -translate-y-1/2" />}
                          </div>
                          {cardError && <p className="text-red-500 text-xs mt-1.5 font-sans absolute">{cardError}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-5 pt-3">
                          <div className="relative">
                            <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">Expiry Date</label>
                            <div className="relative">
                              <input
                                required
                                type="text"
                                value={formData.expiryDate}
                                onChange={handleExpiryChange}
                                className={`w-full px-4 py-3 rounded-[8px] border bg-white font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors pr-10 ${expiryError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                                placeholder="MM/YY"
                              />
                              {isExpiryValid && <CheckCircle2 className="w-5 h-5 text-[#556B4D] absolute right-3 top-1/2 -translate-y-1/2" />}
                            </div>
                            {expiryError && <p className="text-red-500 text-xs mt-1.5 font-sans absolute">{expiryError}</p>}
                          </div>
                          <div className="relative">
                            <label className="block text-sm font-medium text-[#1a1a1a] mb-2 font-sans">CVV</label>
                            <div className="relative">
                              <input
                                required
                                type="text"
                                value={formData.cvv}
                                onChange={handleCvvChange}
                                className={`w-full px-4 py-3 rounded-[8px] border bg-white font-sans text-[15px] text-[#1a1a1a] focus:outline-none transition-colors pr-10 ${cvvError ? 'border-red-400 focus:border-red-500' : 'border-[#EFE9DF] focus:border-[#556B4D]'}`}
                                placeholder="123"
                              />
                              {isCvvValid && <CheckCircle2 className="w-5 h-5 text-[#556B4D] absolute right-3 top-1/2 -translate-y-1/2" />}
                            </div>
                            {cvvError && <p className="text-red-500 text-xs mt-1.5 font-sans absolute">{cvvError}</p>}
                          </div>
                        </div>
                      </div>
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${useShippingForBilling ? 'bg-[#556B4D] border-[#556B4D]' : 'bg-white border-[#EFE9DF] group-hover:border-[#556B4D]'}`}>
                        {useShippingForBilling && (
                          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 5L4.5 8.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={useShippingForBilling}
                        onChange={() => setUseShippingForBilling(!useShippingForBilling)}
                      />
                      <span className="font-sans text-[15px] text-[#1a1a1a]">Use shipping address as billing address</span>
                    </label>
                  </div>
                </form>
              </div>

              {/* Right Column: Order Summary (40%) */}
              <div className="w-full lg:w-[40%] lg:sticky lg:top-28">
                <div className="bg-white rounded-[12px] p-6 sm:p-8" style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)" }}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-2xl text-[#1a1a1a]">Order Summary</h2>
                    <Link href="/cart" className="text-sm font-sans text-[#556B4D] hover:underline font-medium">Edit cart</Link>
                  </div>
                  
                  {/* Items List */}
                  <div className="space-y-4 mb-8">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 items-start pb-4 border-b border-[#EFE9DF] last:border-0 last:pb-0">
                        <div className="relative w-[60px] h-[60px] flex-shrink-0 rounded-[8px] overflow-hidden bg-[#EFE9DF]">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-sans font-medium text-[15px] text-[#1a1a1a] leading-tight mb-1">{item.name}</h4>
                          <p className="font-sans text-[13px] text-[#888]">Qty: {item.quantity} · {item.size}</p>
                        </div>
                        <div className="font-sans font-medium text-[15px] text-[#1a1a1a]">
                          ${item.price * item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr className="border-[#EFE9DF] mb-6" />

                  {/* Totals */}
                  <div className="space-y-4 mb-8 font-sans text-[15px]">
                    <div className="flex justify-between items-center">
                      <span className="text-[#666]">Subtotal (MRP)</span>
                      <span className="text-[#1a1a1a] font-medium">${mrpSubtotal}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[#666]">Saved Discount</span>
                      <span className="text-[#556B4D] font-semibold">-${totalDiscountSaved}</span>
                    </div>
                    
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-[#666]">Shipping</span>
                        <span className="text-[13px] text-[#888] mt-1">Arrives by {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                      </div>
                      <span className="text-[#1a1a1a] font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                    </div>
                    
                    <div className="flex justify-between items-center pt-5 mt-1 border-t-2 border-[#556B4D]/20">
                      <span className="text-[#1a1a1a] font-bold text-[20px]">Total</span>
                      <span className="text-[#556B4D] font-bold text-[24px]">${total}</span>
                    </div>
                  </div>

                  {/* Submit Button & Messages */}
                  <div className="flex flex-col gap-4">
                    {submitError && (
                      <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-md font-sans text-[14px]">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p>{submitError}</p>
                      </div>
                    )}
                    
                    {submitSuccess && (
                      <div className="flex items-center gap-2 text-[#556B4D] bg-[#556B4D]/10 p-3 rounded-md font-sans text-[14px]">
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                        <p>Order processed successfully! Redirecting...</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      form="checkout-form"
                      disabled={!isFormValid || isSubmitting || submitSuccess}
                      style={{ backgroundColor: (isFormValid && !isSubmitting && !submitSuccess) ? "#556B4D" : "#ccc", height: "56px" }}
                      className={`w-full text-white font-sans text-[16px] font-semibold rounded-full transition-all flex items-center justify-center gap-2 ${(isFormValid && !isSubmitting && !submitSuccess) ? 'hover:opacity-90 hover:shadow-lg' : 'cursor-not-allowed opacity-70'}`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processing...
                        </>
                      ) : submitSuccess ? (
                        "Success ✓"
                      ) : (
                        "Complete Order"
                      )}
                    </button>
                  </div>
                  
                  <div className="mt-6 space-y-3 font-sans text-[14px]">
                    <p className="flex items-center justify-center gap-2 text-[#556B4D] font-medium">
                      <span className="text-lg">✓</span> 30-day money-back guarantee
                    </p>
                    <p className="flex items-center justify-center gap-2 text-[#556B4D] font-medium">
                      <span className="text-lg">🚚</span> Free shipping on all orders
                    </p>
                    <p className="text-center text-[12px] text-[#999] flex items-center justify-center gap-1.5 pt-4 border-t border-[#EFE9DF]">
                      <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 0C2.23858 0 0 2.23858 0 5V6H1V5C1 2.79086 2.79086 1 5 1C7.20914 1 9 2.79086 9 5V6H10V5C10 2.23858 7.76142 0 5 0ZM0 6H10V12H0V6Z" fill="#999999"/>
                      </svg>
                      Payments are secure and encrypted
                    </p>
                  </div>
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
