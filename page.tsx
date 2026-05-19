'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Plus, 
  Minus, 
  ArrowRight, 
  Star, 
  Check, 
  ChevronRight, 
  ShieldCheck, 
  SlidersHorizontal,
  Info,
  ChevronDown,
  Sparkles,
  HeartHandshake,
  Globe
} from 'lucide-react';

// Interfaces for our core Data Models
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  features: string[];
  sizes: string[];
  notes: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface CustomReviewsMap {
  [productId: string]: Review[];
}

// Curated premium apparel matching the Christian quiet-luxury "Agape" brand aesthetic
const PRODUCTS: Product[] = [
  {
    id: 'ag-cloth-01',
    name: 'Grace Oversized Linen Shirt',
    category: 'tops',
    price: 5500,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
    description: 'Woven from 100% certified organic European flax. Features a relaxed, breathable drape, mother-of-pearl buttons, and a microscopic, tone-on-tone embroidered cross near the lower side hem as a quiet, personal reminder of faith.',
    features: ['100% Organic European Flax Linen', 'Subtle, tonal cross embroidery', 'Highly breathable, pre-washed for softness'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    notes: 'Pure Alabaster White, Organic Flax'
  },
  {
    id: 'ag-cloth-02',
    name: 'Redeemed Heavyweight Hoodie',
    category: 'outerwear',
    price: 6800,
    rating: 5.0,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    description: 'Crafted from ultra-dense 450gsm organic French terry cotton. Styled with drop shoulders, no drawstrings for a clean minimalist aesthetic, and custom scripture coordinates (Galatians 2:20) delicately blind-embossed on the inner cuff.',
    features: ['450gsm ultra-heavy organic cotton', 'Blind-embossed scriptural cuff coordinate', 'Ribbed side panels for comfortable movement'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    notes: 'Warm Clay, Charcoal Black'
  },
  {
    id: 'ag-cloth-03',
    name: 'Ephesians Knit Lounge Wrap',
    category: 'loungewear',
    price: 7500,
    rating: 4.8,
    reviewsCount: 74,
    image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=800&q=80',
    description: 'A luxurious fluid knit wrap designed for slow Sunday mornings, prayer, and quiet reflection. Crafted from a blend of cruelty-free Merino wool and fine mulberry silk, embodying the peace of Ephesians 4.',
    features: ['70% Fine Merino Wool, 30% Mulberry Silk', 'Generous fluid length for cozy layering', 'Naturally temperature-regulating'],
    sizes: ['S/M', 'L/XL'],
    notes: 'Soft Oatmeal, Sage Sage'
  },
  {
    id: 'ag-cloth-04',
    name: 'Covenant Tailored Linen Trouser',
    category: 'bottoms',
    price: 6200,
    rating: 4.7,
    reviewsCount: 52,
    image: 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=800&q=80',
    description: 'A high-rise, wide-leg trouser structured for absolute grace and poise. Beautifully tailored with recycled-wood buttons, deep pockets, and elastic backing at the waist to prioritize comfort during church services or long family gatherings.',
    features: ['Premium Tencel and Flax Linen blend', 'Semi-elasticated comfort waistband', 'Deep functional side pockets'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    notes: 'Desert Sand, Olive Grove'
  },
  {
    id: 'ag-cloth-05',
    name: 'Shalom Cashmere Cardigan',
    category: 'outerwear',
    price: 12500,
    rating: 5.0,
    reviewsCount: 61,
    image: 'https://images.unsplash.com/photo-1517231925915-a9772048945f?auto=format&fit=crop&w=800&q=80',
    description: 'Woven meticulously from 100% ethically sourced Mongolian cashmere. Inspired by the Hebrew greeting of wholeness and peace, this plush cardigan envelops you in comforting warmth. Features a clean, buttonless wrap style.',
    features: ['100% Fair-Trade Mongolian Cashmere', 'Slightly ballooned sleeves with cozy rib cuffs', 'Comes with a protective cotton storage bag'],
    sizes: ['S', 'M', 'L', 'XL'],
    notes: 'Warm Sand, Dove Grey'
  },
  {
    id: 'ag-cloth-06',
    name: 'Colossians Ribbed Knit Midi Dress',
    category: 'dresses',
    price: 7800,
    rating: 4.9,
    reviewsCount: 83,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    description: 'Inspired by Colossians 3:12—to clothe oneself with compassion. This elegant rib-knit dress features a high mock neck, beautiful natural texture, and a graceful silhouette perfect for Sabbath observations or family dinners.',
    features: ['Sustainably harvested modal & organic cotton blend', 'Flattering elasticized vertical ribbing', 'Elegant mock-neck structure'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    notes: 'Oatmeal Beige, Dusty Olive'
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [customReviews, setCustomReviews] = useState<CustomReviewsMap>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, selectedProductId]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (product: Product, size?: string, qty: number = 1) => {
    const selectedSize = size || product.sizes[0];
    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && item.size === selectedSize
    );

    if (existingIndex > -1) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += qty;
      setCart(newCart);
    } else {
      setCart([...cart, { product, size: selectedSize, quantity: qty }]);
    }
    showToast(`"${product.name}" added to your shopping bag.`);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart(cart.filter(item => !(item.product.id === productId && item.size === size)));
  };

  const updateCartQty = (productId: string, size: string, adjustment: number) => {
    const newCart = cart.map(item => {
      if (item.product.id === productId && item.size === size) {
        const newQty = item.quantity + adjustment;
        return { ...item, quantity: newQty < 1 ? 1 : newQty };
      }
      return item;
    });
    setCart(newCart);
  };

  const toggleWishlist = (productId: string) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
      showToast('Removed from your curated list.');
    } else {
      setWishlist([...wishlist, productId]);
      showToast('Saved to your curated wishlist.');
    }
  };

  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }, [cart]);

  const currentProduct = useMemo(() => {
    return PRODUCTS.find(p => p.id === selectedProductId);
  }, [selectedProductId]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#2C2C2C] font-sans antialiased selection:bg-[#EAE6DF]">
      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 shadow-2xl bg-stone-900 text-stone-100 py-3 px-6 rounded-md flex items-center space-x-2 text-sm font-medium tracking-wide">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Global Navigation Bar */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
        wishlistCount={wishlist.length}
        setCartOpen={setCartOpen}
      />

      {/* Primary Page Engine */}
      <main className="grow pt-20">
        {currentPage === 'home' && (
          <HomePage 
            setCurrentPage={setCurrentPage} 
            setSelectedProductId={setSelectedProductId}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
            addToCart={addToCart}
          />
        )}
        
        {currentPage === 'shop' && (
          <ShopPage 
            setCurrentPage={setCurrentPage}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            setSelectedProductId={setSelectedProductId}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
            addToCart={addToCart}
          />
        )}

        {currentPage === 'product-detail' && currentProduct && (
          <ProductDetailPage 
            product={currentProduct}
            setCurrentPage={setCurrentPage}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            wishlist={wishlist}
            customReviews={customReviews}
            setCustomReviews={setCustomReviews}
            setSelectedProductId={setSelectedProductId}
          />
        )}

        {currentPage === 'wishlist' && (
          <WishlistPage 
            wishlist={wishlist}
            setCurrentPage={setCurrentPage}
            setSelectedProductId={setSelectedProductId}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
          />
        )}

        {currentPage === 'about' && <AboutPage />}

        {currentPage === 'checkout' && (
          <CheckoutPage 
            cart={cart} 
            subtotal={cartSubtotal} 
            setCart={setCart} 
            setCurrentPage={setCurrentPage} 
          />
        )}
      </main>

      {/* Floating Side-drawer Cart Menu */}
      <CartDrawer 
        isOpen={cartOpen} 
        setIsOpen={setCartOpen} 
        cart={cart} 
        updateCartQty={updateCartQty} 
        removeFromCart={removeFromCart} 
        subtotal={cartSubtotal}
        setCurrentPage={setCurrentPage}
      />

      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

// Subcomponents Types/Props Declarations
interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  cartCount: number;
  wishlistCount: number;
  setCartOpen: (open: boolean) => void;
}

