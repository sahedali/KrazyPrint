import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Phone, Mail, Truck, ChevronLeft, ChevronRight, Star,
  Diamond, Monitor, Zap, MessageCircle, MapPin, Clock,
  Facebook, Linkedin, Youtube, Twitter, Instagram, Shield,
  CheckCircle, ArrowRight, FileText, BookOpen, CreditCard,
  Image as ImageIcon, Award, Layers, Menu, X
} from 'lucide-react';

// ── Hero slides ─────────────────────────────────────────────────
const SLIDES = [
  {
    id: 1,
    bg: '/hero1.png',
    badge: '🎉 NEW USER OFFER',
    headline: <>Use Coupon Code <span className="lp-coupon">FIRST31</span> and get <span className="lp-orange">31% Discount</span></>,
    sub: '+ Free Shipping on First Order',
    and: true,
    headline2: <>Use Coupon Code <span className="lp-coupon">DEAL25</span> and get <span className="lp-orange">25% Discount</span></>,
    sub2: 'on your Next order',
    cta: 'Order Now',
  },
  {
    id: 2,
    bg: '/hero2.png',
    badge: '📚 BOOK PRINTING',
    headline: <>Premium <span className="lp-orange">Book & Photo Album</span> Printing</>,
    sub: 'Hardcover, Softcover — delivered across India',
    cta: 'Explore Books',
  },
  {
    id: 3,
    bg: '/hero3.png',
    badge: '🏢 CORPORATE',
    headline: <>Letterheads, Certificates &amp; <span className="lp-orange">Business Stationery</span></>,
    sub: 'Professional printing for offices and enterprises',
    cta: 'Get a Quote',
  },
];

// ── Products ────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 'visiting-card', title: 'Visiting Card', icon: CreditCard, badge: 'New' },
  { id: 'playing-cards', title: 'Customised Playing Cards', icon: Layers, badge: 'New' },
  { id: 'documents', title: 'Documents Printing', icon: FileText, badge: null },
  { id: 'book', title: 'Book Printing', icon: BookOpen, badge: null },
  { id: 'letterhead', title: 'Letter Head Printing', icon: FileText, badge: null },
  { id: 'certificates', title: 'Certificates Printing', icon: Award, badge: null },
  { id: 'brochure', title: 'Brochure Printing', icon: Layers, badge: null },
  { id: 'notebook', title: 'Notebook Printing', icon: BookOpen, badge: null },
  { id: 'sticker', title: 'Sticker Printing', icon: ImageIcon, badge: null },
  { id: 'photo-album', title: 'Photo Album Printing', icon: ImageIcon, badge: null },
  { id: 'poster', title: 'Poster Printing', icon: Monitor, badge: null },
  { id: 'leaflet', title: 'Leaflet / Pamphlet', icon: FileText, badge: null },
];

// Product gradient palettes
const PRODUCT_COLORS = [
  ['#1e3a5f', '#2563eb'], ['#7c2d12', '#ea580c'], ['#14532d', '#16a34a'],
  ['#4a1d96', '#7c3aed'], ['#1e3a5f', '#0ea5e9'], ['#7f1d1d', '#dc2626'],
  ['#134e4a', '#0d9488'], ['#3b0764', '#9333ea'], ['#1c1917', '#78716c'],
  ['#0c4a6e', '#0284c7'], ['#422006', '#d97706'], ['#0f172a', '#475569'],
];

// ── Reviews ─────────────────────────────────────────────────────
const REVIEWS = [
  {
    name: 'Siddharth Pati',
    date: '04th Sep 2022',
    stars: 5,
    text: '"I have been using their services for a long time to print text materials in book format and their services have been satisfactory. Recommended for sure."',
  },
  {
    name: 'Priya Sharma',
    date: '18th Jan 2023',
    stars: 5,
    text: '"Great for students! Easy to use and very affordable. The print quality is excellent and delivery was on time."',
  },
  {
    name: 'Ahmed Z.',
    date: '10th Mar 2023',
    stars: 4,
    text: '"Ordered business cards and letterheads for our company. Outstanding quality and professional finish. Will order again."',
  },
];

// ── Steps ────────────────────────────────────────────────────────
const STEPS = [
  { num: 1, title: 'Upload Your File', desc: 'Upload PDF, DOC, JPG or any document — up to 50 MB', icon: FileText },
  { num: 2, title: 'Choose Print Settings', desc: 'Select paper size, colour mode, binding, copies & more', icon: Layers },
  { num: 3, title: 'Place Order for Delivery', desc: 'Confirm details & we deliver pan-India at your doorstep', icon: Truck },
];

