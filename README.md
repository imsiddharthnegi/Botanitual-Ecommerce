# Botanitual — Natural Skincare E-Commerce Platform

A premium natural skincare e-commerce website built with modern web technologies. Discover plant-based, ethically-sourced skincare products crafted with intention and love for your skin.

**Live Demo:** [botanitual.vercel.app](https://botanitual.vercel.app)

---

## ✨ Features

- **Dynamic Product Catalog** — 14+ products with detailed descriptions, pricing, and size variants
- **Shopping Cart** — Real-time cart management with persistent state
- **Checkout Flow** — Complete checkout experience with shipping & payment forms (mock payment)
- **Order Confirmation** — Order tracking with unique order numbers and email confirmation simulation
- **Responsive Design** — Fully optimized for mobile, tablet, and desktop (tested at 375px, 768px, 1024px)
- **Dynamic Pricing** — Size-based pricing with automatic discount calculations (e.g., 50ml vs 100ml)
- **Product Filtering** — Filter by category (Serums, Moisturizers, Cleansers)
- **User-Friendly Forms** — Input validation, real-time error feedback, loading states
- **Modern UI/UX** — Clean, minimalist design with smooth interactions
- **SEO Optimized** — Meta tags, Open Graph, semantic HTML

---

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context API (Cart)
- **Fonts:** Playfair Display (headings), DM Sans (body)
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/imsiddharthnegi/Botanitual-Ecommerce.git
   cd Botanitual-Ecommerce
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

---

## 📁 Project Structure

```
app/
├── page.tsx              # Homepage
├── shop/page.tsx         # Product listing
├── product/[id]/page.tsx # Product detail
├── cart/page.tsx         # Shopping cart
├── checkout/page.tsx     # Checkout form
├── order-confirmation/page.tsx # Order success
└── layout.tsx            # Root layout

components/boty/
├── header.tsx            # Navigation header
├── footer.tsx            # Footer
├── hero.tsx              # Hero section
├── product-grid.tsx      # Product grid component
├── cart-drawer.tsx       # Cart drawer
├── cart-context.tsx      # Cart state management

lib/
└── product-data.ts       # Product catalog & pricing logic

public/
└── favicon.ico           # Leaf icon favicon
```

---

## 🎯 Key Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero, features, testimonials, newsletter |
| Shop | `/shop` | Product catalog with filters |
| Product Detail | `/product/[id]` | Product info, size selector, add to cart |
| Cart | `/cart` | Review items, apply promo codes, sticky summary |
| Checkout | `/checkout` | Shipping form, payment form, order review |
| Order Confirmation | `/order-confirmation` | Success message with order number |

---

## 💳 Cart & Checkout Flow

1. **Add to Cart** — Select size → add quantity → added to cart
2. **Cart Review** — View items with discounts, adjust quantities, remove items
3. **Promo Code** — Optional discount code input (ready for integration)
4. **Checkout** — Shipping address → payment details → review order
5. **Order Confirmation** — Mock order number, clear cart, continue shopping

---

## 🎨 Design System

- **Primary Color:** Dark Olive Green (`#556B4D`)
- **Background:** Warm Cream (`#F7F4EF`)
- **Typography:** Playfair Display (serif), DM Sans (sans-serif)
- **Base Font Size:** 15px
- **Spacing:** Consistent padding/margins following Tailwind grid
- **Buttons:** Rounded-full, olive green, white text, hover effects

---

## 📱 Responsive Breakpoints

- **Mobile:** 375px — Stack layout, touch-friendly buttons
- **Tablet:** 768px — Two-column where appropriate
- **Desktop:** 1024px+ — Full multi-column layouts

All pages tested and optimized for each breakpoint.

---

## 🔍 Performance & Best Practices

- ✅ Optimized images with Next.js Image component
- ✅ No console errors or warnings
- ✅ Form validation with real-time feedback
- ✅ Loading states on async operations
- ✅ Accessible HTML (alt text, semantic tags)
- ✅ Mobile-first responsive design
- ✅ SEO meta tags on all pages
- ✅ Clean, modular code structure

---

## 🚀 Deployment

Deployed on **Vercel** — automatically builds and deploys on push to main branch.

**Live URL:** [botanitual.vercel.app](https://botanitual.vercel.app)

---

## 📝 Future Enhancements

- Implement real payment gateway (Stripe/PayPal)
- Build `/rituals` page (Morning, Night, Weekly skincare routines)
- Add product search functionality
- User accounts & order history
- Email notifications (SendGrid integration)
- Admin dashboard for product management
- Customer reviews & ratings
- Wishlist feature
- Newsletter subscription backend

---

## 👤 Author

**Siddharth Negi**

- Portfolio: [siddharthnegi.vercel.app](https://siddharthnegi.vercel.app)
- GitHub: [@imsiddharthnegi](https://github.com/imsiddharthnegi)
- LinkedIn: [Siddharth Negi](https://www.linkedin.com/in/imsiddarthnegi/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Designed and built as a portfolio project
- Natural skincare inspiration from eco-conscious brands
- Built with Next.js and Tailwind CSS

---

**Made with ❤️ by Siddharth Negi**
