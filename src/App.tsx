import { BrowserRouter as Router, Routes, Route, Link, useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, User, Menu, X, Heart, Package, ChevronLeft, ChevronRight,
  Star, ArrowRight, Truck, Shield, RotateCcw, Filter, Mail, Lock, Eye, EyeOff,
  Minus, Plus, Trash2, MessageCircle, HelpCircle, Send, MapPin, Phone
} from 'lucide-react';
import { clsx } from 'clsx';
import { useStore } from './store';
import type { Product } from './types';
import { products as mockProducts } from './data/products';

// ==================== HEADER ====================

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, getCartCount, wishlist } = useStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(query)}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => setMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-gray-600">
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg font-poppins">K</span>
              </div>
              <span className="hidden sm:block text-xl font-bold font-poppins text-primary-700">KitHub</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-gray-600 hover:text-primary-600">Home</Link>
              <Link to="/catalog" className="text-sm font-medium text-gray-600 hover:text-primary-600">Catalog</Link>
              <Link to="/best-sellers" className="text-sm font-medium text-gray-600 hover:text-primary-600">Best Sellers</Link>
              <Link to="/top-rated" className="text-sm font-medium text-gray-600 hover:text-primary-600">Top Rated</Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-4">
              <button onClick={() => setSearchOpen(true)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                <Search className="w-5 h-5" />
              </button>
              <Link to="/wishlist" className="hidden sm:flex p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent-200 text-white text-xs rounded-full flex items-center justify-center">{wishlist.length}</span>
                )}
              </Link>
              <Link to="/cart" className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative">
                <ShoppingCart className="w-5 h-5" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-xs rounded-full flex items-center justify-center">{getCartCount()}</span>
                )}
              </Link>
              {isAuthenticated ? (
                <Link to="/profile" className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                  <User className="w-5 h-5" />
                </Link>
              ) : (
                <Link to="/login" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-full hover:bg-primary-700">
                  <User className="w-4 h-4" /> Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl lg:hidden">
              <div className="flex items-center justify-between p-4 border-b">
                <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center">
                    <span className="text-white font-bold text-lg font-poppins">K</span>
                  </div>
                  <span className="text-xl font-bold font-poppins text-primary-700">KitHub</span>
                </Link>
                <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="p-4">
                {[
                  { name: 'Home', href: '/' },
                  { name: 'Catalog', href: '/catalog' },
                  { name: 'Best Sellers', href: '/best-sellers' },
                  { name: 'FAQ', href: '/faq' },
                  { name: 'Contact', href: '/contact' },
                  { name: 'About', href: '/about' }
                ].map((item) => (
                  <Link key={item.name} to={item.href} onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg font-medium">
                    {item.name}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)} className="fixed inset-0 bg-black/50 z-40" />
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="fixed top-0 left-0 right-0 bg-white z-50 shadow-2xl">
              <div className="max-w-3xl mx-auto px-4 py-4">
                <form onSubmit={handleSearch} className="flex items-center gap-4">
                  <Search className="w-6 h-6 text-gray-400" />
                  <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for teams, players, or jerseys..." autoFocus className="flex-1 text-lg outline-none" />
                  <button type="button" onClick={() => setSearchOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                    <X className="w-6 h-6" />
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ==================== FOOTER ====================

function Footer() {
  return (
    <footer className="bg-primary-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <span className="text-white font-bold text-lg font-poppins">K</span>
              </div>
              <span className="text-xl font-bold font-poppins">KitHub</span>
            </Link>
            <p className="text-primary-200 text-sm">Your Ultimate Jersey Destination. Premium sports jerseys from around the world.</p>
          </div>
          {[
            { title: 'Shop', links: [{ name: 'Football', href: '/catalog?sport=football' }, { name: 'Cricket', href: '/catalog?sport=cricket' }, { name: 'Basketball', href: '/catalog?sport=basketball' }] },
            { title: 'Support', links: [{ name: 'FAQ', href: '/faq' }, { name: 'Contact', href: '/contact' }, { name: 'Orders', href: '/profile' }] },
            { title: 'Company', links: [{ name: 'About', href: '/about' }, { name: 'Terms', href: '/terms' }, { name: 'Privacy', href: '/privacy' }] }
          ].map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="text-sm text-primary-200 hover:text-white transition-colors">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-8 border-t border-primary-600 text-center text-sm text-primary-200">
          <p>© {new Date().getFullYear()} KitHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// ==================== PRODUCT CARD ====================

function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);
  const discount = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="group">
      <Link to={`/product/${product.slug}`} className="block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {discount > 0 && <span className="px-2 py-1 bg-accent-200 text-white text-xs font-semibold rounded-full">-{discount}%</span>}
            {product.is_new_arrival && <span className="px-2 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">New</span>}
            {product.is_best_seller && <span className="px-2 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">Best Seller</span>}
          </div>
          <button onClick={(e) => { e.preventDefault(); inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id); }}
            className={clsx('absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity',
              inWishlist ? 'bg-accent-200 text-white' : 'bg-white text-gray-600 hover:bg-accent-200 hover:text-white')}>
            <Heart className={clsx('w-5 h-5', inWishlist && 'fill-current')} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={(e) => { e.preventDefault(); addToCart(product, 'M'); }}
              className="w-full py-2.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-colors flex items-center justify-center gap-2">
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
          </div>
        </div>
        <div className="p-4">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{product.sport}</p>
          <h3 className="font-semibold text-gray-900 truncate font-poppins">{product.team_name}</h3>
          <p className="text-sm text-gray-600 truncate">{product.name}</p>
          <div className="flex items-center gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className={clsx('w-4 h-4', star <= Math.round(product.rating) ? 'text-accent-200 fill-accent-200' : 'text-gray-300')} />
            ))}
            <span className="text-xs text-gray-500">({product.review_count})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-primary-700">${product.price.toFixed(2)}</span>
            {product.compare_at_price && <span className="text-sm text-gray-400 line-through">${product.compare_at_price.toFixed(2)}</span>}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ==================== WHATSAPP BUTTON ====================

function WhatsAppButton() {
  return (
    <motion.a href="https://wa.me/1234567890?text=Hello%20KitHub%20Team,%20I%20need%20assistance."
      target="_blank" rel="noopener noreferrer" initial={{ scale: 0 }} animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }} className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600">
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </motion.a>
  );
}

