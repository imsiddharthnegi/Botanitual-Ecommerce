import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Checkout | Botanitual",
  description: "Complete your order securely.",
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
