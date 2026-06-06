import type { Metadata } from 'next'
import { productsData } from '@/lib/product-data'

export async function generateMetadata({ params }: any): Promise<Metadata> {
  // Resolve params dynamically to support Next.js 15+ promise-based params
  const resolvedParams = await Promise.resolve(params)
  const id = resolvedParams?.id
  const product = productsData.find((p: any) => p.id === id) || productsData[0]
  
  return {
    title: `${product.name} | Botanitual`,
    description: product.description.length > 150 ? product.description.substring(0, 147) + "..." : product.description,
  }
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