// ── Footer links ─────────────────────────────────────────────────
const FOOTER_PRODUCTS = [
  'Documents Printing', 'Letterhead Printing', 'Certificates Printing',
  'Poster Printing', 'Notebook Printing', 'Brochure Printing',
  'Leaflet / Pamphlet printing', 'Sticker Printing', 'Photo Album Printing',
];
const FOOTER_COMPANY = ['About', 'Rate Calculator', 'Contact Us', 'Sitemap', 'Printster Printing Services'];
const FOOTER_POLICIES = ['Payment Terms', 'Refund Policy', 'Cancellation Policy', 'Disclaimer/Privacy Policy'];
const FOOTER_WORK = ['Delivery Terms', 'Quality Terms', 'Terms & Conditions', 'FAQ'];

// ──────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [mobileNav, setMobileNav] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  // Auto-advance hero
  const nextSlide = useCallback(() => setSlide(s => (s + 1) % SLIDES.length), []);
  const prevSlide = () => setSlide(s => (s - 1 + SLIDES.length) % SLIDES.length);
  useEffect(() => {
    const t = setInterval(nextSlide, 5000);
    return () => clearInterval(t);
  }, [nextSlide]);

  // Auto-advance reviews
  useEffect(() => {
    const t = setInterval(() => setReviewIdx(i => (i + 1) % REVIEWS.length), 6000);
    return () => clearInterval(t);
  }, []);

  const goOrder = () => navigate('/order');

  return (
    <div className="lp-root">
      {/* ── Top info bar ─────────────────────────── */}
      <div className="lp-topbar">
        <div className="lp-topbar-inner">
          <div className="lp-topbar-left">
            <a href="tel:+916292092620" className="lp-topbar-link">
              <Phone size={13} /> +91 6292092620
            </a>
            <a href="mailto:mail@Krazy Print N Fabs" className="lp-topbar-link">
              <Mail size={13} /> mail@Krazy Print N Fabs
            </a>
          </div>
          <div className="lp-topbar-right">
            <a href="#" className="lp-topbar-link"><Truck size={13} /> Track Order</a>
          </div>
        </div>
      </div>

      {/* ── Navbar ───────────────────────────────── */}
      <nav className="lp-nav">
        <div className="lp-nav-inner">
          {/* Logo */}
          <Link to="/" className="lp-logo">
            <div className="lp-logo-icon">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <ellipse cx="20" cy="28" rx="12" ry="10" fill="#e63b2e" />
                <ellipse cx="14" cy="18" rx="9" ry="13" fill="#f5a623" transform="rotate(-18 14 18)" />
                <ellipse cx="26" cy="16" rx="8" ry="12" fill="#2e7d32" transform="rotate(15 26 16)" />
              </svg>
            </div>
            <div>
              <span className="lp-logo-name">Krazy Print N Fabs</span>
              <span className="lp-logo-tag">®</span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="lp-nav-links">
            <button onClick={goOrder} className="lp-nav-link">Documents Printing</button>
            <button onClick={goOrder} className="lp-nav-link">Poster Printing</button>
            <button onClick={goOrder} className="lp-nav-link">Brochure Printing</button>
            <button onClick={goOrder} className="lp-nav-link">Our Services</button>
            <button onClick={goOrder} className="lp-nav-bulk">Bulk Order</button>
            <button className="lp-nav-auth">Login</button>
            <button className="lp-nav-auth">Signup</button>
          </div>

          {/* Mobile hamburger */}
          <button className="lp-hamburger" onClick={() => setMobileNav(v => !v)}>
            {mobileNav ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileNav && (
          <div className="lp-mobile-menu">
            {['Documents Printing', 'Poster Printing', 'Brochure Printing', 'Our Services'].map(l => (
              <button key={l} onClick={() => { setMobileNav(false); goOrder(); }} className="lp-mobile-link">{l}</button>
            ))}
            <button onClick={() => { setMobileNav(false); goOrder(); }} className="lp-nav-bulk lp-mobile-bulk">Bulk Order</button>
            <div className="lp-mobile-auth-row">
              <button className="lp-nav-auth">Login</button>
              <button className="lp-nav-auth">Signup</button>
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero Carousel ────────────────────────── */}
      <section className="lp-hero">
        {SLIDES.map((sl, i) => (
          <div
            key={sl.id}
            className={`lp-hero-slide ${i === slide ? 'lp-slide-active' : ''}`}
          >
            <div className="lp-hero-content">
              <span className="lp-hero-badge">{sl.badge}</span>
              <h1 className="lp-hero-headline">{sl.headline}</h1>
              <p className="lp-hero-sub">{sl.sub}</p>
              {sl.and && (
                <>
                  <div className="lp-hero-and">&amp;</div>
                  <h2 className="lp-hero-headline lp-hero-headline2">{sl.headline2}</h2>
                  <p className="lp-hero-sub">{sl.sub2}</p>
                </>
              )}
              <button className="lp-hero-cta" onClick={goOrder}>{sl.cta} <ArrowRight size={16} /></button>
            </div>
            <div className="lp-hero-img-wrap">
              <img src={sl.bg} alt="hero" className="lp-hero-img" />
            </div>
          </div>
        ))}

        {/* Prev / Next */}
        <button className="lp-hero-arrow lp-hero-prev" onClick={prevSlide}><ChevronLeft size={24} /></button>
        <button className="lp-hero-arrow lp-hero-next" onClick={nextSlide}><ChevronRight size={24} /></button>

        {/* Dots */}
        <div className="lp-hero-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={`lp-hero-dot ${i === slide ? 'lp-dot-active' : ''}`} onClick={() => setSlide(i)} />
          ))}
        </div>

        {/* Feature badges */}
        <div className="lp-hero-features">
          <div className="lp-hero-feat"><Diamond size={28} className="lp-feat-icon" /> <div><strong>PREMIUM QUALITY</strong><span>Finest Materials</span></div></div>
          <div className="lp-hero-feat"><Monitor size={28} className="lp-feat-icon" /><div><strong>HIGH DEFINITION</strong><span>Vibrant &amp; Sharp Prints</span></div></div>
          <div className="lp-hero-feat"><Truck size={28} className="lp-feat-icon" />  <div><strong>FAST DELIVERY</strong><span>On-time, Every Time</span></div></div>
        </div>
      </section>

      {/* ── Corporate enquiry stripe ─────────────── */}
      <div className="lp-corp-stripe">
        <span>For Bulk / Corporate Enquiry contact us @ <strong>+91 9278099341</strong></span>
        <a href="https://wa.me/919278099341" target="_blank" rel="noreferrer" className="lp-whatsapp-btn">
          <MessageCircle size={16} /> WhatsApp Us
        </a>
      </div>

      {/* ── Products Grid ─────────────────────────── */}
      <section className="lp-products">
        <h2 className="lp-section-title">Our Products</h2>
        <div className="lp-products-grid">
          {PRODUCTS.map((p, idx) => {
            const Icon = p.icon;
            const [c1, c2] = PRODUCT_COLORS[idx % PRODUCT_COLORS.length];
            return (
              <div
                key={p.id}
                className="lp-product-card"
                onMouseEnter={() => setHoveredProduct(p.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="lp-product-img-wrap" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
                  <Icon size={52} color="rgba(255,255,255,0.85)" />
                  {p.badge && <span className="lp-product-badge">{p.badge}</span>}
                  {hoveredProduct === p.id && (
                    <div className="lp-product-overlay">
                      <button className="lp-overlay-btn lp-overlay-view" onClick={goOrder}>View Details</button>
                      <button className="lp-overlay-btn lp-overlay-order" onClick={goOrder}>Order Now</button>
                    </div>
                  )}
                </div>
                <p className="lp-product-title">{p.title}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Reviews ──────────────────────────────── */}
      <section className="lp-reviews">
        <div className="lp-reviews-photo">
          <div className="lp-reviews-photo-overlay" />
        </div>
        <div className="lp-reviews-content">
          <h2 className="lp-reviews-title">Customer Reviews</h2>
          <div className="lp-reviews-carousel">
            {REVIEWS.map((r, i) => (
              <div key={i} className={`lp-review-item ${i === reviewIdx ? 'lp-review-active' : ''}`}>
                <p className="lp-review-text">{r.text}</p>
                <div className="lp-review-stars">
                  {Array.from({ length: r.stars }).map((_, j) => (
                    <Star key={j} size={16} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p className="lp-review-name">{r.name}</p>
                <p className="lp-review-date">{r.date}</p>
              </div>
            ))}
          </div>
          <div className="lp-reviews-nav">
            <button className="lp-rev-arrow" onClick={() => setReviewIdx(i => (i - 1 + REVIEWS.length) % REVIEWS.length)}>
              <ChevronLeft size={20} />
            </button>
            <div className="lp-rev-dots">
              {REVIEWS.map((_, i) => (
                <button key={i} className={`lp-rev-dot ${i === reviewIdx ? 'lp-rev-dot-active' : ''}`} onClick={() => setReviewIdx(i)} />
              ))}
            </div>
            <button className="lp-rev-arrow" onClick={() => setReviewIdx(i => (i + 1) % REVIEWS.length)}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────── */}
      <section className="lp-steps">
        <div className="lp-steps-inner">
          <h2 className="lp-section-title lp-steps-title">Order in 3 Easy Steps</h2>
          <p className="lp-steps-sub">Using our platform is simple:</p>
          <div className="lp-steps-grid">
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.num} className="lp-step-card">
                  <div className="lp-step-num">{s.num}</div>
                  <div className="lp-step-icon-wrap"><Icon size={32} color="#e63b2e" /></div>
                  <h3 className="lp-step-title">{s.title}</h3>
                  <p className="lp-step-desc">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── About blurb ──────────────────────────── */}
      <section className="lp-about">
        <div className="lp-about-inner">
          <h2 className="lp-about-title">Your Reliable Printing Partner</h2>
          <p className="lp-about-text">
            DocumentsPrint proudly provides online printing services in India for students, businesses, and professionals.
            We make printing easy, fast, and affordable. From single documents to bulk corporate orders — we've got you covered.
          </p>
          <p className="lp-about-tagline"><strong>DocumentsPrint – Professional Printing Made Easy.</strong></p>
        </div>
      </section>

      {/* ── Quotation CTA banner ──────────────────── */}
      <section className="lp-quotation">
        <div className="lp-quotation-inner">
          <span>For Bulk / Corporate Enquiry contact us @ <strong>9278099341</strong></span>
          <button className="lp-quotation-btn" onClick={goOrder}>Get Quotation</button>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="lp-footer">
        <div className="lp-footer-grid">
          {/* Products */}
          <div className="lp-footer-col lp-footer-col-wide">
            <h4 className="lp-footer-heading">Our Products</h4>
            <div className="lp-footer-products-cols">
              <ul className="lp-footer-list">
                {FOOTER_PRODUCTS.slice(0, 5).map(p => <li key={p}><button className="lp-footer-link" onClick={goOrder}>{p}</button></li>)}
              </ul>
              <ul className="lp-footer-list">
                {FOOTER_PRODUCTS.slice(5).map(p => <li key={p}><button className="lp-footer-link" onClick={goOrder}>{p}</button></li>)}
              </ul>
            </div>
          </div>

          {/* Who we are */}
          <div className="lp-footer-col">
            <h4 className="lp-footer-heading">Who we are</h4>
            <ul className="lp-footer-list">
              {FOOTER_COMPANY.map(c => <li key={c}><a href="#" className="lp-footer-link">{c}</a></li>)}
            </ul>
          </div>

          {/* Policies */}
          <div className="lp-footer-col">
            <h4 className="lp-footer-heading">Policies</h4>
            <ul className="lp-footer-list">
              {FOOTER_POLICIES.map(p => <li key={p}><a href="#" className="lp-footer-link">{p}</a></li>)}
            </ul>
            <h4 className="lp-footer-heading lp-footer-heading-mt">Work with us</h4>
            <ul className="lp-footer-list">
              {FOOTER_WORK.map(w => <li key={w}><a href="#" className="lp-footer-link">{w}</a></li>)}
            </ul>
          </div>

          {/* Assistance */}
          <div className="lp-footer-col">
            <h4 className="lp-footer-heading">Need assistance or help?</h4>
            <div className="lp-footer-contact">
              <p><Phone size={14} /> +91 - 6292092620</p>
              <p className="lp-footer-hours">(Mon-Sat: 10am to 7pm IST)</p>
              <p><Mail size={14} /> mail@Krazy Print N Fabs</p>
            </div>
            <button className="lp-footer-btn lp-footer-btn-green" onClick={goOrder}><Truck size={14} /> Track Order</button>
            <button className="lp-footer-btn lp-footer-btn-outline"><Mail size={14} /> Any Question?</button>

            <h4 className="lp-footer-heading lp-footer-heading-mt">Secure Payment</h4>
            <div className="lp-footer-payments">
              {['Paytm', 'Visa', 'PayU', 'MasterCard', 'Amex', 'RuPay'].map(b => (
                <span key={b} className="lp-payment-badge">{b}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="lp-footer-bottom">
          <p>© 2026 Krazy Print N Fabs — a division of JB Intertrade Corp Private Limited</p>
          <div className="lp-footer-social">
            <a href="#" className="lp-social-btn lp-fb"><Facebook size={16} /></a>
            <a href="#" className="lp-social-btn lp-li"><Linkedin size={16} /></a>
            <a href="#" className="lp-social-btn lp-yt"><Youtube size={16} /></a>
            <a href="#" className="lp-social-btn lp-tw"><Twitter size={16} /></a>
            <a href="#" className="lp-social-btn lp-ig"><Instagram size={16} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