// ==================== HOME PAGE ====================

function HomePage() {
  const [slide, setSlide] = useState(0);
  const featuredProducts = mockProducts.filter(p => p.is_featured);
  const bestSellers = mockProducts.filter(p => p.is_best_seller);

  const slides = [
    { title: 'Premium Football Jerseys', subtitle: 'From Top Clubs Worldwide', image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=1920', cta: 'Shop Football', link: '/catalog?sport=football' },
    { title: 'Cricket Collection', subtitle: 'Support Your Nation', image: 'https://images.pexels.com/photos/3657154/pexels-photo-3657154.jpeg?auto=compress&cs=tinysrgb&w=1920', cta: 'Shop Cricket', link: '/catalog?sport=cricket' },
    { title: 'New Season Arrivals', subtitle: '2024/25 Kits Now Available', image: 'https://images.pexels.com/photos/3148452/pexels-photo-3148452.jpeg?auto=compress&cs=tinysrgb&w=1920', cta: 'Shop New', link: '/catalog' },
  ];

  const sports = [
    { name: 'Football', image: 'https://images.pexels.com/photos/3148452/pexels-photo-3148452.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Cricket', image: 'https://images.pexels.com/photos/3657154/pexels-photo-3657154.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Basketball', image: 'https://images.pexels.com/photos/3558020/pexels-photo-3558020.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { name: 'Volleyball', image: 'https://images.pexels.com/photos/6203530/pexels-photo-6203530.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ];

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] lg:h-[85vh] overflow-hidden">
        {slides.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: i === slide ? 1 : 0 }}
            transition={{ duration: 0.8 }} className={clsx('absolute inset-0', i === slide ? 'z-10' : 'z-0')}>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/70 to-transparent z-10" />
            <img src={s.image} alt={s.title} className="w-full h-full object-cover scale-105" />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: i === slide ? 1 : 0, y: i === slide ? 0 : 30 }}
                  transition={{ duration: 0.6, delay: 0.2 }} className="max-w-xl">
                  <p className="text-accent-100 font-semibold mb-2 uppercase tracking-wider">{s.subtitle}</p>
                  <h1 className="text-4xl lg:text-6xl font-bold font-poppins text-white mb-4 leading-tight">{s.title}</h1>
                  <Link to={s.link} className="inline-flex items-center gap-2 px-8 py-4 bg-accent-200 text-white font-semibold rounded-full hover:bg-accent-300 shadow-lg">
                    {s.cta} <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              className={clsx('w-3 h-3 rounded-full transition-all', i === slide ? 'w-8 bg-white' : 'bg-white/50')} />
          ))}
        </div>
        <button onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={() => setSlide((slide + 1) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm">
          <ChevronRight className="w-6 h-6" />
        </button>
      </section>

      <section className="bg-primary-700 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $99' },
            { icon: Shield, title: '100% Authentic', desc: 'Genuine products only' },
            { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
            { icon: Package, title: 'Global Delivery', desc: '150+ countries' },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3 justify-center lg:justify-start">
              <f.icon className="w-8 h-8 text-accent-100 flex-shrink-0" />
              <div><p className="font-semibold text-sm">{f.title}</p><p className="text-xs text-primary-200">{f.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-poppins text-primary-700 text-center mb-8">Shop by Sport</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {sports.map((s) => (
              <Link key={s.name} to={`/catalog?sport=${s.name.toLowerCase()}`} className="group block text-center">
                <div className="aspect-square rounded-2xl overflow-hidden mb-3 bg-white shadow-sm group-hover:shadow-lg transition-all">
                  <img src={s.image} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <p className="font-medium text-gray-700 group-hover:text-primary-600">{s.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold font-poppins text-primary-700">Featured Jerseys</h2>
              <p className="text-gray-600 mt-1">Handpicked selections for you</p>
            </div>
            <Link to="/catalog" className="hidden sm:flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-primary-700 via-purple-600 to-primary-700">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold font-poppins mb-4">Get 20% Off Your First Order</h2>
          <p className="text-primary-200 mb-8">Subscribe to our newsletter for exclusive offers</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent-200" />
            <button className="px-8 py-4 bg-accent-200 text-white font-semibold rounded-full hover:bg-accent-300">Subscribe</button>
          </form>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-poppins text-primary-700 mb-8">Best Sellers</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {bestSellers.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-poppins text-primary-700 mb-8">New Arrivals</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {mockProducts.filter(p => p.is_new_arrival).slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== CATALOG PAGE ====================

function CatalogPage() {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    const sport = searchParams.get('sport');
    const search = searchParams.get('search');
    let filtered = [...mockProducts];
    if (sport) filtered = filtered.filter(p => p.sport.toLowerCase() === sport.toLowerCase());
    if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.team_name.toLowerCase().includes(search.toLowerCase()));
    setFilteredProducts(filtered);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl lg:text-3xl font-bold font-poppins text-primary-700 mb-6">
          {searchParams.get('sport') ? `${searchParams.get('sport')} Jerseys` : 'All Jerseys'}
        </h1>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {filteredProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-16">
            <Filter className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-600">No products found. Try different filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== PRODUCT PAGE ====================

function ProductPage() {
  const { slug } = useParams();
  const product = mockProducts.find(p => p.slug === slug);
  const related = mockProducts.filter(p => p.sport === product?.sport && p.id !== product?.id).slice(0, 4);
  const [image, setImage] = useState(0);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();

  if (!product) return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><p>Product not found</p></div>;

  const discount = product.compare_at_price ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100) : 0;
  const inWishlist = isInWishlist(product.id);
  const sizes = Object.keys(product.sizes);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
              <AnimatePresence mode="wait">
                <motion.img key={image} src={product.images[image]} alt={product.name}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full h-full object-cover" />
              </AnimatePresence>
              {product.images.length > 1 && (
                <>
                  <button onClick={() => setImage((image - 1 + product.images.length) % product.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow"><ChevronLeft className="w-5 h-5" /></button>
                  <button onClick={() => setImage((image + 1) % product.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow"><ChevronRight className="w-5 h-5" /></button>
                </>
              )}
              {discount > 0 && <span className="absolute top-4 left-4 px-3 py-1 bg-accent-200 text-white text-sm font-semibold rounded-full">-{discount}%</span>}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-4">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setImage(i)}
                    className={clsx('w-20 h-20 rounded-xl overflow-hidden border-2', image === i ? 'border-primary-600' : 'border-transparent')}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <p className="text-sm text-gray-500 uppercase tracking-wide">{product.sport} {product.country && `| ${product.country}`}</p>
              <h1 className="text-3xl lg:text-4xl font-bold font-poppins text-primary-700 mt-1">{product.team_name}</h1>
              <p className="text-lg text-gray-600 mt-1">{product.name}</p>

              <div className="flex items-center gap-2 my-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={clsx('w-5 h-5', s <= Math.round(product.rating) ? 'text-accent-200 fill-accent-200' : 'text-gray-300')} />
                ))}
                <span className="text-sm text-gray-500">{product.rating} ({product.review_count} reviews)</span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-primary-700">${product.price.toFixed(2)}</span>
                {product.compare_at_price && <>
                  <span className="text-xl text-gray-400 line-through">${product.compare_at_price.toFixed(2)}</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">Save ${(product.compare_at_price - product.price).toFixed(2)}</span>
                </>}
              </div>

              <div className="mb-6">
                <p className="font-medium text-gray-900 mb-3">Size</p>
                <div className="flex flex-wrap gap-3">
                  {sizes.map((s) => (
                    <button key={s} onClick={() => setSize(s)}
                      className={clsx('min-w-[48px] h-12 rounded-xl font-medium transition-all', size === s ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="font-medium text-gray-900 mb-3">Quantity</p>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden w-fit">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-gray-100"><Minus className="w-4 h-4" /></button>
                  <span className="w-12 text-center font-medium">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-gray-100"><Plus className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <button onClick={() => size && addToCart(product, size, qty)}
                  className={clsx('flex-1 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all',
                    size ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed')}>
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
                <button onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id)}
                  className={clsx('px-6 py-4 rounded-xl font-semibold transition-colors', inWishlist ? 'bg-accent-200 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')}>
                  <Heart className={clsx('w-5 h-5', inWishlist && 'fill-current')} />
                </button>
              </div>

              <div className="border-t pt-4">
                <p className="text-gray-600">{product.description}</p>
                {product.material && <p className="text-sm text-gray-500 mt-2">Material: {product.material}</p>}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold font-poppins text-primary-700 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// ==================== CART PAGE ====================

function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, clearCart } = useStore();
  const total = getCartTotal();
  const shipping = total > 99 ? 0 : 9.99;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold font-poppins text-primary-700 mb-2">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">Looks like you haven't added any jerseys yet.</p>
          <Link to="/catalog" className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700">
            Browse Products <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold font-poppins text-primary-700 mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }}
                  className="bg-white rounded-2xl shadow-sm p-4 lg:p-6 flex gap-4">
                  <Link to={`/product/${item.product?.slug}`} className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <img src={item.product?.images[0]} alt={item.product?.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link to={`/product/${item.product?.slug}`} className="font-semibold text-gray-900 hover:text-primary-600">{item.product?.team_name}</Link>
                        <p className="text-sm text-gray-600">{item.product?.name}</p>
                        <p className="text-sm text-gray-500 mt-1">Size: <span className="font-medium">{item.size}</span></p>
                      </div>
                      <button onClick={() => removeFromCart(item.product_id, item.size)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                        <button onClick={() => updateCartQuantity(item.product_id, item.size, Math.max(1, item.quantity - 1))}
                          className="p-2 hover:bg-gray-100"><Minus className="w-4 h-4" /></button>
                        <span className="w-10 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.product_id, item.size, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100"><Plus className="w-4 h-4" /></button>
                      </div>
                      <p className="text-lg font-bold text-primary-700">${((item.product?.price || 0) * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <button onClick={clearCart} className="text-sm text-gray-500 hover:text-red-600">Clear Cart</button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 border-b pb-4">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              {total < 99 && <p className="text-xs text-gray-500">Add ${(99 - total).toFixed(2)} more for free shipping</p>}
            </div>
            <div className="flex justify-between py-4 text-lg font-semibold border-t mt-2">
              <span>Total</span><span className="text-primary-700">${(total + shipping).toFixed(2)}</span>
            </div>
            <button onClick={() => navigate('/checkout')} className="w-full py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
            <Link to="/catalog" className="block text-center mt-4 text-primary-600 hover:text-primary-700 font-medium">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== CHECKOUT PAGE ====================

function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useStore();
  const [loading, setLoading] = useState(false);
  const total = getCartTotal();
  const shipping = total > 99 ? 0 : 9.99;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    clearCart();
    setLoading(false);
    alert('Order placed successfully!');
    navigate('/');
  };

  if (cart.length === 0) { navigate('/cart'); return null; }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
          <ChevronLeft className="w-5 h-5" /> Back to Cart
        </button>
        <h1 className="text-3xl font-bold font-poppins text-primary-700 mb-8">Checkout</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-semibold mb-4">Shipping Address</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                    <input type="email" placeholder="Email *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <input type="tel" placeholder="Phone *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                  <input type="text" placeholder="Address *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                  <div className="grid sm:grid-cols-3 gap-4">
                    <input type="text" placeholder="City *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                    <input type="text" placeholder="State *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                    <input type="text" placeholder="Postal Code *" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                  </div>
                  <select required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500">
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="IN">India</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                  </select>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                <div className="space-y-3">
                  {['card', 'paypal', 'upi'].map((method, i) => (
                    <label key={method} className="flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-primary-300 has-[:checked]:border-primary-600 has-[:checked]:bg-primary-50">
                      <input type="radio" name="payment" value={method} defaultChecked={i === 0} className="w-4 h-4 text-primary-600" />
                      <span className="font-medium">{method === 'card' ? 'Credit / Debit Card' : method === 'paypal' ? 'PayPal' : 'UPI'}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.product?.images[0]} alt="" className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.product?.team_name}</p>
                      <p className="text-xs text-gray-500">Size: {item.size} | Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">${((item.product?.price || 0) * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 mt-4 space-y-2">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
              </div>
              <div className="flex justify-between py-4 text-lg font-semibold border-t mt-2">
                <span>Total</span><span className="text-primary-700">${(total + shipping).toFixed(2)}</span>
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==================== LOGIN PAGE ====================

function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setUser({ id: '1', email, full_name: email.split('@')[0] });
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-700 via-primary-600 to-purple-600 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <img src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" className="w-full h-full object-cover" />
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <span className="text-primary-700 font-bold text-xl font-poppins">K</span>
          </div>
          <span className="text-2xl font-bold font-poppins text-white">KitHub</span>
        </Link>
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
          <h1 className="text-2xl font-bold font-poppins text-primary-700 text-center mb-6">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                  placeholder="you@example.com" className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required
                  placeholder="••••••••" className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-primary-600 font-medium hover:text-primary-700">
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ==================== PROFILE PAGE ====================

function ProfilePage() {
  const { user, logout, cart } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
              <User className="w-10 h-10 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Welcome back,</p>
              <h1 className="text-2xl font-bold text-gray-900">{user.full_name}</h1>
              <p className="text-gray-600">{user.email}</p>
            </div>
            <button onClick={() => { logout(); navigate('/'); }} className="ml-auto px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl font-medium">
              Logout
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/orders" className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <Package className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="font-semibold">My Orders</h3>
            <p className="text-sm text-gray-500">Track and view order history</p>
          </Link>
          <Link to="/wishlist" className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <Heart className="w-8 h-8 text-accent-200 mb-4" />
            <h3 className="font-semibold">Wishlist</h3>
            <p className="text-sm text-gray-500">Saved items for later</p>
          </Link>
          <Link to="/cart" className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow relative">
            <ShoppingCart className="w-8 h-8 text-primary-600 mb-4" />
            <h3 className="font-semibold">Cart</h3>
            <p className="text-sm text-gray-500">{cart.reduce((s, i) => s + i.quantity, 0)} items</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ==================== FAQ PAGE ====================

function FAQPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const faqs = [
    { cat: 'Orders', q: 'How long does shipping take?', a: 'Standard shipping takes 5-7 business days. Express shipping is available for 2-3 business days delivery.' },
    { cat: 'Orders', q: 'Do you offer free shipping?', a: 'Yes, we offer free standard shipping on all orders over $99.' },
    { cat: 'Orders', q: 'How can I track my order?', a: 'Once your order is shipped, you will receive an email with a tracking number.' },
    { cat: 'Returns', q: 'What is your return policy?', a: 'We offer a 30-day return policy for unworn items with original tags attached.' },
    { cat: 'Returns', q: 'How do I initiate a return?', a: 'Log into your account, go to Orders, select the order and click Return Item.' },
    { cat: 'Products', q: 'Are the jerseys authentic?', a: 'Yes, all our jerseys are 100% authentic and officially licensed.' },
    { cat: 'Products', q: 'What sizes do you offer?', a: 'We offer sizes XS through XXL for most jerseys.' },
  ];

  const filtered = search ? faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())) : faqs;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-8">
          <HelpCircle className="w-12 h-12 mx-auto text-primary-600 mb-4" />
          <h1 className="text-3xl font-bold font-poppins text-primary-700">FAQ</h1>
          <p className="text-gray-600 mt-2">Find answers to common questions</p>
          <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md mt-4 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
        </div>
        <div className="space-y-3">
          {filtered.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button onClick={() => setExpanded(expanded === `${i}` ? null : `${i}`)}
                className="w-full px-6 py-4 flex items-center justify-between text-left">
                <div>
                  <p className="text-xs text-primary-600 font-medium uppercase">{faq.cat}</p>
                  <span className="font-medium text-gray-900">{faq.q}</span>
                </div>
                <ChevronRight className={clsx('w-5 h-5 text-gray-400 transition-transform', expanded === `${i}` && 'rotate-90')} />
              </button>
              <AnimatePresence>
                {expanded === `${i}` && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="px-6 pb-4 text-gray-600">{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== CONTACT PAGE ====================

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold font-poppins text-primary-700 text-center mb-8">Contact Us</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Message Sent!</h3>
                <p className="text-gray-600">We'll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <input type="text" placeholder="Full Name" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                <input type="email" placeholder="Email" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                <input type="text" placeholder="Subject" required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500" />
                <textarea placeholder="Message" rows={5} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 resize-none" />
                <button type="submit" className="w-full py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700">Send Message</button>
              </form>
            )}
          </div>
          <div className="space-y-4">
            {[
              { icon: Mail, title: 'Email', info: 'support@kithub.com' },
              { icon: Phone, title: 'Phone', info: '+1 (800) KIT-HUBS' },
              { icon: MapPin, title: 'Address', info: '123 Sports Ave, New York, NY 10001' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-gray-600">{item.info}</p>
                </div>
              </div>
            ))}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden h-48">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30591910525!2d-74.25986652089843!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1"
                width="100%" height="100%" style={{ border: 0 }} loading="lazy" title="Map" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== ABOUT PAGE ====================

function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative py-20 bg-gradient-to-br from-primary-700 via-primary-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold font-poppins mb-4">About KitHub</h1>
          <p className="text-xl text-primary-200">Your Ultimate Jersey Destination. Founded by sports fans, for sports fans.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold font-poppins text-primary-700 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                KitHub was born from a simple frustration: finding authentic sports jerseys shouldn't be this hard. As lifelong sports fans, we knew the feeling of wanting to represent your favorite team, only to question whether the jersey you're buying is genuine.
              </p>
              <p className="text-gray-600 mb-4">
                In 2020, we set out to change that. We built direct relationships with manufacturers and authorized distributors around the world, creating a platform where authenticity is guaranteed and selection is unmatched.
              </p>
              <p className="text-gray-600">
                Today, we serve millions of happy customers across 150+ countries, delivering everything from Premier League kits to World Cup special editions.
              </p>
            </div>
            <motion.img initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Sports" className="rounded-2xl shadow-lg" />
          </div>
        </div>
      </section>
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '2M+', label: 'Happy Customers' },
              { value: '150+', label: 'Countries Served' },
              { value: '10,000+', label: 'Products' },
              { value: '99%', label: 'Satisfaction Rate' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl lg:text-5xl font-bold font-poppins text-primary-600">{stat.value}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold font-poppins text-primary-700 text-center mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Authenticity', desc: '100% genuine products guaranteed' },
              { icon: Heart, title: 'Passion', desc: 'Fans first, always' },
              { icon: Package, title: 'Quality', desc: 'Premium materials and craftsmanship' },
              { icon: Truck, title: 'Service', desc: 'Fast, reliable worldwide shipping' },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl shadow-sm p-6 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-primary-100 flex items-center justify-center mb-4">
                  <v.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ==================== MAIN APP ====================

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={
          <>
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="/product/:slug" element={<ProductPage />} />
                <Route path="/best-sellers" element={<CatalogPage />} />
                <Route path="/top-rated" element={<CatalogPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/wishlist" element={<ProfilePage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
            </main>
            <Footer />
            <WhatsAppButton />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
