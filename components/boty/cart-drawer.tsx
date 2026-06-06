"use client"

import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { useCart } from "./cart-context"
import { productsData, getProductPricing } from "@/lib/product-data"

export function CartDrawer() {
  const { items, removeItem, updateQuantity, isOpen, setIsOpen, itemCount, subtotal } = useCart()

  const shipping = 0
  const total = subtotal + shipping

  // Calculate total original MRP and discount saved
  const mrpSubtotal = items.reduce((sum, item) => {
    const product = productsData.find(p => p.id === item.productId)
    const pricing = product ? getProductPricing(product.basePrice, item.size, product.discountPercent) : { originalPrice: item.price }
    return sum + (pricing.originalPrice * item.quantity)
  }, 0)

  const totalDiscountSaved = mrpSubtotal - subtotal

  return (
    <Drawer open={isOpen} onOpenChange={setIsOpen} direction="right">
      <DrawerContent className="h-full w-full max-w-full md:max-w-[50vw] md:w-[50vw] bg-[#F7F4EF]">
        <DrawerHeader className="border-b border-border/50 p-6 md:p-10 py-3.5 md:py-6">
          <DrawerTitle className="font-serif text-2xl md:text-3xl">Cart</DrawerTitle>
          <DrawerDescription className="text-sm md:text-base">{itemCount} {itemCount === 1 ? 'item' : 'items'}</DrawerDescription>
        </DrawerHeader>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <ShoppingBag className="w-16 h-16 text-muted-foreground/45 mb-4 animate-pulse" />
              <p className="text-muted-foreground font-serif text-lg">Your cart is empty</p>
              <DrawerClose asChild>
                <button
                  type="button"
                  className="mt-6 text-primary hover:underline text-base font-medium"
                >
                  Continue Shopping
                </button>
              </DrawerClose>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => {
                const product = productsData.find(p => p.id === item.productId)
                const pricing = product ? getProductPricing(product.basePrice, item.size, product.discountPercent) : { originalPrice: item.price, discountPercent: 0 }

                return (
                  <div key={item.id} className="flex gap-6 items-start pb-6 border-b border-border/30">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 md:w-28 md:h-28 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-base md:text-lg text-foreground mb-0.5 font-semibold">
                        {item.name} - {item.size}
                      </h3>
                      <p className="text-muted-foreground mb-3 text-xs md:text-sm line-clamp-1">{item.description}</p>
                      
                      {/* Price & Discount */}
                      <div className="text-xs md:text-sm mb-4 flex items-center flex-wrap gap-1.5">
                        <span style={{ textDecoration: "line-through", color: "#999" }}>
                          ${pricing.originalPrice} MRP
                        </span>
                        <span className="text-muted-foreground">|</span>
                        <span className="font-medium text-foreground">${item.price}</span>
                        <span className="text-primary font-semibold text-xs md:text-sm ml-0.5">
                          ({pricing.discountPercent}% OFF)
                        </span>
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-border rounded-full bg-background/50">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-muted botanitual-transition rounded-l-full"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3.5 text-xs md:text-sm font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-muted botanitual-transition rounded-r-full"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 text-muted-foreground hover:text-destructive botanitual-transition"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Line Total */}
                    <div className="text-right flex-shrink-0 min-w-[65px]">
                      <p className="font-semibold text-foreground text-sm md:text-base">${item.price * item.quantity}</p>
                      <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5">Total</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <DrawerFooter className="border-t border-border/50 p-6 md:p-10 gap-4 md:gap-6">
            {/* Summary */}
            <div className="space-y-3 text-sm md:text-base">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal (MRP)</span>
                <span>${mrpSubtotal}</span>
              </div>
              <div className="flex justify-between text-primary font-semibold">
                <span>Saved Discount</span>
                <span>-${totalDiscountSaved}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between text-lg md:text-xl font-bold text-foreground pt-3.5 border-t border-border/50">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>

            {/* Checkout Link & Button */}
            <div className="flex flex-col gap-3 md:gap-4 mt-2">
              <Link href="/checkout" onClick={() => setIsOpen(false)} className="w-full">
                <button
                  type="button"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-full font-medium text-sm md:text-base hover:bg-primary/90 botanitual-transition"
                >
                  Checkout
                </button>
              </Link>

              <DrawerClose asChild>
                <button
                  type="button"
                  className="w-full border border-border text-foreground py-4 rounded-full font-medium text-sm md:text-base hover:bg-muted botanitual-transition"
                >
                  Continue Shopping
                </button>
              </DrawerClose>
            </div>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  )
}
