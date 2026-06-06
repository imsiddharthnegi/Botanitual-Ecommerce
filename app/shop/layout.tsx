import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Shop Skincare | Botanitual",
  description: "Browse our collection of natural, organic skincare products. Serums, creams, cleansers — all plant-based.",
}

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
