import { CartProvider } from './context/CartContext'
import Carousel from './components/Carousel'
import BrandMarquee from './components/BrandMarquee'
import AboutSection from './components/AboutSection'
import FlavorExplorer from './components/FlavorExplorer'
import BenefitsSection from './components/BenefitsSection'
import ProcessSection from './components/ProcessSection'
import ParallaxBanner from './components/ParallaxBanner'
import ShopSection from './components/ShopSection'
import TestimonialsSection from './components/TestimonialsSection'
import StoreLocatorSection from './components/StoreLocatorSection'
import FaqSection from './components/FaqSection'
import NewsletterSection from './components/NewsletterSection'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Toast from './components/Toast'

function App() {
  return (
    <CartProvider>
      <div className="relative min-h-screen bg-[#0e0d0c] text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-950">
        {/* Hero with interactive ambient wipe slider & 3D cursor tracking */}
        <Carousel />

        {/* Brand ticker marquee */}
        <BrandMarquee />

        {/* Brand Philosophy & Storytelling with Parallax */}
        <AboutSection />

        {/* Interactive Flavors Deep Dive */}
        <FlavorExplorer />

        {/* Benefits & Health Pillars Bento Grid */}
        <BenefitsSection />

        {/* Brewing Process & Comparison Table */}
        <ProcessSection />

        {/* Parallax Manifesto Banner */}
        <ParallaxBanner />

        {/* Shop Packs & Interactive Custom Box Builder */}
        <ShopSection />

        {/* Testimonials & Community */}
        <TestimonialsSection />

        {/* Store Locator & Delivery */}
        <StoreLocatorSection />

        {/* FAQ Accordion */}
        <FaqSection />

        {/* Newsletter / Club Signup with 10% coupon */}
        <NewsletterSection />

        {/* Footer */}
        <Footer />

        {/* Global Cart Drawer */}
        <CartDrawer />

        {/* Toast Feedback */}
        <Toast />
      </div>
    </CartProvider>
  )
}

export default App
