"use client"

import Link from "next/link"
import { Github, Linkedin, Globe } from "lucide-react"

const footerLinks = {
  shop: [
    { name: "All Products", href: "/shop" },
    { name: "Serums", href: "/shop?category=serums" },
    { name: "Moisturizers", href: "/shop?category=moisturizers" },
    { name: "Cleansers", href: "/shop?category=cleansers" }
  ],
  about: [
    { name: "Our Story", href: "/#why-us" },
    { name: "Why Natural", href: "/shop" },
    { name: "Eco Values", href: "/#our-promise" },
    { name: "Philosophy", href: "/#our-promise" }
  ],
  support: [
    { name: "Contact Us", href: "/" },
    { name: "FAQ", href: "/" },
    { name: "Shipping", href: "/" },
    { name: "Returns", href: "/" }
  ]
}

export function Footer() {
  return (
    <footer id="footer" className="bg-card pt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <h2 className="font-serif text-3xl text-foreground mb-4">Botanitual</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Skincare rooted in nature.<br />
              Crafted as a daily ritual.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/imsiddharthnegi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground botanitual-transition botanitual-shadow"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/imsiddarthnegi/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground botanitual-transition botanitual-shadow"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://siddharthnegi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-foreground/60 hover:text-foreground botanitual-transition botanitual-shadow"
                aria-label="Portfolio"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground botanitual-transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">About</h3>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground botanitual-transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground botanitual-transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-secondary/40 pt-10 pb-10 border-t border-border relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4 text-center lg:text-left">
            <div className="flex flex-col lg:flex-row items-center gap-2 lg:gap-4 flex-1">
              <p className="text-base font-medium text-muted-foreground">
                © {new Date().getFullYear()} Botanitual. All rights reserved.
              </p>
              <span className="hidden lg:block text-muted-foreground/30">|</span>
              <p className="text-base font-medium text-muted-foreground">
                Made with ❤️ by{" "}
                <a
                  href="https://siddharthnegi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground botanitual-transition underline underline-offset-4 decoration-foreground/20 hover:decoration-foreground"
                >
                  Siddharth Negi
                </a>
              </p>
            </div>

            <div className="flex items-center gap-4 lg:justify-end">
              <Link href="/" className="text-base font-medium text-muted-foreground hover:text-foreground botanitual-transition">
                Privacy Policy
              </Link>
              <span className="text-base font-medium text-muted-foreground">|</span>
              <Link href="/" className="text-base font-medium text-muted-foreground hover:text-foreground botanitual-transition">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
