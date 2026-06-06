"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"
import { useCart } from "@/components/boty/cart-context"
import { CheckCircle2 } from "lucide-react"

export default function OrderConfirmationPage() {
  const { clearCart } = useCart()
  const [orderData, setOrderData] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("botanitual_last_order")
    if (saved) {
      try {
        setOrderData(JSON.parse(saved))
      } catch (e) {}
    } else {
      // Fallback if accessed directly without an order
      const randomOrder = `ORD-${Math.floor(10000000 + Math.random() * 90000000)}`
      setOrderData({ orderId: randomOrder })
    }
    
    // Clear the cart when landing on this page
    clearCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#F7F4EF]">
        <Header />
        <div className="pt-32 pb-20 flex justify-center items-center">
          <div className="animate-pulse text-[#666] font-sans">Loading...</div>
        </div>
        <Footer />
      </main>
    )
  }

  const deliveryDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

  return (
    <main className="min-h-screen bg-[#F7F4EF] text-[#666] flex flex-col">
      <Header />

      <div className="flex-1 flex flex-col justify-center items-center px-6 py-32 mt-10">
        <div className="bg-white rounded-[16px] p-6 sm:p-14 text-center max-w-[600px] w-full botanitual-shadow">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-20 h-20 text-[#556B4D]" />
          </div>
          
          <h1 className="font-serif text-[36px] sm:text-[42px] text-[#1a1a1a] mb-4 leading-tight">
            Order Confirmed!
          </h1>
          
          <p className="font-sans text-[16px] text-[#666] mb-8">
            Thank you for your purchase. Your order has been received and is being processed. 
            {orderData?.email && <><br/>Confirmation email sent to <strong>{orderData.email}</strong></>}
          </p>

          <div className="bg-[#F7F4EF] rounded-[8px] p-6 mb-8 border border-[#EFE9DF] text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
              <div>
                <p className="font-sans text-[14px] text-[#888] mb-1">Order Number</p>
                <p className="font-sans text-[20px] font-semibold text-[#1a1a1a]">
                  {orderData?.orderId || "Processing..."}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-sans text-[14px] text-[#888] mb-1">Estimated Delivery</p>
                <p className="font-sans text-[16px] font-medium text-[#1a1a1a]">Arrives by {deliveryDate}</p>
              </div>
            </div>

            {orderData?.items && orderData.items.length > 0 && (
              <div className="border-t border-[#EFE9DF] pt-6 mb-6">
                <h3 className="font-sans font-semibold text-[#1a1a1a] mb-4">Items Ordered</h3>
                <div className="space-y-4 max-h-[200px] overflow-y-auto pr-2" style={{ scrollbarWidth: "thin" }}>
                  {orderData.items.map((item: any) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="relative w-12 h-12 flex-shrink-0 rounded-[6px] overflow-hidden bg-[#EFE9DF]">
                        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-[14px] font-medium text-[#1a1a1a] leading-tight truncate">{item.name}</p>
                        <p className="font-sans text-[12px] text-[#888]">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-sans font-medium text-[14px] text-[#1a1a1a]">
                        ${item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {orderData?.total !== undefined && (
              <div className="flex justify-between items-center border-t border-[#EFE9DF] pt-4">
                <span className="font-sans font-medium text-[#1a1a1a]">Order Total</span>
                <span className="font-sans font-bold text-[18px] text-[#1a1a1a]">${orderData.total}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href={`/orders/${orderData?.orderId || "demo"}`}
              style={{ borderColor: "#556B4D", color: "#556B4D" }}
              className="inline-flex items-center justify-center w-full rounded-full border bg-white font-sans text-[16px] font-medium transition-all hover:bg-[#F7F4EF] py-4"
            >
              Track your order
            </Link>
            <Link
              href="/shop"
              style={{ backgroundColor: "#556B4D", height: "56px" }}
              className="inline-flex items-center justify-center w-full rounded-full text-white font-sans text-[16px] font-semibold transition-all hover:opacity-90 hover:shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
