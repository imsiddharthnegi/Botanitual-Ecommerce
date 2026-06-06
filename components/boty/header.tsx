"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag, Search, User } from "lucide-react"
import { CartDrawer } from "./cart-drawer"
import { useCart } from "./cart-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { setIsOpen, itemCount } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 backdrop-blur-md rounded-lg py-0 my-0 animate-scale-fade-in bg-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.32)]" style={{ boxShadow: 'rgba(0, 0, 0, 0.1) 0px 10px 50px' }}>
        <div className="flex justify-between items-center h-[68px] lg:grid lg:grid-cols-3">
          {/* Left: Logo */}
          <div className="flex items-center justify-start gap-4">
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden p-2 text-foreground/80 hover:text-foreground botanitual-transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            
            <Link href="/">
              <h1 className="font-serif text-xl sm:text-2xl md:text-3xl tracking-wider text-foreground">Botanitual</h1>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center justify-center gap-5">
            <Link
              href="/shop"
              className="text-sm font-semibold tracking-wide text-foreground/70 hover:text-foreground botanitual-transition whitespace-nowrap"
            >
              Shop
            </Link>
            <Link
              href="/#why-us"
              className="text-sm font-semibold tracking-wide text-foreground/70 hover:text-foreground botanitual-transition whitespace-nowrap"
            >
              Why Us
            </Link>
            <Link
              href="/#our-promise"
              className="text-sm font-semibold tracking-wide text-foreground/70 hover:text-foreground botanitual-transition whitespace-nowrap"
            >
              Our Promise
            </Link>
            <Link
              href="/#kind-words"
              className="text-sm font-semibold tracking-wide text-foreground/70 hover:text-foreground botanitual-transition whitespace-nowrap"
            >
              Testimonials
            </Link>
            <Link
              href="/#footer"
              className="text-sm font-semibold tracking-wide text-foreground/70 hover:text-foreground botanitual-transition whitespace-nowrap"
            >
              Contact
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end gap-1 sm:gap-4">
            <button
              type="button"
              className="p-2 text-foreground/70 hover:text-foreground botanitual-transition"
              aria-label="Search"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <Link
              href="/account"
              className="p-2 text-foreground/70 hover:text-foreground botanitual-transition"
              aria-label="Account"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative p-2 text-foreground/70 hover:text-foreground botanitual-transition"
              aria-label="Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0 -right-0 w-4 h-4 bg-primary text-primary-foreground text-[10px] flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <CartDrawer />

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden botanitual-transition ${
            isMenuOpen ? "max-h-[400px] pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-border/50">
            <Link
              href="/shop"
              className="text-lg font-medium tracking-wide text-foreground/70 hover:text-foreground botanitual-transition"
            >
              Shop
            </Link>
            <Link
              href="/#why-us"
              className="text-lg font-medium tracking-wide text-foreground/70 hover:text-foreground botanitual-transition"
            >
              Why Us
            </Link>
            <Link
              href="/#our-promise"
              className="text-lg font-medium tracking-wide text-foreground/70 hover:text-foreground botanitual-transition"
            >
              Our Promise
            </Link>
            <Link
              href="/#kind-words"
              className="text-lg font-medium tracking-wide text-foreground/70 hover:text-foreground botanitual-transition"
            >
              Testimonials
            </Link>
            <Link
              href="/#footer"
              className="text-lg font-medium tracking-wide text-foreground/70 hover:text-foreground botanitual-transition"
            >
              Contact
            </Link>
            <Link
              href="/"
              className="text-lg font-medium tracking-wide text-foreground/70 hover:text-foreground botanitual-transition sm:hidden"
            >
              Account
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
