import Link from "next/link"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F7F4EF] flex flex-col">
      <Header />

      <div className="flex-1 flex flex-col justify-center items-center px-6 py-32 mt-10 text-center">
        <h1 className="font-serif text-[80px] sm:text-[120px] leading-none text-[#1a1a1a] mb-4">
          404
        </h1>
        <h2 className="font-serif text-[32px] sm:text-[42px] text-[#1a1a1a] mb-4">
          Page Not Found
        </h2>

        <p className="font-sans text-[18px] text-[#1a1a1a] font-medium mb-2">
          Sorry, we couldn't find that page.
        </p>
        <p className="font-sans text-[15px] text-[#666] mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md mx-auto">
          <Link
            href="/"
            style={{ backgroundColor: "#556B4D" }}
            className="inline-flex items-center justify-center w-full sm:w-auto px-8 h-[56px] rounded-full text-white font-sans text-[16px] font-semibold transition-all hover:opacity-90 hover:shadow-lg"
          >
            Back to Home
          </Link>
          <Link
            href="/shop"
            style={{ borderColor: "#556B4D", color: "#556B4D" }}
            className="inline-flex items-center justify-center w-full sm:w-auto px-8 h-[56px] rounded-full border bg-transparent font-sans text-[16px] font-medium transition-all hover:bg-[#556B4D]/5"
          >
            Continue Shopping
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  )
}