function Header({ currentPage, setCurrentPage, cartCount, wishlistCount, setCartOpen }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-[#FAF9F6]/85 backdrop-blur-md border-b border-stone-200/50 z-40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Mobile Navigation Trigger */}
        <div className="flex items-center md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="p-2 text-stone-700 hover:text-stone-900 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Company Branding */}
        <div className="flex items-center">
          <button 
            onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} 
            className="text-2xl font-serif font-semibold tracking-[0.2em] text-stone-900 hover:opacity-85 transition-opacity flex items-center gap-1.5"
          >
            AGAPE
          </button>
        </div>

        {/* Desktop Web Navigation Links */}
        <nav className="hidden md:flex items-center space-x-10 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600">
          <button 
            onClick={() => setCurrentPage('home')}
            className={`hover:text-stone-900 transition-colors relative py-2 ${currentPage === 'home' ? 'text-stone-950 font-bold' : ''}`}
          >
            Home
            {currentPage === 'home' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-stone-900" />}
          </button>
          <button 
            onClick={() => { setCurrentPage('shop'); }}
            className={`hover:text-stone-900 transition-colors relative py-2 ${currentPage === 'shop' ? 'text-stone-950 font-bold' : ''}`}
          >
            Garments
            {currentPage === 'shop' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-stone-900" />}
          </button>
          <button 
            onClick={() => setCurrentPage('about')}
            className={`hover:text-stone-900 transition-colors relative py-2 ${currentPage === 'about' ? 'text-stone-950 font-bold' : ''}`}
          >
            Our Calling
            {currentPage === 'about' && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-stone-900" />}
          </button>
        </nav>

        {/* Interactive Actions Icons Area */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          <button 
            onClick={() => setCurrentPage('wishlist')} 
            className="p-2.5 hover:bg-stone-100 rounded-full transition-colors relative text-stone-700 hover:text-stone-900"
            title="Wishlist"
          >
            <Heart className={`h-5 w-5 ${wishlistCount > 0 ? 'fill-stone-900 text-stone-900' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-stone-900 text-white font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setCartOpen(true)}
            className="p-2.5 hover:bg-stone-100 rounded-full transition-colors relative text-stone-700 hover:text-stone-900"
            title="Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-stone-900 text-[#FAF9F6] font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Side-panel Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#FAF9F6] border-b border-stone-200 py-6 px-4 flex flex-col space-y-4 shadow-xl z-50">
          <button 
            onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}
            className={`text-left text-lg font-medium tracking-wider uppercase py-2 border-b border-stone-100 ${currentPage === 'home' ? 'text-stone-900 pl-2 font-bold' : 'text-stone-500'}`}
          >
            Home
          </button>
          <button 
            onClick={() => { setCurrentPage('shop'); setMobileMenuOpen(false); }}
            className={`text-left text-lg font-medium tracking-wider uppercase py-2 border-b border-stone-100 ${currentPage === 'shop' ? 'text-stone-900 pl-2 font-bold' : 'text-stone-500'}`}
          >
            Garments
          </button>
          <button 
            onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }}
            className={`text-left text-lg font-medium tracking-wider uppercase py-2 border-b border-stone-100 ${currentPage === 'about' ? 'text-stone-900 pl-2 font-bold' : 'text-stone-500'}`}
          >
            Our Calling
          </button>
          <button 
            onClick={() => { setCurrentPage('wishlist'); setMobileMenuOpen(false); }}
            className={`text-left text-lg font-medium tracking-wider uppercase py-2 ${currentPage === 'wishlist' ? 'text-stone-900 pl-2 font-bold' : 'text-stone-500'}`}
          >
            My Wishlist ({wishlistCount})
          </button>
        </div>
      )}
    </header>
  );
}

interface HomePageProps {
  setCurrentPage: (page: string) => void;
  setSelectedProductId: (id: string | null) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  addToCart: (product: Product, size?: string, qty?: number) => void;
}

function HomePage({ setCurrentPage, setSelectedProductId, toggleWishlist, wishlist, addToCart }: HomePageProps) {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Editorial Luxury Hero Banner */}
      <section className="relative h-[85vh] flex items-center justify-center bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80" 
            alt="Minimalist Christian Apparel Aesthetics" 
            className="w-full h-full object-cover opacity-50 scale-105 transform transition duration-[10s]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-stone-950/80 via-stone-900/40 to-stone-950/30" />
        </div>

        {/* Dynamic Christian Luxury Brand Message */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white space-y-6">
          <p className="text-xs uppercase tracking-[0.4em] font-bold text-stone-300">Woven in Grace • Dressed in Devotion</p>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light tracking-wide leading-tight">
            Quiet luxury, <br />
            inspired by <span className="font-serif italic text-[#D4C3B3]">Agape</span>
          </h1>
          <p className="max-w-xl mx-auto text-sm sm:text-base md:text-lg font-light text-stone-300 leading-relaxed tracking-wide">
            "Therefore, as God's chosen people, holy and dearly loved, clothe yourselves with compassion, kindness, humility, gentleness and patience." 
            <span className="block mt-2 font-serif italic text-xs text-stone-400">— Colossians 3:12</span>
          </p>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => setCurrentPage('shop')}
              className="w-full sm:w-auto px-8 py-4 bg-[#FAF9F6] text-stone-950 text-xs font-bold uppercase tracking-widest hover:bg-[#EAE6DF] transition duration-300 flex items-center justify-center group"
            >
              Explore garments
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className="w-full sm:w-auto px-8 py-4 border border-white/40 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition duration-300"
            >
              Our Stewardship & Team
            </button>
          </div>
        </div>
      </section>

      {/* Scripture & Quiet Luxury Callout */}
      <section className="py-20 bg-[#FAF9F6] text-center border-b border-stone-200/60">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400 font-bold">Our Spiritual Foundation</span>
          <h2 className="text-2xl sm:text-3xl font-serif text-stone-950">Agape is the unconditional, divine love that binds everything together in perfect harmony.</h2>
          <div className="w-12 h-px bg-stone-400 mx-auto my-6" />
          <p className="text-stone-600 text-sm leading-relaxed max-w-2xl mx-auto font-light">
            We reject temporary, discardable trends. We craft heavy, beautiful, high-quality garments made with honest hands, organic fibers, and fair wages—honoring the Earth and loving our neighbors.
          </p>
        </div>
      </section>

      {/* Trust & Stewardship Pillars */}
      <section className="py-12 bg-[#F3EFE9] border-y border-stone-205">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-4">
              <div className="bg-[#FAF9F6] p-4 rounded-full mb-4 shadow-sm text-stone-800">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-1.5">Quiet Devotion</h3>
              <p className="text-xs text-stone-600 max-w-xs leading-relaxed">Micro-embroidered details and hidden scriptural references representing dynamic vertical devotion.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="bg-[#FAF9F6] p-4 rounded-full mb-4 shadow-sm text-stone-800">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-1.5">Love Your Neighbor</h3>
              <p className="text-xs text-stone-600 max-w-xs leading-relaxed">100% fair-trade manufacturing. Safe, encouraging working conditions and thriving wages for all our weavers.</p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="bg-[#FAF9F6] p-4 rounded-full mb-4 shadow-sm text-stone-800">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-1.5">Honest Earth Stewardship</h3>
              <p className="text-xs text-stone-600 max-w-xs leading-relaxed">Certified organic linen, non-toxic dyes, and recycled custom wooden buttons supporting creation care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Showcase: Featured Collections */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-bold mb-2">The Sunday Edit</p>
            <h2 className="text-3xl sm:text-4xl font-serif text-stone-900">Featured Garments</h2>
          </div>
          <button 
            onClick={() => setCurrentPage('shop')}
            className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-widest text-stone-950 hover:text-stone-600 transition-colors flex items-center group border-b border-stone-950 pb-1"
          >
            View Full Collection
            <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Dynamic Interactive Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              setSelectedProductId={setSelectedProductId} 
              setCurrentPage={setCurrentPage}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Storyteller Editorial Section */}
      <section className="py-24 bg-stone-900 text-stone-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] font-bold text-[#D4C3B3]">The Stewardship Vision</p>
              <h2 className="text-3xl sm:text-4xl font-serif font-light tracking-wide leading-snug">
                Made to rest. Made to love. Made to endure.
              </h2>
              <p className="text-sm text-stone-400 font-light leading-relaxed">
                As believers, we are called to be faithful stewards of God's creation. Fast fashion pollutes resources and compromises human dignity. Agape creates garments that are meant to last for years, using textiles that gently return to the earth rather than clogging it.
              </p>
              <p className="text-sm text-stone-400 font-light leading-relaxed">
                We stitch each garment with quiet, elegant reminders of faith—ensuring you feel comforted, grounded, and clad in dignity wherever you serve or gather.
              </p>
              <div className="pt-4">
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="px-6 py-3 border border-stone-700 hover:border-stone-100 text-[#D4C3B3] hover:text-white text-xs font-bold uppercase tracking-widest transition-colors duration-300"
                >
                  Our Sourcing & calling
                </button>
              </div>
            </div>
            <div className="lg:col-span-7 relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=500&q=80" 
                  alt="Linen fabric details" 
                  className="w-full h-80 object-cover grayscale rounded-md shadow-2xl"
                />
                <img 
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=500&q=80" 
                  alt="Minimalist clothing on a hanger" 
                  className="w-full h-80 object-cover pt-8 rounded-md shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elegant Christian Client Testimonial Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-stone-500 font-bold mb-3">The Fellowship Gallery</p>
        <h2 className="text-center text-3xl font-serif text-stone-900 mb-16">Shared Journeys of Peace</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-stone-200/60 p-8 rounded-md shadow-sm space-y-4">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-stone-850 text-stone-850" />)}
            </div>
            <p className="text-sm italic text-stone-700 leading-relaxed">"The Grace Linen Shirt is so soft and beautifully crafted. Finding the micro-embroidered cross hem was such a pleasant, quiet surprise. It has quickly become my Sunday morning staple."</p>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-900">Hannah S.</p>
              <p className="text-[10px] text-stone-400">Verified Covenant Collector</p>
            </div>
          </div>
          <div className="bg-white border border-stone-200/60 p-8 rounded-md shadow-sm space-y-4">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-stone-850 text-stone-850" />)}
            </div>
            <p className="text-sm italic text-stone-700 leading-relaxed">"The heavyweight hoodie is incredibly warm, high-quality, and is cut perfectly. Knowing that the creators ensure thriving wages for the loom weavers makes this feel like real Christian stewardship."</p>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-900">David M.</p>
              <p className="text-[10px] text-stone-400">Verified Covenant Collector</p>
            </div>
          </div>
          <div className="bg-white border border-stone-200/60 p-8 rounded-md shadow-sm space-y-4">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-stone-850 text-stone-850" />)}
            </div>
            <p className="text-sm italic text-stone-700 leading-relaxed">"I wore the Colossians mock knit dress for our Easter fellowship dinner. It was so elegant, modest, and unbelievably comfortable. Agape represents a beautiful vision."</p>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-stone-900">Abigail R.</p>
              <p className="text-[10px] text-stone-400">Verified Covenant Collector</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ShopPageProps {
  setCurrentPage: (page: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  setSelectedProductId: (id: string | null) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  addToCart: (product: Product, size?: string, qty?: number) => void;
}

function ShopPage({ 
  setCurrentPage, 
  searchQuery, 
  setSearchQuery, 
  categoryFilter, 
  setCategoryFilter, 
  sortBy, 
  setSortBy, 
  setSelectedProductId, 
  toggleWishlist, 
  wishlist,
  addToCart
}: ShopPageProps) {
  
  // Clean filtering and sorting mechanics
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.notes.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // Featured
    });
  }, [categoryFilter, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      
      {/* Search and Section Header block */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl font-serif text-stone-900">The Agape Wardrobe</h1>
        <p className="text-sm text-stone-500 font-light">Explore conscious garments constructed out of deep love, quiet devotion, and organic creation stewardship.</p>
        
        {/* Dynamic Search Box */}
        <div className="relative mt-8">
          <input 
            type="text" 
            placeholder="Search tops, linen, cardigans, scriptural coordinates..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-stone-200/80 rounded-md text-sm placeholder-stone-400 focus:outline-none focus:border-stone-900 transition-colors shadow-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-950 text-xs font-semibold"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs and Advanced Sorter Block */}
      <div className="flex flex-col md:flex-row justify-between items-center border-b border-stone-200 pb-6 mb-10 gap-6">
        
        {/* Category filtering tab buttons */}
        <div className="flex flex-wrap gap-2 sm:gap-4 overflow-x-auto w-full md:w-auto">
          {['all', 'tops', 'outerwear', 'loungewear', 'bottoms', 'dresses'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                categoryFilter === cat 
                  ? 'bg-stone-900 text-white' 
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic sorting dropdown interface */}
        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <SlidersHorizontal className="h-4 w-4 text-stone-500" />
          <span className="text-xs text-stone-500 font-semibold">Sort:</span>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-stone-200/85 pl-4 pr-10 py-2 rounded-md text-xs font-bold tracking-wider uppercase focus:outline-none focus:border-stone-900 cursor-pointer"
            >
              <option value="featured">Featured Edits</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Active filters summary */}
      {searchQuery && (
        <p className="text-xs text-stone-500 mb-8">
          Showing {filteredProducts.length} results matching <span className="font-semibold">"{searchQuery}"</span>
        </p>
      )}

      {/* Catalog Grid Area */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              setSelectedProductId={setSelectedProductId} 
              setCurrentPage={setCurrentPage}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
              addToCart={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-stone-200/60 rounded-lg max-w-2xl mx-auto space-y-4">
          <Info className="h-10 w-10 text-stone-300 mx-auto" />
          <p className="text-stone-600 text-sm font-medium">We couldn't find any clothing pieces matching your current query.</p>
          <button 
            onClick={() => { setCategoryFilter('all'); setSearchQuery(''); }}
            className="text-xs font-bold underline uppercase tracking-widest text-stone-900"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  setSelectedProductId: (id: string | null) => void;
  setCurrentPage: (page: string) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  addToCart: (product: Product, size?: string, qty?: number) => void;
}

function ProductCard({ product, setSelectedProductId, setCurrentPage, toggleWishlist, wishlist, addToCart }: ProductCardProps) {
  const isWishlisted = wishlist.includes(product.id);

  const handleCardClick = () => {
    setSelectedProductId(product.id);
    setCurrentPage('product-detail');
  };

  return (
    <div className="group flex flex-col justify-between bg-white border border-stone-200/45 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 relative h-full">
      
      {/* Image Preview Window */}
      <div className="relative aspect-3/4 overflow-hidden bg-stone-100 cursor-pointer" onClick={handleCardClick}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Hover quick add trigger overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-linear-to-t from-black/50 via-black/20 to-transparent flex justify-center">
          <button 
            onClick={(e) => { e.stopPropagation(); addToCart(product); }}
            className="w-full py-2.5 bg-stone-900 text-white text-xs font-bold tracking-widest uppercase hover:bg-stone-800 transition duration-205 rounded shadow-md"
          >
            Quick Add
          </button>
        </div>
      </div>

      {/* Floating Wishlist Heart */}
      <button 
        onClick={() => toggleWishlist(product.id)}
        className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow hover:bg-white text-stone-700 hover:text-stone-955 transition-colors z-10"
        title="Save to list"
      >
        <Heart className={`h-4.5 w-4.5 ${isWishlisted ? 'fill-stone-900 text-stone-900' : ''}`} />
      </button>

      {/* Product Information Footer card block */}
      <div className="p-6 grow flex flex-col justify-between space-y-3">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">{product.category}</span>
          <h3 
            onClick={handleCardClick}
            className="text-base font-serif text-stone-900 group-hover:text-stone-700 cursor-pointer transition-colors mt-1 font-medium"
          >
            {product.name}
          </h3>
          <p className="text-xs text-stone-500 italic mt-0.5">{product.notes}</p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-sm font-semibold text-stone-900">Rs. {product.price.toLocaleString()}</p>
          <div className="flex items-center space-x-1">
            <Star className="h-3.5 w-3.5 fill-stone-850 text-stone-850" />
            <span className="text-xs font-medium text-stone-700">{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductDetailPageProps {
  product: Product;
  setCurrentPage: (page: string) => void;
  addToCart: (product: Product, size: string, qty: number) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  customReviews: CustomReviewsMap;
  setCustomReviews: React.Dispatch<React.SetStateAction<CustomReviewsMap>>;
  setSelectedProductId: (id: string | null) => void;
}

function ProductDetailPage({ 
  product, 
  setCurrentPage, 
  addToCart, 
  toggleWishlist, 
  wishlist,
  customReviews,
  setCustomReviews,
  setSelectedProductId
}: ProductDetailPageProps) {
  const isWishlisted = wishlist.includes(product.id);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<string>('details'); // details, sizing, stewardship

  // Custom User Review state
  const [reviewerName, setReviewerName] = useState<string>('');
  const [reviewRating, setReviewerRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>('');

  // Handle adding new custom interactive review
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName || !reviewText) return;
    
    const newReview: Review = {
      name: reviewerName,
      rating: reviewRating,
      text: reviewText,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    const currentProductReviews = customReviews[product.id] || [];
    setCustomReviews({
      ...customReviews,
      [product.id]: [newReview, ...currentProductReviews]
    });

    setReviewerName('');
    setReviewText('');
    setReviewerRating(5);
  };

  // Compile reviews (defaults + custom)
  const aggregatedReviews = useMemo<Review[]>(() => {
    const defaultReviews: Review[] = [
      { name: 'Sarah G.', rating: 5, text: 'This represents absolute luxury in modest fashion. The linen feel is thick yet breathy, and the little side cross embroidery is extremely tasteful.', date: 'May 14, 2026' },
      { name: 'Caleb F.', rating: 5, text: 'Pure ethical luxury. The attention to detail is remarkable. Heavy-weight fabric feels so secure and comforting.', date: 'April 20, 2026' }
    ];
    return [...(customReviews[product.id] || []), ...defaultReviews];
  }, [customReviews, product.id]);

  // Curated list of related accessories/products
  const relatedProducts = useMemo<Product[]>(() => {
    return PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);
  }, [product.id]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      
      {/* Return to shop link */}
      <button 
        onClick={() => setCurrentPage('shop')}
        className="mb-8 text-xs uppercase tracking-widest text-stone-500 hover:text-stone-900 transition-colors flex items-center font-bold"
      >
        <span className="mr-2">←</span> Back to the Wardrobe
      </button>

      {/* Main product representation layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        
        {/* Large Aesthetic Image Visual */}
        <div className="relative aspect-3/4 overflow-hidden bg-stone-100 rounded-lg shadow-sm">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Customizer & Specs Section */}
        <div className="flex flex-col justify-between space-y-8">
          
          {/* Header block */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-stone-400 font-bold">{product.category}</span>
            <h1 className="text-3xl sm:text-4xl font-serif text-stone-900 font-medium">{product.name}</h1>
            <p className="text-2xl font-semibold text-stone-850">Rs. {product.price.toLocaleString()}</p>
            
            <div className="flex items-center space-x-2 pt-1">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? 'fill-stone-850 text-stone-850' : 'text-stone-300'}`} />
                ))}
              </div>
              <span className="text-xs font-semibold text-stone-700">{product.rating} / 5</span>
              <span className="text-xs text-stone-400">({aggregatedReviews.length} reviews)</span>
            </div>

            <p className="text-stone-600 text-sm font-light leading-relaxed">{product.description}</p>
          </div>

          {/* Size Choice Customization */}
          {product.sizes && (
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold">Select Sizing</span>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2.5 border text-xs font-semibold tracking-widest rounded-md uppercase transition-all ${
                      selectedSize === size 
                        ? 'border-stone-950 bg-stone-900 text-white shadow-sm' 
                        : 'border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector + Checkout/Cart Actions */}
          <div className="space-y-4 pt-4 border-t border-stone-200/60">
            <div className="flex items-center space-x-6">
              {/* Quantity Changer */}
              <div className="flex items-center border border-stone-200 rounded-md bg-white">
                <button 
                  onClick={() => setQuantity(q => q > 1 ? q - 1 : 1)}
                  className="p-3 hover:text-stone-950 text-stone-400 transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 font-mono text-sm text-stone-800">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-3 hover:text-stone-955 text-stone-400 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Wishlist Toggle Button */}
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={`flex-1 max-w-45 py-3.5 border text-xs font-bold tracking-widest uppercase transition-all rounded-md flex items-center justify-center space-x-2 ${
                  isWishlisted 
                    ? 'border-stone-900 bg-stone-50 text-stone-900 shadow-sm' 
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50 hover:border-stone-400'
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-stone-900 text-stone-900' : ''}`} />
                <span>{isWishlisted ? 'Saved' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Add to Shopping Bag Action */}
            <button
              onClick={() => addToCart(product, selectedSize, quantity)}
              className="w-full py-4 bg-stone-900 hover:bg-stone-850 text-[#FAF9F6] text-xs font-bold uppercase tracking-[0.2em] rounded-md transition duration-300 shadow-md"
            >
              Add to Shopping Bag
            </button>
          </div>

          {/* Interactive Information Tabs */}
          <div className="border-t border-stone-200/60 pt-6">
            <div className="flex border-b border-stone-100 mb-4">
              {['details', 'sizing', 'creation care'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2.5 mr-6 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                    activeTab === tab ? 'text-stone-900' : 'text-stone-400'
                  }`}
                >
                  {tab}
                  {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-stone-900" />}
                </button>
              ))}
            </div>

            {/* Tab content displays */}
            {activeTab === 'details' && (
              <ul className="text-xs text-stone-500 font-light space-y-2 list-disc pl-4 leading-relaxed">
                {product.features.map((feat: string, index: number) => <li key={index}>{feat}</li>)}
              </ul>
            )}

            {activeTab === 'sizing' && (
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Our designs are crafted for comfortable, graceful fits. For a close-fitting style, we suggest selecting one size smaller. Wash instructions: Cold gentle cycle, hang to dry to respect the delicate fibers of the flax and cotton.
              </p>
            )}

            {activeTab === 'creation care' && (
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                We take our stewardship calling seriously. This garment is constructed out of 100% GOTS-certified organic flax or organic cotton, ensuring absolutely zero pesticides harm the regional soils or the agricultural workers harvesting them.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Reviews Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 py-12 border-t border-stone-200 mb-24">
        {/* Write a custom Review block */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-xl font-serif text-stone-900">Add Fellowship Review</h2>
          <p className="text-xs text-stone-500 leading-relaxed font-light font-sans">Share your experience with the Agape garments. Let the community know how it fits and feels during daily worship or quiet reflection.</p>
          
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Your Name</label>
              <input 
                type="text" 
                placeholder="Ex. Deborah L."
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                required
                className="w-full p-3 bg-white border border-stone-200/80 rounded-md text-xs focus:outline-none focus:border-stone-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Rating</label>
              <select
                value={reviewRating}
                onChange={(e) => setReviewerRating(Number(e.target.value))}
                className="w-full p-3 bg-white border border-stone-200/80 rounded-md text-xs focus:outline-none focus:border-stone-900"
              >
                <option value="5">5 Stars (Excellent Quality)</option>
                <option value="4">4 Stars (Good Comfort)</option>
                <option value="3">3 Stars (Average)</option>
                <option value="2">2 Stars (Disappointing)</option>
                <option value="1">1 Star (Poor)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Your Experience</label>
              <textarea 
                rows={4}
                placeholder="Describe the fabric quality, the drape, or the micro-cross design detail..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                required
                className="w-full p-3 bg-white border border-stone-200/80 rounded-md text-xs focus:outline-none focus:border-stone-900"
              />
            </div>
            <button 
              type="submit"
              className="px-6 py-3 bg-stone-900 hover:bg-stone-850 text-white text-xs font-bold uppercase tracking-widest rounded-md transition-colors"
            >
              Post Review
            </button>
          </form>
        </div>

        {/* Existing Reviews Display */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-serif text-stone-900">Fellowship Gallery Notes</h2>
          <div className="space-y-6 divide-y divide-stone-100 max-h-112.5 overflow-y-auto pr-4">
            {aggregatedReviews.map((rev, index) => (
              <div key={index} className={`pt-6 ${index === 0 ? 'pt-0' : ''} space-y-2`}>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < rev.rating ? 'fill-stone-850 text-stone-850' : 'text-stone-200'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-400">{rev.date}</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed italic">"{rev.text}"</p>
                <p className="text-xs font-bold text-stone-850">{rev.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beautiful Related Items Section */}
      <section className="py-12 border-t border-stone-200/60">
        <h2 className="text-2xl font-serif text-stone-900 mb-10 text-center">Complete the Devotional Wardrobe</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {relatedProducts.map((p) => (
            <div key={p.id} className="group cursor-pointer text-center space-y-3" onClick={() => { setSelectedProductId(p.id); }}>
              <div className="aspect-4/5 overflow-hidden bg-stone-100 rounded-md">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div>
                <h3 className="text-sm font-serif text-stone-900 group-hover:text-stone-700">{p.name}</h3>
                <p className="text-xs text-stone-500 mt-1">Rs. {p.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="animate-fade-in py-16">
      
      {/* Dynamic Headline banner */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6 mb-20">
        <p className="text-xs uppercase tracking-[0.4em] text-stone-400 font-bold">The Meaning of Agape</p>
        <h1 className="text-4xl sm:text-5xl font-serif text-stone-900">Unconditional. Ethical. Devoted.</h1>
        <div className="w-16 h-0.5 bg-stone-900 mx-auto" />
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light">
          In Christian theology, **Agape** represents the absolute, self-sacrificing, and unconditional love of God for humanity, and the reciprocal love we are called to show our neighbors. This premium clothing line was birthed to demonstrate that same love: by honoring God's planet, paying honest, joyful wages to weavers, and providing garments structured in quiet, faithful grace.
        </p>
      </section>

      {/* Meet the Team Segment with Uploaded Portrait Visuals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-20">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-stone-500 font-bold mb-3">Meet the Team</p>
        <h2 className="text-center text-3xl font-serif text-stone-900 mb-12">The Hearts Behind Agape</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Founder Portrayal */}
          <div className="flex flex-col items-center text-center space-y-4 bg-white p-6 rounded-lg border border-stone-200/60 shadow-xs">
            <div className="w-56 h-56 rounded-full overflow-hidden border-2 border-stone-200 shadow-md">
              <img 
                src="image_2ffbf9.png" 
                alt="Prabhat Chaudhary - Founder of Agape" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80";
                }}
              />
            </div>
            <div>
              <h3 className="text-lg font-serif font-semibold text-stone-955">Prabhat Chaudhary</h3>
              <p className="text-xs uppercase tracking-wider text-stone-400 font-bold mt-1">Founder & Visionary</p>
            </div>
            <p className="text-xs text-stone-500 max-w-sm font-light leading-relaxed">
              Prabhat founded Agape with a dedicated calling: to blend the principles of Christian stewardship with the refined aesthetics of modern quiet luxury, establishing apparel that respects creation while comforting the wearer.
            </p>
          </div>

          {/* Lead Designer Portrayal */}
          <div className="flex flex-col items-center text-center space-y-4 bg-white p-6 rounded-lg border border-stone-200/60 shadow-xs">
            <div className="w-56 h-56 rounded-full overflow-hidden border-2 border-stone-200 shadow-md">
              <img 
                src="image_2fff9a.jpg" 
                alt="Rachana Hajari - Lead Designer of Agape" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80";
                }}
              />
            </div>
            <div>
              <h3 className="text-lg font-serif font-semibold text-stone-955">Rachana Hajari</h3>
              <p className="text-xs uppercase tracking-wider text-stone-400 font-bold mt-1">Lead Designer</p>
            </div>
            <p className="text-xs text-stone-500 max-w-sm font-light leading-relaxed">
              Rachana draws deep inspiration from rich textile legacies and natural earth fibers. She meticulously crafts each fluid drape, ensuring every micro-embroidery detail serves as a graceful spiritual checkpoint.
            </p>
          </div>
        </div>
      </section>

      {/* Sourcing Story Grid with High-Res Image representations */}
      <section className="bg-stone-100 py-20 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-4/3 rounded-md overflow-hidden shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80" 
                alt="Conscious clothing manufacturing loom" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-serif text-stone-900">A Stewardship Mandate</h2>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                Our raw fibers are chosen intentionally. From the organic flax cultivated on family farms to the fair-trade cashmere combed ethically by hand, we verify that our materials do not exploit the soil or the hands that secure them.
              </p>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                "And over all these virtues put on love, which binds them all together in perfect unity." — Colossians 3:14. We view fashion not as a vanity engine, but as an opportunity to clothe ourselves daily in divine values.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 text-center">
                <div className="bg-white p-4 rounded border border-stone-200/50">
                  <p className="text-xl font-serif font-bold text-stone-900">100%</p>
                  <p className="text-[10px] uppercase tracking-wider text-stone-500 mt-1">GOTS Certified Organic</p>
                </div>
                <div className="bg-white p-4 rounded border border-stone-200/50">
                  <p className="text-xl font-serif font-bold text-[#A88C52]">Fair-Trade</p>
                  <p className="text-[10px] uppercase tracking-wider text-stone-500 mt-1">Thriving Wages Paid</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface WishlistPageProps {
  wishlist: string[];
  setCurrentPage: (page: string) => void;
  setSelectedProductId: (id: string | null) => void;
  toggleWishlist: (id: string) => void;
  addToCart: (product: Product, size?: string, qty?: number) => void;
}

function WishlistPage({ wishlist, setCurrentPage, setSelectedProductId, toggleWishlist, addToCart }: WishlistPageProps) {
  const wishlistProducts = useMemo(() => {
    return PRODUCTS.filter(p => wishlist.includes(p.id));
  }, [wishlist]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <h1 className="text-3xl font-serif text-stone-900 mb-2">My Saved Sanctuary</h1>
      <p className="text-xs text-stone-500 mb-12 font-sans">Your saved garments. Prepare your outfits for Sabbath service, prayer groups, or cozy loungewear afternoons.</p>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlistProducts.map((p) => (
            <div key={p.id} className="bg-white border border-stone-200/50 rounded-lg p-6 flex flex-col justify-between space-y-4">
              <div 
                className="aspect-square bg-stone-100 rounded overflow-hidden cursor-pointer"
                onClick={() => { setSelectedProductId(p.id); setCurrentPage('product-detail'); }}
              >
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-stone-900">{p.name}</h3>
                <p className="text-xs text-stone-500 italic">{p.notes}</p>
                <p className="text-sm font-bold text-stone-950 mt-1">Rs. {p.price.toLocaleString()}</p>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => addToCart(p)}
                  className="grow py-2.5 bg-stone-950 text-[#FAF9F6] text-xs font-semibold uppercase tracking-wider rounded hover:bg-stone-850"
                >
                  Add to Bag
                </button>
                <button 
                  onClick={() => toggleWishlist(p.id)}
                  className="p-2.5 border border-stone-200 hover:border-stone-400 rounded text-stone-400 hover:text-stone-900"
                  title="Remove"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white border border-stone-205 rounded-lg max-w-2xl mx-auto space-y-4">
          <Heart className="h-10 w-10 text-stone-300 mx-auto" />
          <p className="text-stone-600 text-sm font-medium">Your saved wishlist is currently empty.</p>
          <button 
            onClick={() => setCurrentPage('shop')}
            className="px-6 py-3 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest rounded"
          >
            Explore Wardrobe
          </button>
        </div>
      )}
    </div>
  );
}

interface CartDrawerProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  cart: CartItem[];
  updateCartQty: (productId: string, size: string, adjustment: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  subtotal: number;
  setCurrentPage: (page: string) => void;
}

function CartDrawer({ isOpen, setIsOpen, cart, updateCartQty, removeFromCart, subtotal, setCurrentPage }: CartDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      
      {/* Backdrop overlay */}
      <div 
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity" 
      />

      {/* Drawer content body */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF9F6] shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-200 flex items-center justify-between">
            <h2 className="text-lg font-serif font-medium text-stone-900">Your Shopping Bag ({cart.length})</h2>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-stone-500" />
            </button>
          </div>

          {/* Cart list elements area */}
          <div className="grow overflow-y-auto px-6 py-4 space-y-4">
            {cart.length > 0 ? (
              cart.map((item: CartItem, idx: number) => (
                <div key={idx} className="flex items-center space-x-4 bg-white p-4 rounded border border-stone-200/50">
                  <div className="h-20 w-16 bg-stone-100 rounded overflow-hidden shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="grow space-y-1">
                    <h4 className="text-xs font-semibold text-stone-900 leading-snug">{item.product.name}</h4>
                    <p className="text-[10px] text-stone-400">Size: {item.size}</p>
                    <p className="text-xs font-bold text-stone-850">Rs. {item.product.price.toLocaleString()}</p>
                    
                    {/* Quantity adjustments */}
                    <div className="flex items-center space-x-2 pt-1">
                      <button 
                        onClick={() => updateCartQty(item.product.id, item.size, -1)}
                        className="p-1 border border-stone-200 rounded hover:bg-stone-50"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-mono px-2">{item.quantity}</span>
                      <button 
                        onClick={() => updateCartQty(item.product.id, item.size, 1)}
                        className="p-1 border border-stone-200 rounded hover:bg-stone-50"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.product.id, item.size)}
                    className="p-1 text-stone-400 hover:text-stone-900"
                    title="Remove item"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-20 space-y-4">
                <ShoppingBag className="h-8 w-8 text-stone-300 mx-auto" />
                <p className="text-stone-500 text-sm font-light">Your shopping bag is currently empty.</p>
                <button 
                  onClick={() => { setIsOpen(false); setCurrentPage('shop'); }}
                  className="px-4 py-2 border border-stone-900 text-stone-950 text-xs font-bold uppercase tracking-widest hover:bg-stone-900 hover:text-white transition duration-200"
                >
                  Explore Collection
                </button>
              </div>
            )}
          </div>

          {/* Subtotal & Footer Actions Area */}
          <div className="p-6 bg-white border-t border-stone-200 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold">Subtotal</span>
              <span className="text-lg font-bold text-stone-900">Rs. {subtotal.toLocaleString()}</span>
            </div>
            
            <p className="text-[10px] text-stone-400 leading-relaxed font-light">Taxes and secure domestic shipping calculated during the next steps.</p>
            
            <button
              onClick={() => {
                if (cart.length === 0) return;
                setIsOpen(false);
                setCurrentPage('checkout');
              }}
              disabled={cart.length === 0}
              className="w-full py-4 bg-stone-950 hover:bg-stone-850 text-white text-xs font-bold uppercase tracking-[0.2em] rounded transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Proceed to Secure Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CheckoutPageProps {
  cart: CartItem[];
  subtotal: number;
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setCurrentPage: (page: string) => void;
}

function CheckoutPage({ cart, subtotal, setCart, setCurrentPage }: CheckoutPageProps) {
  const [step, setStep] = useState<number>(1); // 1: Shipping, 2: Payment, 3: Completed
  
  // Checkout form configurations
  const [shippingName, setShippingName] = useState<string>('');
  const [shippingEmail, setShippingEmail] = useState<string>('');
  const [shippingAddress, setShippingAddress] = useState<string>('');
  const [shippingCity, setShippingCity] = useState<string>('');
  const [shippingZip, setShippingZip] = useState<string>('');

  // Payment form states
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCVC, setCardCVC] = useState<string>('');

  // Shipping cost calculations (complementary > Rs. 10,000)
  const shippingCost = subtotal >= 10000 ? 0 : 300;
  const estimatedTax = subtotal * 0.13; // 13% VAT standard in Nepal
  const grandTotal = subtotal + shippingCost + estimatedTax;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleOrderCompletion = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
    // Flush the shopping bag
    setCart([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      
      {/* Dynamic Checkout Progress Tracker bar */}
      <div className="flex items-center justify-center space-x-4 mb-16">
        <div className="flex items-center space-x-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-stone-950 text-white' : 'bg-stone-200 text-stone-500'}`}>1</span>
          <span className="text-xs uppercase tracking-wider font-bold text-stone-700">Delivery</span>
        </div>
        <ChevronRight className="h-4 w-4 text-stone-300" />
        <div className="flex items-center space-x-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-stone-950 text-white' : 'bg-stone-200 text-stone-500'}`}>2</span>
          <span className="text-xs uppercase tracking-wider font-bold text-stone-700">Payment</span>
        </div>
        <ChevronRight className="h-4 w-4 text-stone-300" />
        <div className="flex items-center space-x-2">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 3 ? 'bg-stone-950 text-white' : 'bg-stone-200 text-stone-500'}`}>3</span>
          <span className="text-xs uppercase tracking-wider font-bold text-stone-700">Complete</span>
        </div>
      </div>

      {step < 3 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Form Fields */}
          <div className="lg:col-span-7 bg-white p-8 rounded-lg border border-stone-200/60 shadow-sm">
            {step === 1 && (
              <form onSubmit={handleNextStep} className="space-y-6">
                <h2 className="text-xl font-serif text-stone-900 mb-6">Delivery Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Ex. Prabhat Chaudhary" 
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      required
                      className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="prabhat@fellowship.com" 
                      value={shippingEmail}
                      onChange={(e) => setShippingEmail(e.target.value)}
                      required
                      className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Delivery Address</label>
                    <input 
                      type="text" 
                      placeholder="777 Sanepa, Lalitpur" 
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      required
                      className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">City / District</label>
                      <input 
                        type="text" 
                        placeholder="Kathmandu" 
                        value={shippingCity}
                        onChange={(e) => setShippingCity(e.target.value)}
                        required
                        className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Postal Code</label>
                      <input 
                        type="text" 
                        placeholder="44600" 
                        value={shippingZip}
                        onChange={(e) => setShippingZip(e.target.value)}
                        required
                        className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-stone-900 hover:bg-stone-850 text-white text-xs font-bold uppercase tracking-widest rounded transition duration-200"
                >
                  Continue to Secure Payment
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleOrderCompletion} className="space-y-6">
                <h2 className="text-xl font-serif text-stone-900 mb-6">Payment Details</h2>
                <p className="text-xs text-stone-400 mb-6 font-light">Safe, double-encrypted gateway. Supports Fonepay, eSewa, and major International Cards.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Cardholder / Account Name</label>
                    <input 
                      type="text" 
                      placeholder="Prabhat Chaudhary" 
                      defaultValue={shippingName}
                      required
                      className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Card Number / Mobile Wallet ID</label>
                    <input 
                      type="text" 
                      placeholder="98XXXXXXXX / Card Number" 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">Expiry Date</label>
                      <input 
                        type="text" 
                        placeholder="MM / YY (Or Wallet OTP)" 
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-1.5">CVC / PIN</label>
                      <input 
                        type="password" 
                        placeholder="***" 
                        value={cardCVC}
                        onChange={(e) => setCardCVC(e.target.value)}
                        required
                        className="w-full p-3 bg-[#FAF9F6] border border-stone-200 rounded-md text-xs focus:outline-none focus:border-stone-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-4 border border-stone-200 text-stone-600 text-xs font-bold uppercase tracking-widest rounded hover:bg-stone-50"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    className="w-2/3 py-4 bg-stone-900 hover:bg-stone-850 text-white text-xs font-bold uppercase tracking-widest rounded transition duration-200"
                  >
                    Complete Devotional Order
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Checkout Order Summary sidebar */}
          <div className="lg:col-span-5 bg-stone-100 p-8 rounded-lg border border-stone-200/50 flex flex-col justify-between h-fit space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-stone-800 pb-3 border-b border-stone-200">Order Summary</h3>
            
            {/* Displaying items to purchase */}
            <div className="space-y-4 max-h-62.5 overflow-y-auto pr-2">
              {cart.map((item: CartItem, idx: number) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-stone-800">{item.quantity}x</span>
                    <div>
                      <p className="font-medium text-stone-900">{item.product.name}</p>
                      <p className="text-[10px] text-stone-400">Size: {item.size}</p>
                    </div>
                  </div>
                  <span className="font-bold text-stone-900">Rs. {(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="space-y-2 pt-4 border-t border-stone-200/60 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-500">Subtotal</span>
                <span className="font-semibold text-stone-800">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Premium Shipping</span>
                <span className="font-semibold text-emerald-700">
                  {shippingCost === 0 ? 'Free Shipping' : `Rs. ${shippingCost.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Estimated VAT (13%)</span>
                <span className="font-semibold text-stone-800">Rs. {estimatedTax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-stone-200 text-sm font-bold text-stone-950">
                <span>Grand Total</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Order Completed Screen */
        <div className="max-w-xl mx-auto text-center py-20 bg-white border border-stone-205 p-10 rounded-lg shadow-sm space-y-6 animate-scale-up">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-emerald-600" />
          </div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400 font-bold">God bless you, {shippingName || 'valued client'}</p>
          <h2 className="text-3xl font-serif text-stone-900 leading-snug">Your Garments are being Prepared</h2>
          <p className="text-xs text-stone-500 font-light leading-relaxed">
            We have emailed your secure digital confirmation to <span className="font-bold">{shippingEmail || 'your email'}</span>. Your premium organic pieces are packaged carefully using clean, biodegradable wrap, stitched with love.
          </p>
          <div className="pt-4">
            <button 
              onClick={() => { setCurrentPage('home'); setStep(1); }}
              className="px-8 py-3.5 bg-stone-900 hover:bg-stone-850 text-white text-xs font-bold uppercase tracking-widest rounded"
            >
              Return Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

function Footer({ setCurrentPage }: FooterProps) {
  const [emailValue, setEmailValue] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailValue) {
      setSubscribed(true);
      setEmailValue('');
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-400 text-xs py-20 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Column Block */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-16">
          
          {/* Brand Intro Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-2xl font-serif tracking-[0.2em] text-white font-semibold">AGAPE</h3>
            <p className="font-light leading-relaxed max-w-sm">
              Constructing elegant apparel utilizing quiet luxury, organic textiles, fair wages, and thoughtful scripture details. Clad yourself in perfect love.
            </p>
          </div>

          {/* Corporate Catalog Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white uppercase tracking-wider font-bold">The Catalog</h4>
            <ul className="space-y-2.5 font-light">
              <li><button onClick={() => setCurrentPage('shop')} className="hover:text-white transition-colors">Linen Garments</button></li>
              <li><button onClick={() => setCurrentPage('shop')} className="hover:text-white transition-colors">Knit Cardigans</button></li>
              <li><button onClick={() => setCurrentPage('shop')} className="hover:text-white transition-colors">Heavyweight Hoodies</button></li>
              <li><button onClick={() => setCurrentPage('shop')} className="hover:text-white transition-colors">Sunday Dresses</button></li>
            </ul>
          </div>

          {/* Sanctuary Brand Story Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white uppercase tracking-wider font-bold">Our Calling</h4>
            <ul className="space-y-2.5 font-light">
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">Spiritual Foundation</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">Creation Care</button></li>
              <li><span className="text-stone-600">Fair Wages Certified</span></li>
              <li><span className="text-stone-600">Traceable Wool Co-ops</span></li>
            </ul>
          </div>

          {/* Interactive Newsletter Subscription Form */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white uppercase tracking-wider font-bold">The Covenant Journal</h4>
            <p className="font-light leading-relaxed">Join our circular journal. Receive notifications of our slow-batch micro-releases and occasional scripture reflections.</p>
            
            {subscribed ? (
              <div className="p-3.5 bg-stone-900 rounded border border-stone-800 text-[#D4C3B3] font-bold text-center">
                Welcome to the Agape Family.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  required
                  className="bg-stone-900 border border-stone-850 p-3 rounded-md grow focus:outline-none focus:border-stone-700 text-stone-200 placeholder-stone-500 text-xs"
                />
                <button 
                  type="submit"
                  className="px-5 py-3 bg-white text-stone-950 font-bold uppercase tracking-wider hover:bg-stone-100 transition-colors rounded-md"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Lower Legal Line Area */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row justify-between items-center text-stone-500 font-light space-y-4 sm:space-y-0">
          <p>© 2026 Agape Apparel Inc. "Over all these virtues put on love." — Colossians 3:14</p>
          <div className="flex space-x-6">
            <span>Creation Integrity</span>
            <span>Terms of Fellowship</span>
          </div>
        </div>
      </div>
    </footer>
  );
}