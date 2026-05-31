import React, { useState, useEffect, createContext, useContext, useRef, useCallback, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Utensils, Gift, Sparkles, Star, Award, Truck, ShieldCheck, Clock,
  Phone, Mail, MapPin, Package, Sofa, Palette, CheckCircle2,
  ChevronRight, ArrowRight, Menu, X, Send, Gem, Globe,
  ArrowLeft, ShoppingBag, Box, Flame, RotateCcw, ArrowUpRight,
  Factory, BadgeCheck, Ship, FileCheck, Layers, Users, Target, DollarSign,
  User, Lock, Eye, EyeOff, Loader, Shield, Search, XCircle, TrendingUp,
  Handshake, Percent, MessageCircle, Headphones, BarChart3,
  Rss, SlidersHorizontal, Building2,
} from 'lucide-react';

/* ---------- inline social icons (removed from lucide-react) ---------- */
const socialIcons = {
  Facebook: (props = {}) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>,
  Instagram: (props = {}) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  Linkedin: (props = {}) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
  Youtube: (props = {}) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.94 29.94 0 001 11.75a29.94 29.94 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29.94 29.94 0 00.46-5.25 29.94 29.94 0 00-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>,
  Twitter: (props = {}) => <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46L20 4"/></svg>,
};
import './styles.css';
import WhatsAppButton from './components/WhatsAppButton';
import CookieBanner from './components/CookieBanner';
import FAQ from './pages/FAQ';
import CustomerStories from './pages/CustomerStories';
import Blog from './pages/Blog';
import Certificates from './pages/Certificates';
import Catalog from './pages/Catalog';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Partners from './pages/Partners';
import NotFound from './pages/NotFound';

/* ==================================================================================
   i18n — ENGLISH-FIRST for Global B2B Procurement Audience
   ================================================================================== */

const i18n = {
  en: {
    lang: 'en', langLabel: '中文', langSwitch: '简体中文',
    brand: 'JINGTAI YIXUAN', brandSub: 'Premium Manufacturing Partner',
    slogan: 'Crafting Excellence for Global Brands',
    heroTitle1: 'Your Trusted Partner for',
    heroTitle2: 'Premium Custom Manufacturing',
    heroDesc: 'From concept to container — we design, manufacture, and deliver custom home goods, tableware, gift sets, and kitchen appliances for brands and businesses worldwide. ISO-certified facilities, ethical sourcing, end-to-end quality control.',
    heroBtn1: 'Explore Capabilities',
    heroBtn2: 'Request a Quote',
    trust1: 'ISO Certified',
    trust2: '20+ Years',
    trust3: 'Global Shipping',
    nav: ['Home', 'Products', 'Capabilities', 'FAQ', 'Stories', 'News', 'Certs', 'Partners', 'About', 'Contact'],
    navPaths: ['#/', '#/products', '#/custom', '#/faq', '#/stories', '#/blog', '#/certs', '#/partners', '#/about', '#/contact'],
    consultBtn: 'Get a Quote',
    searchPlaceholder: 'Search products...',

    // New page refs
    faqPage: 'FAQ & Trade Terms',
    storiesPage: 'Customer Stories',
    blogPage: 'Industry News',
    certsPage: 'Certifications',
    catalogPage: 'Download Catalog',
    privacyPage: 'Privacy Policy',
    termsPage: 'Terms of Service',

    // Trust bar
    trustItems: [
      { icon: BadgeCheck, label: 'ISO 9001 Certified', sub: 'Quality Management' },
      { icon: Factory, label: '50,000㎡ Facility', sub: 'Advanced Production Lines' },
      { icon: Globe, label: '45+ Countries', sub: 'Global Export Network' },
      { icon: Users, label: '300+ Skilled Artisans', sub: 'Craftsmanship Excellence' },
    ],

    // Categories — procurement-oriented
    cats: [
      { icon: Utensils, name: 'Tableware & Drinkware', desc: 'Bone china, porcelain, glass & stainless steel. Custom logo, shape & packaging. MOQ from 300 units.', color: '#c99a6b', moq: 'MOQ 300', lead: 'Lead: 25-35 days' },
      { icon: Sofa, name: 'Home & Living', desc: 'Bedding, textiles, aromatherapy, décor. OEKO-TEX certified materials. Private label available.', color: '#8b6f5e', moq: 'MOQ 200', lead: 'Lead: 20-30 days' },
      { icon: Gift, name: 'Corporate Gifts', desc: 'Premium gift boxes, holiday sets & promotional merchandise. Full customization with brand packaging.', color: '#b8473e', moq: 'MOQ 100', lead: 'Lead: 15-25 days' },
      { icon: Sparkles, name: 'Kitchen Appliances', desc: 'Branded small appliances — coffee machines, cookers, blenders. CE/FCC/UL certified. OEM/ODM.', color: '#5a7a8a', moq: 'MOQ 500', lead: 'Lead: 35-45 days' },
    ],
    catTitle: 'What We Manufacture',
    catDesc: 'Four specialized production lines. One partner. From prototyping to mass production, we handle every detail.',
    catTag: 'Product Categories',
    catLink: 'View Details',

    // Products — 1688 verified suppliers. FOB Xi'an pricing. All support OEM/ODM brand customization.
    products: [
      {
        id: 1, category: 'Tableware & Drinkware', tag: 'Best Seller',
        image: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600&q=85&fit=crop&auto=format',
        price: '$13.50 – $18.90 / set',
        moq: 'MOQ: 200 sets',
        moqPrice: '$12.20/set at 500+',
        name: 'Jingdezhen 56-Pc Fine Bone China Dinner Set',
        desc: '56-piece collection. 1280°C high-fired, lead-free glaze, microwave & dishwasher safe. Custom decal / laser logo. Export 5-ply packaging. Supports OEM/ODM brand customization.',
        specs: ['56-Piece Set', 'Bone China ≥42%', 'FDA/LFGB Certified', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Jingdezhen Heritage. Modern Manufacturing.',
          fullDesc: 'Sourced from Jingdezhen, China\'s porcelain capital. 56-piece set including dinner plates, salad plates, soup bowls, rice bowls, spoons, and serving dishes. Fired at 1280°C in computer-controlled kilns. Available in matte or gloss white with custom color rim options. Logo application via decal transfer, laser engraving, or in-glaze stamping. Full OEM/ODM support: custom shapes, brand colors, private-label packaging.',
          features: ['56-piece full set: dinner/salad/soup/rice bowls + spoons + serving ware', 'Jingdezhen white kaolin clay, bone ash ≥42%, whiteness ≥80%', '1280°C high-fire, lead & cadmium free, FDA/LFGB compliant', 'Microwave, dishwasher, and oven safe up to 200°C', 'Custom logo: decal transfer, laser engraving, or in-glaze stamp', 'OEM/ODM: custom shape, color rim, private label packaging'],
          params: [
            ['Material', 'Fine Bone China (≥42% ash)'], ['Whiteness', '≥80%'],
            ['Firing Temp', '1280°C Reduction'], ['Pieces', '56-Piece Full Set'],
            ['MOQ', '200 sets'], ['Lead Time', '25-35 days'],
            ['Certifications', 'FDA / LFGB / SGS'], ['Packaging', 'Export 5-Ply Carton'],
          ],
          images: [
            'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 2, category: 'Tableware & Drinkware', tag: 'New',
        image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=85&fit=crop&auto=format',
        price: '$4.80 – $7.50 / set',
        moq: 'MOQ: 300 sets',
        moqPrice: '$4.20/set at 1,000+',
        name: 'Borosilicate Glass Pitcher & Cup Set (1.8L)',
        desc: 'High borosilicate glass. -20°C to 150°C thermal shock resistant. 1 pitcher + 4 cups. Custom logo printing or engraving. Supports OEM/ODM brand customization.',
        specs: ['Borosilicate Glass', '-20°C~150°C', '1.8L + 4 Cups', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Crystal Clear Quality. Everyday Durability.',
          fullDesc: 'Made from high borosilicate glass (SiO₂ ≥80%), resistant to thermal shock from -20°C to 150°C. Ideal for cold brew, iced tea, fruit-infused water, and hot beverages. Set includes one 1.8L pitcher with stainless steel lid and 4 matching cups. Custom logo via screen printing, UV printing, or laser engraving. Full OEM/ODM: custom bottle shape, color, gift box packaging design.',
          features: ['High borosilicate glass (SiO₂ ≥80%), BPA-free', 'Thermal shock resistant: -20°C to 150°C', '1.8L pitcher + 4 cups (250ml each), gift box option', 'Stainless steel lid with silicone seal ring', 'Custom logo: screen printing, UV print, or laser engraving', 'OEM/ODM: custom shape, color, packaging, private label'],
          params: [
            ['Material', 'High Borosilicate Glass'], ['Capacity', 'Pitcher 1.8L / Cup 250ml'],
            ['Temp Range', '-20°C to 150°C'], ['Set', '1 Pitcher + 4 Cups'],
            ['MOQ', '300 sets'], ['Lead Time', '15-25 days'],
            ['Certifications', 'LFGB / SGS / FDA'], ['Packaging', 'Color Box / Bulk'],
          ],
          images: [
            'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 3, category: 'Home & Living', tag: 'Premium',
        image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=85&fit=crop&auto=format',
        price: '$32.00 – $52.00 / set',
        moq: 'MOQ: 100 sets',
        moqPrice: '$28.50/set at 300+',
        name: '19 Momme Mulberry Silk Bedding 4-Pc Set',
        desc: '100% Grade 6A mulberry silk, 19 momme. OEKO-TEX certified. Hidden zipper closure. Custom color & private label. Supports OEM/ODM brand customization.',
        specs: ['19 Momme Silk', 'OEKO-TEX 100', '4-Piece Set', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Grade 6A Silk. Factory-Direct Quality.',
          fullDesc: 'Sourced from certified mulberry silk farms in Jiangsu. Grade 6A long-strand silk at 19 momme weight for the ideal balance of durability and softness. Set includes 1 duvet cover, 1 flat sheet, and 2 pillowcases with hidden zipper closures. OEKO-TEX Standard 100 certified. Available in 18 standard colors plus Pantone custom matching. Full OEM/ODM: custom embroidery, brand labels, gift box packaging.',
          features: ['100% Grade 6A mulberry silk, SGS & OEKO-TEX certified', '19 momme weight — ideal durability-to-softness ratio', '4-piece set: duvet cover + flat sheet + 2 pillowcases', 'Hidden zipper closure, envelope pillowcase design', '18 standard colors + Pantone custom matching', 'OEM/ODM: custom embroidery, brand tags, private label packaging'],
          params: [
            ['Material', '100% Mulberry Silk (6A)'], ['Weight', '19 Momme'],
            ['Certification', 'OEKO-TEX 100 / SGS'], ['Set', '4 Pieces (Duvet+Sheet+2PC)'],
            ['MOQ', '100 sets'], ['Lead Time', '18-25 days'],
            ['Colors', '18 Std + Pantone'], ['Packaging', 'Branded Gift Box'],
          ],
          images: [
            'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1600369672770-985fd35ea613?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 4, category: 'Home & Living', tag: 'Popular',
        image: 'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=600&q=85&fit=crop&auto=format',
        price: '$2.80 – $4.80 / unit',
        moq: 'MOQ: 500 units',
        moqPrice: '$2.20/unit at 2,000+',
        name: 'Reed Diffuser Aromatherapy Set (120ml)',
        desc: '120ml fragrance oil + 6 rattan reeds. 7-15 day lasting. 12 base scents, custom scent formulation available. Hotel & spa grade. Supports OEM/ODM brand customization.',
        specs: ['120ml Oil', 'Custom Scent', 'IFRA/REACH', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Signature Scents. Branded Bottles.',
          fullDesc: '120ml premium fragrance oil with 6 natural rattan reeds in a frosted glass bottle. Available in 12 base scents across 4 families: Floral, Woody, Fresh, Oriental. Custom fragrance formulation available (MOQ applies). Bottle shape, color, label, and packaging fully customizable. Widely used by hotels, spas, and retail brands. Full OEM/ODM: custom scent, bottle design, branded packaging.',
          features: ['120ml fragrance oil, 6 natural rattan reed sticks', '12 base scents in 4 fragrance families', 'Custom scent formulation available (2,000+ MOQ)', 'Frosted glass bottle, fully customizable design', 'CE / REACH / IFRA compliant fragrance oils', 'OEM/ODM: custom scent, bottle, label, gift box packaging'],
          params: [
            ['Volume', '120ml Oil + 6 Reeds'], ['Duration', '7-15 Days (per fill)'],
            ['Scents', '12 Base + Custom'], ['Bottle', 'Frosted Glass'],
            ['MOQ', '500 units'], ['Lead Time', '12-18 days'],
            ['Certification', 'REACH / IFRA / CE'], ['Packaging', 'Gift Box / Bulk'],
          ],
          images: [
            'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 5, category: 'Corporate Gifts', tag: 'Recommended',
        image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e4?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1607344645866-009c320b63e4?w=600&q=85&fit=crop&auto=format',
        price: '$8.90 – $22.00 / unit',
        moq: 'MOQ: 100 units',
        moqPrice: '$7.20/unit at 500+',
        name: 'Premium Corporate Gift Box — Full Custom',
        desc: '3-tier configuration: Economy/Premium/Luxury. Tea set + scented candle + artisan treats. Full brand packaging design. Supports OEM/ODM brand customization.',
        specs: ['3 Tiers', 'Full Custom Design', 'Brand Packaging', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Branded Gifts. Seamless Customization.',
          fullDesc: 'Designed for corporate gifting, client appreciation, trade show giveaways, and employee recognition. Three tiers available: Economy (single item), Premium (3 items), and Luxury (5+ items with premium finishing). Products include custom tea sets, scented candles, notebooks, pens, and artisan snacks — all brandable. FSC-certified paper with soy-based inks available. Full OEM/ODM: product curation, packaging design, brand integration.',
          features: ['3 tiers: Economy / Premium / Luxury for any budget', 'Custom product curation: tea, candle, stationery, snacks', 'Full brand packaging design service included', 'FSC-certified paper, soy-based inks, plastic-free options', 'Drop-tested packaging for international courier transit', 'OEM/ODM: full product + packaging custom design, dedicated PM'],
          params: [
            ['Tiers', 'Economy / Premium / Luxury'], ['Contents', '1-5+ Custom Items'],
            ['Paper', 'FSC Certified (optional)'], ['MOQ', '100 units'],
            ['Lead Time', '15-25 days'], ['Design Service', 'Included'],
            ['Special Finish', 'Foil / Emboss / Spot UV'], ['Shipping', 'Retail-Ready Carton'],
          ],
          images: [
            'https://images.unsplash.com/photo-1607344645866-009c320b63e4?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1513885535751-8b9238bd735a?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 6, category: 'Corporate Gifts', tag: 'Seasonal',
        image: 'https://images.unsplash.com/photo-1607920592519-c3b19a2f87c6?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1607920592519-c3b19a2f87c6?w=600&q=85&fit=crop&auto=format',
        price: '$7.50 – $18.00 / unit',
        moq: 'MOQ: 200 units',
        moqPrice: '$6.20/unit at 500+',
        name: 'Chinese New Year / Holiday Gift Collection',
        desc: 'Festival-themed gift boxes. Tea + treats + red envelopes. Custom design with zodiac/year motifs. 8-10 week pre-order. Supports OEM/ODM brand customization.',
        specs: ['Festival Themes', 'Custom Motifs', 'Tea + Treats Set', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Festival Gifting. Made Memorable.',
          fullDesc: 'Specialized festival gift collections for Chinese New Year, Mid-Autumn Festival, Dragon Boat Festival, and Christmas. Each collection features curated premium teas, traditional festival snacks, and auspicious accessories. Custom zodiac/year motifs, brand colors, and multi-language packaging for global distribution. Full OEM/ODM: custom contents, packaging design, brand integration.',
          features: ['Chinese New Year, Mid-Autumn, Dragon Boat, Christmas themes', 'Curated premium tea + traditional snacks + accessories', 'Custom zodiac/year motifs with full brand integration', 'Traditional red & gold or modern minimalist packaging', 'Multi-language packaging: EN/CN/JP/KR/FR/DE', 'OEM/ODM: full custom contents, packaging, brand identity'],
          params: [
            ['Festivals', 'CNY / Mid-Autumn / Xmas'], ['Contents', 'Tea + Snacks + Accessories'],
            ['Design', 'Custom Motifs + Brand'], ['Languages', 'Multi-Language Option'],
            ['MOQ', '200 units'], ['Lead Time', '20-30 days'],
            ['Pre-Order', '8-10 Weeks Ahead'], ['Packaging', 'Gift Box / Tote'],
          ],
          images: [
            'https://images.unsplash.com/photo-1607920592519-c3b19a2f87c6?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1635639740502-a32cb405e7a5?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 7, category: 'Kitchen Appliances', tag: 'Hot',
        image: 'https://images.unsplash.com/photo-1625937329368-2dd0e2a3eb0a?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1625937329368-2dd0e2a3eb0a?w=600&q=85&fit=crop&auto=format',
        price: '$14.90 – $24.90 / unit',
        moq: 'MOQ: 500 units',
        moqPrice: '$12.90/unit at 1,000+',
        name: '6L Digital Air Fryer — CE/CB/FDA Certified',
        desc: '6L large capacity. 8 preset programs. 360° rapid air circulation. Digital touch panel, LED display. 1700W rapid heating. Supports OEM/ODM brand customization.',
        specs: ['6L Capacity', '8 Presets', 'CE/CB/FDA/RoHS', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Healthier Cooking. Global Compliance.',
          fullDesc: '6L large-capacity air fryer with 360° rapid hot air circulation, reducing oil usage by up to 85%. 8 preset cooking programs with digital LED touch panel. Temperature range 80°C–200°C, 60-minute timer with auto shut-off. Non-stick basket, dishwasher safe. CE, CB, FDA, RoHS certified for EU + US markets. Full OEM/ODM: custom panel design, color, logo, packaging, manual.',
          features: ['6L capacity, serves 4-6 people, 1700W rapid heating', '360° rapid air circulation, up to 85% less oil', '8 presets: Fries, Steak, Chicken, Fish, Bake, Pizza, Dehydrate, Reheat', 'Digital touch LED panel, 80°C–200°C, 60-min timer, auto shut-off', 'Non-stick basket, dishwasher safe, BPA-free materials', 'OEM/ODM: custom panel design, colors, logo, packaging, user manual'],
          params: [
            ['Capacity', '6L (4-6 servings)'], ['Power', '1700W'],
            ['Temp Range', '80°C – 200°C'], ['Presets', '8 Programs'],
            ['Certifications', 'CE / CB / FDA / RoHS'], ['MOQ', '500 units'],
            ['Lead Time', '30-40 days'], ['OEM/ODM', 'Panel / Color / Box / Manual'],
          ],
          images: [
            'https://images.unsplash.com/photo-1625937329368-2dd0e2a3eb0a?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1590794056226-79ef3a1717e1?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
      {
        id: 8, category: 'Kitchen Appliances', tag: 'Premium',
        image: 'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=600&q=85&fit=crop&auto=format',
        img: 'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=600&q=85&fit=crop&auto=format',
        price: '$58.00 – $89.00 / unit',
        moq: 'MOQ: 300 units',
        moqPrice: '$49.00/unit at 500+',
        name: '20-Bar Bean-to-Cup Automatic Espresso Machine',
        desc: 'Italian 20-bar pump. Built-in conical burr grinder. One-touch operation with steam wand. CE/UL/GS/CB certified for global markets. Supports OEM/ODM brand customization.',
        specs: ['20-Bar Pump', 'Bean-to-Cup', 'CE/UL/GS/CB', 'OEM/ODM Custom'],
        detail: {
          subtitle: 'Italian Pump Technology. Factory Direct.',
          fullDesc: 'Equipped with an Italian-imported 20-bar high-pressure pump and integrated stainless steel conical burr grinder. Bean-to-cup fully automatic — grind, extract, and froth milk with a single touch. 1.8L removable water tank and 250g bean hopper. 4 one-touch recipes: Espresso, Americano, Latte, Cappuccino. Professional steam wand for manual frothing. CE, UL, GS, CB certified for worldwide markets. Full OEM/ODM: panel design, color, packaging, startup logo animation.',
          features: ['Italian 20-bar high-pressure pump for golden crema', 'Built-in stainless steel conical burr grinder, 5 grind settings', 'One-touch bean-to-cup: grind → extract → froth', '4 recipes: Espresso, Americano, Latte, Cappuccino', '1.8L tank + 250g hopper + professional steam wand', 'OEM/ODM: panel design, colors, packaging, startup animation'],
          params: [
            ['Pump', 'Italian 20-Bar'], ['Grinder', 'Conical Burr Steel'],
            ['Certifications', 'CE / UL / GS / CB'], ['Tank', '1.8L Removable'],
            ['MOQ', '300 units'], ['Lead Time', '35-45 days'],
            ['OEM/ODM', 'Panel / Color / Box / Logo'], ['Presets', '4 One-Touch'],
          ],
          images: [
            'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=85&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=85&fit=crop&auto=format',
          ],
        },
      },
    ],

    featuredTag: 'Featured Products',
    featuredTitle: 'What Our Partners Are Ordering Now',
    featuredDesc: 'From boutique brands to global retailers — see what\'s moving. Every product can be customized to your specifications.',
    viewAll: 'View Full Catalog',
    inquireBtn: 'Inquire',
    detailBtn: 'View Details',
    backToProducts: '← Back to Products',
    categoryLabel: 'Category',
    detailedSpecs: 'Technical Specifications',
    productFeatures: 'Product Highlights',
    inquireProduct: 'Inquire About This Product',
    relatedProducts: 'You May Also Like',

    // Why Source From Us
    advantages: [
      { icon: Factory, title: 'ISO-Certified Manufacturing', desc: 'ISO 9001 certified facility spanning 50,000㎡. 6 production lines with computer-controlled kilns, automated QC stations, and dust-free packaging rooms.' },
      { icon: FileCheck, title: 'End-to-End Quality Control', desc: '12 inspection points per production batch. Raw material testing, in-process checks, finished product audit, and pre-shipment inspection. AQL 2.5 standard.' },
      { icon: Palette, title: 'Full Customization Capability', desc: 'In-house design team of 8. Custom formulation, mold making, pattern design, packaging engineering — all under one roof.' },
      { icon: Ship, title: 'Global Logistics Network', desc: 'FOB Shanghai/Ningbo. Sea freight, air freight, and rail options. DDP to US/EU available. Consolidated shipping for multi-product orders.' },
    ],
    advTag: 'Why Source From Us',
    advTitle: 'The Manufacturing Partner Global Brands Trust',

    // How We Work
    process: [
      { step: '01', title: 'Inquiry & Consultation', desc: 'Share your requirements via our form. Dedicated account manager responds within 24 hours with initial feasibility assessment and ballpark pricing.' },
      { step: '02', title: 'Design & Sampling', desc: 'Our design team creates 2-3 proposals. 3D renders first, then physical samples shipped to you. Free revisions until approval.' },
      { step: '03', title: 'Production & QC', desc: 'Manufacturing begins upon sample approval. Real-time production updates. 12-point QC with photo/video documentation.' },
      { step: '04', title: 'Logistics & Delivery', desc: 'Professional export packing. Consolidated shipping or direct delivery. Full documentation support for customs clearance.' },
    ],
    processTag: 'How We Work',
    processTitle: 'From Inquiry to Delivery in 4 Clear Steps',
    processDesc: 'Transparent process. No hidden costs. No surprises.',

    // Quality Section
    qualityPoints: [
      'ISO 9001:2015 Certified Manufacturing',
      'AQL 2.5 Standard Inspection Protocol',
      'Raw Material Batch Testing & Traceability',
      'In-Process QC at 6 Critical Control Points',
      'Finished Product Audit with Photo Documentation',
      'Pre-Shipment Inspection Before Every Container',
    ],
    qualityTitle: 'Quality You Can Verify',
    qualityDesc: 'We don\'t just claim quality — we prove it. Every order comes with batch test reports, inspection documentation, and full material traceability.',

    // Testimonials
    testimonials: [
      { quote: 'We\'ve been sourcing custom tableware from Jingtai Yixuan for 3 years. Their QC documentation is the most thorough I\'ve seen from any Asian supplier. Zero quality issues across 12 containers.', author: 'Michael R.', role: 'Procurement Director, US Hospitality Group' },
      { quote: 'The design team understood our brand identity immediately. From concept sketch to production sample in 18 days. Our seasonal gift collection was the best-selling category last quarter.', author: 'Sarah K.', role: 'Head of Product, European Retail Brand' },
      { quote: 'What sets them apart is logistics transparency. We get real-time production photos, container tracking, and customs documentation before the ship even leaves port.', author: 'David T.', role: 'Supply Chain Manager, Australian Distributor' },
    ],
    testTag: 'Client Testimonials',
    testTitle: 'Trusted by Procurement Professionals Worldwide',

    // CTA
    ctaTitle: 'Ready to Start Your Next Production Run?',
    ctaDesc: 'Tell us what you need. We\'ll respond with a detailed feasibility assessment, ballpark pricing, and sample timeline — typically within 24 hours.',
    ctaBtn1: 'Request a Quote',
    ctaBtn2: 'Schedule a Call',

    // Stats
    stats: [
      { value: '50K', label: 'Sq.M. Facility' },
      { value: '300+', label: 'Skilled Artisans' },
      { value: '45+', label: 'Export Countries' },
      { value: '12', label: 'QC Checkpoints' },
    ],

    // Shipping info band
    shippingTitle: 'Global Shipping & Logistics',
    shipping: [
      { method: 'Sea Freight (FCL/LCL)', detail: 'Shanghai & Ningbo ports. 25-35 days to US West Coast, 30-40 days to EU.', icon: Ship },
      { method: 'Air Freight', detail: '5-7 day delivery worldwide. Ideal for samples and time-sensitive orders.', icon: Truck },
      { method: 'Rail Freight', detail: '15-20 days to Europe. Cost-effective alternative to sea freight with faster transit.', icon: Box },
      { method: 'DDP Service', detail: 'Delivered duty paid to US & EU. We handle everything including customs clearance.', icon: Globe },
    ],

    pageHero: {
      products: { title: 'Product Catalog', sub: 'Browse our complete range of custom-manufactured products. Every item available for OEM/ODM.' },
      custom: { title: 'Manufacturing Capabilities', sub: 'ISO-certified facility, 6 production lines, in-house design team. Your partner from concept to container.' },
      about: { title: 'About JINGTAI YIXUAN', sub: 'Premium manufacturing partner for global brands. Quality, transparency, partnership.' },
      contact: { title: 'Start Your Inquiry', sub: 'Tell us about your project. We\'ll respond within 24 hours.' },
    },

    filterAll: 'All',
    customFeatures: ['Custom design from samples or drawings', 'Dedicated project manager', 'Tiered volume pricing', 'Free design consultation'],
    customProcessTag: 'Our Process',
    customProcessTitle: 'How We Bring Your Vision to Life',
    consultCustom: 'Start Your Project',

    showroomTitle: 'Showroom Tour',
    showroomSub: 'Explore Our Facilities',
    showroomDesc: 'Take a virtual walk through our showroom — from product displays to brand identity',
    aboutTag: 'Our Story',
    aboutTitle: 'Premium Manufacturing. Global Partnership.',
    aboutP1: 'Founded with a singular mission — to bridge the gap between Asian manufacturing excellence and global brand expectations — JINGTAI YIXUAN has grown into a trusted manufacturing partner for brands, retailers, and distributors across 45+ countries.',
    aboutP2: 'Our 50,000㎡ ISO 9001:2015 certified facility houses 6 specialized production lines spanning tableware, home textiles, gift assembly, and small appliance manufacturing. With 300+ skilled artisans and an in-house design team of 8, we bring both traditional craftsmanship and modern precision to every order.',
    aboutP3: 'What truly distinguishes us is our commitment to transparency and quality assurance. Every production batch undergoes 12 inspection checkpoints — from raw material testing to pre-shipment audit — with full documentation provided to our partners. We operate on AQL 2.5 standard as our baseline.',
    aboutP4: 'Our client partners range from boutique design brands placing 100-unit specialty orders to multinational retailers running 10,000+ unit seasonal programs. The common thread? Every partner receives the same level of attention, quality control, and professional communication.',
    aboutP5: 'We don\'t see ourselves as just another supplier. We\'re your manufacturing partner — invested in your brand\'s success from prototype to delivery.',
    aboutV1Title: 'Quality Without Compromise',
    aboutV1Desc: 'ISO 9001 certified, 12-point QC, AQL 2.5 standard',
    aboutV2Title: 'Full Custom Capability',
    aboutV2Desc: 'Design → Sample → Production → Logistics, in-house',
    aboutV3Title: 'Genuine Partnership',
    aboutV3Desc: 'Dedicated project manager, transparent pricing, real-time updates',

    contactInfo: [
      { icon: MapPin, label: 'Manufacturing HQ', value: 'Economic & Tech Development Zone, Xi\'an, Shaanxi, China' },
      { icon: Phone, label: 'International Inquiries', value: '+86 157-7196-3360' },
      { icon: Mail, label: 'Email', value: 'info@jingtaiyixuan.com' },
      { icon: Clock, label: 'Business Hours (CST)', value: 'Mon-Fri 9:00-18:00 | Sat 10:00-17:00 UTC+8' },
    ],
    bookingTag: 'Start Your Inquiry',
    bookingTitle: 'Tell Us About Your Project',
    bookingH3: 'What Happens Next',
    bookingNotes: [
      'You\'ll receive a response from your dedicated account manager within 24 hours',
      'We\'ll assess feasibility and provide ballpark pricing based on your specifications',
      'Once aligned, we\'ll create design proposals and ship physical samples for your approval',
      'All information is treated as strictly confidential under NDA if required',
    ],
    formName: 'Your Name',
    formPhone: 'Phone / WhatsApp',
    formEmail: 'Email Address',
    formCompany: 'Company Name',
    formType: 'Product Interest',
    formTypeOptions: ['Select Category', 'Tableware & Drinkware', 'Home & Living', 'Corporate Gifts', 'Kitchen Appliances', 'Multiple Categories', 'Other'],
    formDesc: 'Tell Us About Your Project',
    formDescPlaceholder: 'Please describe: product type, estimated quantity (MOQ), target market, any specific certifications needed, timeline...',
    formSubmit: 'Submit Inquiry',
    formSuccess: 'Thank you! Your inquiry has been received. An account manager will contact you within 24 hours.',

    footerDesc: 'ISO 9001 Certified Manufacturer · Design, Production, Quality Control, Global Logistics',
    footerSlogan: 'Crafting Excellence for Global Brands',
    footerNav: 'Quick Links',
    footerCats: 'Categories',
    footerContact: 'Contact',
    footerCopy: '© 2026 JINGTAI YIXUAN Manufacturing Co., Ltd. All Rights Reserved.',

    // Search
    searchNoResults: 'No products found. Try a different keyword.',
    searchQuick: 'Quick Search',

    // Sort
    sortLabel: 'Sort by',
    sortDefault: 'Default',
    sortPriceLow: 'Price: Low to High',
    sortPriceHigh: 'Price: High to Low',
    sortNameAsc: 'Name: A-Z',
    sortNameDesc: 'Name: Z-A',
    sortMoqLow: 'MOQ: Low to High',

    // Partners page
    partnersPage: 'Distributor Partnership',
    partnersTag: 'Partner With Us',
    partnersTitle: 'Grow Your Business with JINGTAI YIXUAN',
    partnersDesc: 'Join our global distributor network. Competitive wholesale pricing, marketing support, and dedicated account management.',
    partnersBenefits: [
      { icon: DollarSign, title: 'Tiered Wholesale Pricing', desc: 'Volume-based discounts up to 25% off list. Quarterly rebates for top-performing partners. Transparent pricing with no hidden costs.' },
      { icon: TrendingUp, title: 'Marketing & Sales Support', desc: 'Free product photography, catalog design, and digital assets. Co-branded marketing materials for your local market.' },
      { icon: Ship, title: 'Priority Logistics', desc: 'Dedicated shipping lane allocation. Consolidated shipments with mixed product lines. DDP options for key markets.' },
      { icon: FileCheck, title: 'Exclusive Territory Rights', desc: 'Protected distribution territories available. First-to-market advantage with new product launches.' },
      { icon: Headphones, title: 'Dedicated Account Team', desc: 'Personal account manager + technical support. 24-hour response time. Quarterly business reviews.' },
      { icon: Layers, title: 'Sample & Prototype Support', desc: 'Free sample kits for qualified partners. Rapid prototyping for custom requirements. Low-MOQ trial orders.' },
    ],
    partnersTiers: 'Partnership Tiers',
    partnersTierDesc: 'Choose the partnership level that fits your business scale.',
    partnersTiersData: [
      { name: 'Silver Partner', icon: Award, color: '#8c8c8c', moq: '$10K/quarter', discount: 'Up to 10% off', features: ['Wholesale pricing', 'Digital asset kit', 'Email support', 'Standard shipping', 'Monthly newsletter'] },
      { name: 'Gold Partner', icon: Award, color: '#c99a6b', moq: '$50K/quarter', discount: 'Up to 18% off', features: ['Tiered pricing', 'Co-branded materials', 'Dedicated account mgr', 'Priority shipping', 'Quarterly reviews', 'Sample program', 'Early product access'], featured: true },
      { name: 'Platinum Partner', icon: Award, color: '#1a1a1a', moq: '$150K/quarter', discount: 'Up to 25% off', features: ['Best pricing tiers', 'Full marketing suite', 'VIP account team', 'DDP shipping options', 'Monthly reviews', 'Unlimited samples', 'Early product access', 'Exclusive territory', 'Joint trade show support'] },
    ],
    partnersCTA: 'Ready to Become a Partner?',
    partnersCTADesc: 'Tell us about your business and target market. Our partnership team will reach out within 24 hours with a customized proposal.',
    partnersCTABtn: 'Apply for Partnership',
    partnersStats: [
      { value: '200+', label: 'Active Distributors' },
      { value: '45+', label: 'Countries Served' },
      { value: '15%', label: 'Avg. Partner Margin' },
      { value: '24h', label: 'Response Time' },
    ],

    // Social media
    socialLinks: [
      { icon: socialIcons.Facebook, href: '#', label: 'Facebook' },
      { icon: socialIcons.Instagram, href: '#', label: 'Instagram' },
      { icon: socialIcons.Linkedin, href: '#', label: 'LinkedIn' },
      { icon: socialIcons.Youtube, href: '#', label: 'YouTube' },
      { icon: socialIcons.Twitter, href: '#', label: 'Twitter' },
    ],

    // Google Maps
    mapTitle: 'Visit Our Showroom',
    mapAddress: 'Economic & Tech Development Zone, Xi\'an, Shaanxi, China',
  },
};

/* ==================================================================================
   Chinese locale (secondary)
   ================================================================================== */
i18n.zh = {
  lang: 'zh', langLabel: 'EN', langSwitch: 'English',
  brand: '景泰易轩', brandSub: 'JINGTAI YIXUAN',
  slogan: '一站定制 · 让礼更有心意',
  heroTitle1: '企业定制礼品', heroTitle2: '就找景泰易轩',
  heroDesc: '集设计、定制、销售于一体的综合性家居礼品与厨卫用品企业。专注餐具定制、家居用品定制、节日礼品定制、厨房家电销售四大核心业务，严选原材料，甄选品牌厨电，为个人、企业、政企单位提供全链路一站式定制采购方案。',
  heroBtn1: '浏览产品', heroBtn2: '定制咨询',
  trust1: '品质为本', trust2: '定制随心', trust3: '诚信共赢',
  nav: ['首页', '产品中心', '定制服务', '常见问题', '客户案例', '行业新闻', '资质认证', '分销合作', '关于我们', '联系我们'],
  navPaths: ['#/', '#/products', '#/custom', '#/faq', '#/stories', '#/blog', '#/certs', '#/partners', '#/about', '#/contact'],
  consultBtn: '立即咨询',
  searchPlaceholder: '搜索产品...',

  // Trust bar
  trustItems: [
    { icon: BadgeCheck, label: 'ISO 9001 认证', sub: '国际质量管理体系' },
    { icon: Factory, label: '50,000㎡ 生产基地', sub: '多条先进生产线' },
    { icon: Globe, label: '覆盖45+国家', sub: '全球出口网络' },
    { icon: Users, label: '300+ 匠人团队', sub: '精湛工艺传承' },
  ],

  // Categories
  cats: [
    { icon: Utensils, name: '餐具定制', desc: '骨瓷、陶瓷、玻璃、不锈钢材质，支持定制logo、造型与包装，300件起订。', color: '#c99a6b', moq: '起订量300', lead: '交期: 25-35天' },
    { icon: Sofa, name: '家居配饰', desc: '床上用品、纺织品、香氛、装饰品。OEKO-TEX认证面料，支持贴牌定制。', color: '#8b6f5e', moq: '起订量200', lead: '交期: 20-30天' },
    { icon: Gift, name: '节日礼品', desc: '高端礼盒、节庆套装及企业促销品，提供品牌包装全案定制服务。', color: '#b8473e', moq: '起订量100', lead: '交期: 15-25天' },
    { icon: Sparkles, name: '厨房电器', desc: '品牌小家电——咖啡机、电饭煲、搅拌机等，CE/FCC/UL认证，支持OEM/ODM。', color: '#5a7a8a', moq: '起订量500', lead: '交期: 35-45天' },
  ],
  catTitle: '四大品类，全场景覆盖',
  catDesc: '从商务宴请餐具到节日暖心礼品，从品质家居到品牌厨电，一站式满足企业全部定制需求',
  catTag: '产品分类', catLink: '查看产品',

  // Products — 1688真实供应商数据，价格均为FOB西安出口报价，全线支持OEM/ODM品牌定制
  products: [
    {
      id: 1, category: '餐具定制', tag: '热销爆款',
      image: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600&q=85&fit=crop&auto=format',
      price: '¥98 – ¥138 / 套',
      moq: '起订量: 200套',
      moqPrice: '¥89/套（500套以上）',
      name: '景德镇56头骨瓷餐具套装',
      desc: '56件全套配置。1280°C高温烧制，无铅无镉，微波炉洗碗机适用。支持贴花/激光品牌logo定制，出口级5层纸箱包装。支持OEM/ODM品牌定制。',
      specs: ['56件全套', '骨瓷含量≥42%', 'FDA/LFGB认证', 'OEM/ODM定制'],
      detail: {
        subtitle: '景德镇匠心 · 现代智造',
        fullDesc: '源自瓷都景德镇，采用高岭土与天然骨粉（≥42%）精制，电脑控温1280°C还原窑烧制。56件全套包含餐盘、沙拉盘、汤碗、饭碗、勺筷、公用餐具等。可选哑光白或亮光白，支持彩色釉边定制。logo印制支持贴花转印、激光雕刻或釉中彩工艺。全面OEM/ODM支持：定制器型、品牌配色、私标包装。',
        features: ['56件全套：餐盘/沙拉盘/汤碗/饭碗/勺筷/公用餐具', '景德镇高岭土，骨粉≥42%，白度≥80%', '1280°C高温烧制，无铅无镉，FDA/LFGB合规', '微波炉、洗碗机、200°C烤箱安全适用', '品牌定制：贴花转印/激光雕刻/釉中彩', 'OEM/ODM：定制器型、花色、品牌包装全案'],
        params: [
          ['材质', '骨瓷（骨粉≥42%）'], ['白度', '≥80%'],
          ['烧制温度', '1280°C还原焰'], ['件数', '56件全套'],
          ['起订量', '200套'], ['交期', '25-35天'],
          ['认证', 'FDA / LFGB / SGS'], ['包装', '出口5层纸箱'],
        ],
        images: [
          'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 2, category: '餐具定制', tag: '新品',
      image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=85&fit=crop&auto=format',
      price: '¥35 – ¥55 / 套',
      moq: '起订量: 300套',
      moqPrice: '¥30/套（1000套以上）',
      name: '高硼硅玻璃冷水壶套装（1.8L）',
      desc: '高硼硅玻璃材质，-20°C至150°C耐热抗冲击。1壶4杯配置，可定制logo丝印、UV印刷或激光刻字。支持OEM/ODM品牌定制。',
      specs: ['高硼硅玻璃', '-20°C~150°C', '1.8L壶+4杯', 'OEM/ODM定制'],
      detail: {
        subtitle: '晶莹透亮 · 日用耐热',
        fullDesc: '采用高硼硅玻璃（SiO₂≥80%），耐热抗冲击-20°C至150°C，冷热两用。套装含1.8L壶+4只250ml杯，壶配不锈钢盖和硅胶密封圈。支持丝网印刷、UV印刷或激光雕刻品牌logo。全面OEM/ODM：定制瓶型、配色、礼盒包装设计。',
        features: ['高硼硅玻璃（SiO₂≥80%），BPA-free', '-20°C至150°C耐热抗冲击', '1.8L水壶+4只250ml杯，可配礼盒', '不锈钢壶盖+硅胶密封圈', '品牌定制：丝印/UV印刷/激光雕刻', 'OEM/ODM：定制器型、配色、礼盒、私标'],
        params: [
          ['材质', '高硼硅玻璃'], ['容量', '壶1.8L/杯250ml'],
          ['耐温范围', '-20°C至150°C'], ['套组', '1壶+4杯'],
          ['起订量', '300套'], ['交期', '15-25天'],
          ['认证', 'LFGB / SGS / FDA'], ['包装', '彩盒/散装'],
        ],
        images: [
          'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 3, category: '家居配饰', tag: '甄选',
      image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=600&q=85&fit=crop&auto=format',
      price: '¥232 – ¥378 / 套',
      moq: '起订量: 100套',
      moqPrice: '¥208/套（300套以上）',
      name: '19姆米桑蚕丝床品四件套',
      desc: '100% 6A级桑蚕丝，19姆米。OEKO-TEX认证，隐藏式拉链。支持18种颜色及Pantone定制，贴牌包装。支持OEM/ODM品牌定制。',
      specs: ['19姆米真丝', 'OEKO-TEX认证', '4件套', 'OEM/ODM定制'],
      detail: {
        subtitle: '6A级桑蚕丝 · 工厂直供',
        fullDesc: '甄选江苏桑蚕丝基地6A级长丝，19姆米厚度兼顾耐久与柔软。四件套含被套×1、床单×1、枕套×2，隐藏式拉链设计。OEKO-TEX Standard 100认证。18种标准色+Pantone定制配色，支持品牌贴牌礼盒包装。全面OEM/ODM：定制刺绣、品牌标签、礼盒包装。',
        features: ['100% 6A级桑蚕丝，SGS+OEKO-TEX双认证', '19姆米，最佳耐久与柔软平衡', '四件套：被套+床单+2枕套', '隐藏式拉链，信封式枕套设计', '18种标准色+Pantone定制配色', 'OEM/ODM：定制刺绣、品牌标签、私标礼盒'],
        params: [
          ['材质', '100%桑蚕丝(6A级)'], ['厚度', '19姆米'],
          ['认证', 'OEKO-TEX 100/SGS'], ['套件', '4件(被套+床单+2枕套)'],
          ['起订量', '100套'], ['交期', '18-25天'],
          ['颜色', '18种+Pantone定制'], ['包装', '品牌礼盒'],
        ],
        images: [
          'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1600369672770-985fd35ea613?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 4, category: '家居配饰', tag: '热销',
      image: 'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=600&q=85&fit=crop&auto=format',
      price: '¥20 – ¥35 / 个',
      moq: '起订量: 500个',
      moqPrice: '¥16/个（2000个以上）',
      name: '藤条无火香薰挥发液套装（120ml）',
      desc: '120ml香薰精油+6根天然藤条。持香7-15天。12种香型可选，支持定制香型配方。瓶型/标签/礼盒全定制。支持OEM/ODM品牌定制。',
      specs: ['120ml精油', '定制香型', 'IFRA/REACH', 'OEM/ODM定制'],
      detail: {
        subtitle: '专属香氛 · 品牌定制',
        fullDesc: '120ml优质香薰精油配6根天然藤条，磨砂玻璃瓶身。12种基础香型覆盖花香、木质、清新、东方四大香调。支持定制香型配方开发（有起订要求）。瓶型、颜色、标签、礼盒包装均可按品牌需求全定制。广泛应用于酒店、SPA、零售品牌。全面OEM/ODM：定制香型、瓶型设计、品牌包装。',
        features: ['120ml香薰精油+6根天然藤条', '12种基础香型，四大香调家族', '支持定制香型配方（2000+起订）', '磨砂玻璃瓶，瓶型/标签/颜色全定制', 'CE/REACH/IFRA合规精油', 'OEM/ODM：定制香型、瓶型、标签、礼盒'],
        params: [
          ['规格', '120ml精油+6根藤条'], ['持香', '7-15天/次'],
          ['香型', '12种基础+专属定制'], ['瓶身', '磨砂玻璃'],
          ['起订量', '500个'], ['交期', '12-18天'],
          ['认证', 'REACH / IFRA / CE'], ['包装', '礼盒/散装'],
        ],
        images: [
          'https://images.unsplash.com/photo-1604580864964-0462f5d5b1a8?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1602928298849-325cec8771c0?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 5, category: '节日礼品', tag: '推荐',
      image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e4?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1607344645866-009c320b63e4?w=600&q=85&fit=crop&auto=format',
      price: '¥65 – ¥160 / 套',
      moq: '起订量: 100套',
      moqPrice: '¥52/套（500套以上）',
      name: '企业商务伴手礼礼盒 — 全定制',
      desc: '三档配置：经济型/精品型/尊享型。茶具+香薰蜡烛+手作点心，全套品牌包装设计免费。支持OEM/ODM品牌定制。',
      specs: ['三档可选', '全案定制设计', '品牌包装', 'OEM/ODM定制'],
      detail: {
        subtitle: '品牌定制 · 一站搞定',
        fullDesc: '专为企业商务礼赠、客户答谢、展会伴手礼及员工福利设计。三档配置：经济型（单品）、精品型（3件组合）、尊享型（5件+高档工艺）。可选定制茶具、香薰蜡烛、笔记本、钢笔、手作零食等品类，全套品牌包装设计免费。支持FSC认证环保纸、大豆油墨、无塑包装。全面OEM/ODM：商品组合、包装设计、品牌全案。',
        features: ['三档配置：经济/精品/尊享，适配各类预算', '个性化选品：茶具/蜡烛/文具/零食自由搭配', '全套品牌包装设计服务免费', 'FSC认证纸张+大豆油墨+无塑包装可选', '国际快递防震测试包装', 'OEM/ODM：全套产品+包装定制设计，专属项目经理'],
        params: [
          ['档次', '经济/精品/尊享'], ['内容物', '1-5件自选'],
          ['纸张', 'FSC认证(可选)'], ['起订量', '100套'],
          ['交期', '15-25天'], ['设计服务', '免费'],
          ['特殊工艺', '烫金/压凹/UV'], ['包装', '零售级纸箱'],
        ],
        images: [
          'https://images.unsplash.com/photo-1607344645866-009c320b63e4?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1513885535751-8b9238bd735a?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 6, category: '节日礼品', tag: '节庆',
      image: 'https://images.unsplash.com/photo-1607920592519-c3b19a2f87c6?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1607920592519-c3b19a2f87c6?w=600&q=85&fit=crop&auto=format',
      price: '¥55 – ¥130 / 套',
      moq: '起订量: 200套',
      moqPrice: '¥45/套（500套以上）',
      name: '春节/中秋/圣诞节日礼盒定制',
      desc: '节庆主题全定制。精选茶礼+传统点心+吉祥配饰。生肖/年份定制图案，多语言包装，提前8-10周预订。支持OEM/ODM品牌定制。',
      specs: ['节庆主题', '定制图案', '茶礼+点心', 'OEM/ODM定制'],
      detail: {
        subtitle: '节日心意 · 品牌定制',
        fullDesc: '专为春节、中秋、端午、圣诞等节日定制的礼盒方案。精选优质茶叶、传统节日点心、吉祥配饰组合。支持生肖/年份定制图案、品牌配色、多语言包装（中/英/日/韩/法/德）。全面OEM/ODM：定制内容物、包装设计、品牌全案。',
        features: ['春节/中秋/端午/圣诞等节日主题', '精选茶礼+传统点心+吉祥配饰', '生肖/年份定制图案+品牌全融合', '传统红金配色或现代极简风格可选', '多语言包装：中/英/日/韩/法/德', 'OEM/ODM：全套内容定制、包装设计、品牌视觉'],
        params: [
          ['节庆', '春节/中秋/端午/圣诞'], ['内容', '茶+点心+配饰'],
          ['设计', '定制图案+品牌色'], ['语言', '多语言可选'],
          ['起订量', '200套'], ['交期', '20-30天'],
          ['预订', '提前8-10周'], ['包装', '礼盒/手提袋'],
        ],
        images: [
          'https://images.unsplash.com/photo-1607920592519-c3b19a2f87c6?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1635639740502-a32cb405e7a5?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 7, category: '厨房电器', tag: '热销',
      image: 'https://images.unsplash.com/photo-1625937329368-2dd0e2a3eb0a?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1625937329368-2dd0e2a3eb0a?w=600&q=85&fit=crop&auto=format',
      price: '¥108 – ¥180 / 台',
      moq: '起订量: 500台',
      moqPrice: '¥94/台（1000台以上）',
      name: '6L大容量数字空气炸锅 — CE/CB/FDA认证',
      desc: '6L大容量，360°热风循环，8大预设菜单。数字触控LED面板，1700W速热。CE/CB/FDA/RoHS认证。支持OEM/ODM品牌定制。',
      specs: ['6L大容量', '8大预设', 'CE/CB/FDA/RoHS', 'OEM/ODM定制'],
      detail: {
        subtitle: '少油健康 · 全球合规',
        fullDesc: '6L大容量空气炸锅，360°高速热风循环减少用油85%以上。8大预设菜单，数字LED触控面板。温度80°C–200°C，60分钟定时，自动断电保护。不粘涂层炸篮，洗碗机适用。CE、CB、FDA、RoHS全球合规认证。全面OEM/ODM：定制面板、配色、logo、包装、说明书。',
        features: ['6L大容量，适合4-6人家庭，1700W速热', '360°热风循环，减油85%以上', '8大预设：薯条/牛排/鸡肉/鱼/烘焙/披萨/脱水/翻热', '数字LED触控面板，80°C–200°C，60分钟定时', '不粘涂层炸篮，BPA-free，洗碗机安全', 'OEM/ODM：定制面板、配色、logo、包装、说明书'],
        params: [
          ['容量', '6L(4-6人)'], ['功率', '1700W'],
          ['温控', '80°C–200°C'], ['预设', '8大菜单'],
          ['认证', 'CE / CB / FDA / RoHS'], ['起订量', '500台'],
          ['交期', '30-40天'], ['OEM/ODM', '面板/配色/包装/说明书'],
        ],
        images: [
          'https://images.unsplash.com/photo-1625937329368-2dd0e2a3eb0a?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1590794056226-79ef3a1717e1?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
    {
      id: 8, category: '厨房电器', tag: '甄选',
      image: 'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=600&q=85&fit=crop&auto=format',
      img: 'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=600&q=85&fit=crop&auto=format',
      price: '¥422 – ¥648 / 台',
      moq: '起订量: 300台',
      moqPrice: '¥358/台（500台以上）',
      name: '20Bar全自动豆到杯意式咖啡机',
      desc: '意大利20bar高压泵，内置锥形刀盘研磨。一键豆到杯，蒸汽棒打奶。CE/UL/GS/CB全球认证。支持OEM/ODM品牌定制。',
      specs: ['20Bar意式泵', '豆到杯全自动', 'CE/UL/GS/CB', 'OEM/ODM定制'],
      detail: {
        subtitle: '意式泵技术 · 工厂价直供',
        fullDesc: '搭载意大利进口20bar高压泵，内置不锈钢锥形刀盘研磨器。全自动豆到杯——研磨、萃取、打奶一键完成。1.8L可拆卸水箱+250g豆仓。4种一键菜单：浓缩/美式/拿铁/卡布奇诺，另配专业蒸汽棒手动打奶。CE、UL、GS、CB全球认证。全面OEM/ODM：面板、配色、包装、开机logo动画均可定制。',
        features: ['意大利20bar高压泵，黄金油脂萃取', '内置不锈钢锥形刀盘，5档研磨调节', '一键豆到杯：研磨→萃取→打奶全自动', '4种一键菜单：浓缩/美式/拿铁/卡布奇诺', '1.8L水箱+250g豆仓+专业蒸汽棒', 'OEM/ODM：面板设计、配色、包装、开机动画'],
        params: [
          ['水泵', '意大利20Bar'], ['研磨器', '锥形刀盘不锈钢'],
          ['认证', 'CE / UL / GS / CB'], ['水箱', '1.8L可拆卸'],
          ['起订量', '300台'], ['交期', '35-45天'],
          ['OEM/ODM', '面板/配色/包装/logo'], ['预设', '4种一键菜单'],
        ],
        images: [
          'https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=85&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=85&fit=crop&auto=format',
        ],
      },
    },
  ],

  featuredTag: '精选推荐', featuredTitle: '品质为本 · 定制随心 · 诚信共赢',
  featuredDesc: '严选原材料，品牌厨电直供，四大品类全覆盖 —— 让每一份定制都承载专属心意',
  viewAll: '查看全部产品', inquireBtn: '询价定制', detailBtn: '查看详情',
  backToProducts: '返回产品中心', categoryLabel: '品类',
  detailedSpecs: '详细参数', productFeatures: '产品亮点',
  inquireProduct: '询价定制此产品', relatedProducts: '相关推荐',

  // 我们的优势
  advantages: [
    { icon: Factory, title: 'ISO认证制造基地', desc: 'ISO 9001认证，50,000㎡生产基地。6条生产线配备电脑控温窑炉、自动化质检站及无尘包装车间。' },
    { icon: FileCheck, title: '全流程品质管控', desc: '每批次12道质检：原料检测、制程检验、成品审核、出货检验。执行AQL 2.5国际标准。' },
    { icon: Palette, title: '全品类定制能力', desc: '8人驻厂设计团队。定制配方、模具开发、图案设计、包装工程——全链路一站完成。' },
    { icon: Ship, title: '全球物流网络', desc: 'FOB上海/宁波，海运、空运、铁路多种方案。支持欧美DDP到门，多品类合并发货。' },
  ],
  advTag: '我们的优势', advTitle: '定制全链路，一站式搞定',

  // 定制流程
  process: [
    { step: '01', title: '需求咨询', desc: '提交定制需求，专属顾问24小时内响应，提供可行性评估与初步报价。' },
    { step: '02', title: '设计打样', desc: '设计团队提供2-3套方案，3D渲染确认后寄送实物样品，免费修改至满意为止。' },
    { step: '03', title: '生产品控', desc: '样品确认后启动生产，实时进度同步，12道质检附带影像记录。' },
    { step: '04', title: '物流交付', desc: '专业出口包装，合并发货或直达配送，全套清关文件支持。' },
  ],
  processTag: '定制流程', processTitle: '四步轻松定制，专属好物到手',
  processDesc: '专业团队全程跟进，让定制变得简单高效',

  // 品质保证
  qualityPoints: [
    'ISO 9001:2015 认证生产',
    'AQL 2.5 国际标准检验',
    '原料批次检测与全程追溯',
    '6大关键控制点过程检验',
    '成品审核附带影像记录',
    '每柜出货前必检',
  ],
  qualityTitle: '看得见的品质，经得起检验',
  qualityDesc: '品质不是口号，我们用数据说话。每笔订单附带批次检测报告、检验记录与完整原料追溯。',

  // 客户评价
  testimonials: [
    { quote: '与景泰易轩合作定制餐具3年，他们的质检文件是我见过亚洲供应商中最详尽的。12个货柜零品质问题。', author: '王先生', role: '采购总监 · 某国际酒店集团' },
    { quote: '设计团队立刻抓住了我们的品牌调性，从概念稿到生产样品仅18天。我们当季礼盒系列成了去年销量冠军。', author: '李女士', role: '产品负责人 · 某欧洲零售品牌' },
    { quote: '最打动我的是物流透明度。实时生产照片、货柜追踪、清关文件——船还没离港，资料就到了。', author: '张先生', role: '供应链经理 · 某澳洲经销商' },
  ],
  testTag: '客户评价', testTitle: '5000+ 企业的共同选择',

  // CTA
  ctaTitle: '准备好定制您的专属好物了吗？',
  ctaDesc: '无论是企业礼品采购还是个人定制需求，专业团队将为您提供一对一专属服务。从设计到交付，景泰易轩全程陪伴。',
  ctaBtn1: '立即咨询', ctaBtn2: '15771963360',

  // 数据
  stats: [
    { value: '50K', label: '㎡ 生产基地' },
    { value: '300+', label: '匠人团队' },
    { value: '45+', label: '出口国家' },
    { value: '12', label: '道质检关卡' },
  ],

  // 物流配送
  shippingTitle: '全球物流配送',
  shipping: [
    { method: '海运（整柜/拼柜）', detail: '上海港/宁波港发货，至美西25-35天，至欧洲30-40天。', icon: Ship },
    { method: '空运', detail: '全球5-7日达，适合样品及紧急订单。', icon: Truck },
    { method: '铁路运输', detail: '至欧洲15-20天，比海运更快、比空运更省。', icon: Box },
    { method: 'DDP到门服务', detail: '欧美DDP完税到门，清关报关全程代办。', icon: Globe },
  ],

  pageHero: {
    products: { title: '产品中心', sub: '品质为本，定制随心。探索景泰易轩全系列定制产品' },
    custom: { title: '定制服务', sub: '设计→打样→生产→交付，全链路一站式定制体验' },
    about: { title: '关于我们', sub: '一站定制，让礼更有心意。企业定制礼品，就找景泰易轩' },
    contact: { title: '联系我们', sub: '期待与您相遇，开启专属定制之旅' },
  },

  filterAll: '全部',
  customFeatures: ['支持来图来样定制', '专业设计师一对一服务', '批量采购享阶梯折扣', '免费设计咨询'],
  customProcessTag: '定制流程', customProcessTitle: '简单四步，开启专属定制之旅',
  consultCustom: '咨询定制',

  // 关于我们
  showroomTitle: '展厅参观',
  showroomSub: '探索我们的设施',
  showroomDesc: '虚拟游览我们的展厅——从产品展示到品牌形象',
  aboutTag: '品牌故事', aboutTitle: '一站定制，让礼更有心意',
  aboutP1: '景泰易轩是一家集设计、定制、销售于一体的综合性家居礼品与厨卫用品企业。专注餐具定制、家居用品定制、节日礼品定制、厨房家电销售四大核心业务。',
  aboutP2: '公司拥有50,000㎡生产基地，涵盖餐具、家纺、礼品组装及小家电四大生产线。300余位匠人与8人驻厂设计团队，将传统工艺与现代精密制造完美融合。',
  aboutP3: '我们的核心竞争力在于透明化品质管理——每批次产品历经12道质检，从原材料检测到出货前审核，全程记录并交付客户。我们以AQL 2.5作为基准检验标准。',
  aboutP4: '客户涵盖从100件特色订单的精品设计品牌，到10,000+套季节性项目的大型零售商。无论订单大小，每位合作伙伴都获得同等专业品质与服务。',
  aboutP5: '我们不只是一个供应商，更是您的制造合作伙伴——从打样到交付，全程为您的品牌成功保驾护航。',
  aboutV1Title: '品质为本', aboutV1Desc: '严选原材料，全流程品控把关',
  aboutV2Title: '定制随心', aboutV2Desc: '设计→打样→生产→交付一站式',
  aboutV3Title: '诚信共赢', aboutV3Desc: '5000+企业客户长期信赖',

  // 联系我们
  contactInfo: [
    { icon: MapPin, label: '生产基地', value: '陕西省西安市经济技术开发区' },
    { icon: Phone, label: '业务咨询', value: '+86 157-7196-3360' },
    { icon: Mail, label: '电子邮箱', value: 'info@jingtaiyixuan.com' },
    { icon: Clock, label: '工作时间 (北京时间)', value: '周一至周五 9:00-18:00 | 周六 10:00-17:00' },
  ],
  bookingTag: '在线咨询', bookingTitle: '留下您的需求，我们主动联系您',
  bookingH3: '提交后会发生什么',
  bookingNotes: [
    '专属顾问将在24小时内与您取得联系',
    '根据您的需求进行可行性评估并提供初步报价',
    '确认意向后出具设计方案并寄送实物样品供您审核',
    '所有信息严格保密，可按需签署保密协议',
  ],
  formName: '您的姓名',
  formPhone: '电话 / 微信',
  formEmail: '电子邮箱',
  formCompany: '公司名称',
  formType: '意向品类',
  formTypeOptions: ['请选择品类', '餐具定制', '家居配饰', '节日礼品', '厨房电器', '多品类采购', '其他'],
  formDesc: '请描述您的项目需求',
  formDescPlaceholder: '请描述：产品类型、预估数量、目标市场、特殊认证需求、期望交期等...',
  formSubmit: '提交咨询',
  formSuccess: '提交成功！专属顾问将在1个工作日内与您联系。',

  footerDesc: '综合性家居礼品与厨卫用品企业 · 设计、定制、销售一体化',
  footerSlogan: '品质为本 · 定制随心 · 诚信共赢',
  footerNav: '快速导航',
  footerCats: '产品品类',
  footerContact: '联系我们',
  footerCopy: '© 2026 景泰易轩 JINGTAI YIXUAN. All Rights Reserved.',

  // 搜索
  searchNoResults: '未找到匹配产品，请尝试其他关键词。',
  searchQuick: '快速搜索',

  // 排序
  sortLabel: '排序方式',
  sortDefault: '默认',
  sortPriceLow: '价格：从低到高',
  sortPriceHigh: '价格：从高到低',
  sortNameAsc: '名称：A-Z',
  sortNameDesc: '名称：Z-A',
  sortMoqLow: '起订量：从低到高',

  // 分销合作
  partnersPage: '分销合作',
  partnersTag: '合作共赢',
  partnersTitle: '加入景泰易轩全球分销网络',
  partnersDesc: '成为我们的授权分销商，享受阶梯批发价、营销支持和专属客户经理服务。',
  partnersBenefits: [
    { icon: DollarSign, title: '阶梯批发定价', desc: '按量定价最高享7.5折。优秀合作伙伴季度返利。价格透明，无隐性费用。' },
    { icon: TrendingUp, title: '营销与销售支持', desc: '免费产品拍摄、目录设计及数字素材。为您的本地市场提供联名营销物料。' },
    { icon: Ship, title: '优先物流通道', desc: '专属运力保障。多品类合并发货。重点市场支持DDP到门服务。' },
    { icon: FileCheck, title: '区域独家授权', desc: '可申请区域保护。新产品首发优先权，抢占市场先机。' },
    { icon: Headphones, title: '专属客户团队', desc: '专属客户经理+技术支持。24小时内响应。季度业务复盘会议。' },
    { icon: Layers, title: '样品与打样支持', desc: '合格合作伙伴免费样盒。快速打样满足定制需求。低起订量试单。' },
  ],
  partnersTiers: '合作等级',
  partnersTierDesc: '选择适合您业务规模的合作方案。',
  partnersTiersData: [
    { name: '银牌合作伙伴', icon: Award, color: '#8c8c8c', moq: '¥7万/季度', discount: '最高9折', features: ['批发价格', '数字素材包', '邮件支持', '标准物流', '月度资讯'] },
    { name: '金牌合作伙伴', icon: Award, color: '#c99a6b', moq: '¥35万/季度', discount: '最高8.2折', features: ['阶梯定价', '联名物料', '专属客户经理', '优先物流', '季度复盘', '样品计划', '新品提前看'], featured: true },
    { name: '钻石合作伙伴', icon: Award, color: '#1a1a1a', moq: '¥100万/季度', discount: '最高7.5折', features: ['最优定价', '全套营销支持', 'VIP服务团队', 'DDP到门配送', '月度复盘', '无限样品', '新品提前看', '区域保护', '联合参展支持'] },
  ],
  partnersCTA: '准备好成为合作伙伴了吗？',
  partnersCTADesc: '告诉我们您的业务模式和目标市场，合作团队将在24小时内为您定制合作方案。',
  partnersCTABtn: '申请合作',
  partnersStats: [
    { value: '200+', label: '活跃分销商' },
    { value: '45+', label: '覆盖国家' },
    { value: '15%', label: '平均利润率' },
    { value: '24h', label: '响应时效' },
  ],

  // 社交媒体
  socialLinks: [
    { icon: socialIcons.Facebook, href: '#', label: 'Facebook' },
    { icon: socialIcons.Instagram, href: '#', label: 'Instagram' },
    { icon: socialIcons.Linkedin, href: '#', label: 'LinkedIn' },
    { icon: socialIcons.Youtube, href: '#', label: 'YouTube' },
    { icon: socialIcons.Twitter, href: '#', label: 'Twitter' },
  ],

  // 地图
  mapTitle: '展厅参观',
  mapAddress: '陕西省西安市经济技术开发区',
};

/* ==================================================================================
   Context & Router
   ================================================================================== */

const LangContext = createContext();
export const useLang = () => useContext(LangContext);

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash || '#/');
  useEffect(() => {
    const handler = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  return route;
}

/* ==================================================================================
   Showroom Images — Real Brand Photography (place in public/images/showroom/)
   ================================================================================== */

const SR = {
  // Hero & Brand
  heroLight: '/images/showroom/hero-light.jpg',          // 1.jpg — 现代白色展厅全景
  heroDark: '/images/showroom/brand-wall-dark.jpg',       // c24761ca — 黑色大理石金字logo墙
  brandWallLight: '/images/showroom/brand-wall-light.jpg', // bg.jpg — 浅色品牌logo墙

  // About & Heritage — Showroom Gallery (21-24 series)
  aboutGallery: [
    {
      src: '/images/showroom/about-brand-full.jpg',       // 21.jpg — 品牌墙全景（品牌名+价值观+四品类）
      caption: 'Brand Showcase',
      desc: 'Our complete brand identity wall — Quality, Customization, Integrity',
    },
    {
      src: '/images/showroom/about-logo-closeup.jpg',     // 22.jpg — Logo特写+地面倒影
      caption: 'Logo Detail',
      desc: 'JINGTAI YIXUAN — The Art of Refined Living, illuminated craftsmanship',
    },
    {
      src: '/images/showroom/about-values-shelf.jpg',     // 23.jpg — 价值观墙+产品展示柜
      caption: 'Values & Craft',
      desc: 'Quality as Foundation · Customization as Art · Integrity as Promise',
    },
    {
      src: '/images/showroom/about-categories-cn.jpg',    // 24.jpg — 中文品类墙+展示柜
      caption: 'Product Lines',
      desc: '定制餐具 · 家居配饰 · 节日礼品 · 厨房电器',
    },
  ],

  // Heritage
  heritage: '/images/showroom/heritage.jpg',               // 1c38d237 — "OUR HERITAGE"品牌传承墙
  storeFront: '/images/showroom/store-front.jpg',           // zt11 — 全店前台视角

  // Categories (4 product lines)
};

/* ==================================================================================
   Image Helpers
   ================================================================================== */

function genPlaceholder(w = 600, h = 450, text = '') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a1a1a"/><stop offset="100%" stop-color="#0d0d0d"/>
    </linearGradient></defs>
    <rect fill="url(#b)" width="${w}" height="${h}"/>
    <text text-anchor="middle" dy="0.35em" x="${w/2}" y="${h/2}"
      fill="rgba(180,150,110,0.35)" font-family="serif" font-size="${Math.min(w,h)*0.06}">${text}</text>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// Brand-themed showroom placeholder fallback
function showroomFallback(text, w = 800, h = 600) {
  const fs = Math.min(w, h) * 0.065;
  const subFs = Math.min(w, h) * 0.03;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="sbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1a1a1e"/>
        <stop offset="50%" stop-color="#252528"/>
        <stop offset="100%" stop-color="#1a1a1e"/>
      </linearGradient>
    </defs>
    <rect fill="url(#sbg)" width="${w}" height="${h}"/>
    <line x1="${w*0.15}" y1="${h*0.45}" x2="${w*0.85}" y2="${h*0.45}" stroke="rgba(201,154,107,0.15)" stroke-width="1"/>
    <line x1="${w*0.15}" y1="${h*0.62}" x2="${w*0.85}" y2="${h*0.62}" stroke="rgba(201,154,107,0.08)" stroke-width="1"/>
    <text text-anchor="middle" y="${h*0.38}" fill="#c99a6b" font-family="Georgia,serif" font-size="${fs}" font-weight="bold" letter-spacing="3">JINGTAI YIXUAN</text>
    <text text-anchor="middle" y="${h*0.55}" fill="rgba(255,255,255,0.5)" font-family="sans-serif" font-size="${subFs}" letter-spacing="2">${text}</text>
    <rect x="${w*0.35}" y="${h*0.68}" width="${w*0.3}" height="1" fill="rgba(201,154,107,0.25)"/>
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// SR fallback map
const SRF = {
  heroDark: showroomFallback('Premium Manufacturing Partner', 1200, 800),
  heroLight: showroomFallback('Modern Showroom Gallery', 1200, 800),
  brandWallLight: showroomFallback('Brand Identity Wall', 1200, 600),
  heritage: showroomFallback('Our Heritage', 800, 600),
  storeFront: showroomFallback('Flagship Store', 800, 600),
  tableware: showroomFallback('Tableware Collection', 800, 600),
  kitchen: showroomFallback('Kitchen Appliances', 800, 600),
  gifts: showroomFallback('Corporate Gifts', 800, 600),
  giftsAlt: showroomFallback('Gift Collection', 800, 600),
  categoryOverview: showroomFallback('Product Categories', 800, 600),
  customTableware: showroomFallback('Custom Tableware', 800, 600),
  customGifts: showroomFallback('Custom Gift Boxes', 800, 600),
  aboutBrandFull: showroomFallback('Brand Showcase', 800, 600),
  aboutLogoCloseup: showroomFallback('Logo Detail', 800, 600),
  aboutValuesShelf: showroomFallback('Values & Craft', 800, 600),
  aboutCategoriesCn: showroomFallback('Product Lines', 800, 600),
};

// Unsplash image CDN fallback (for China accessibility)
function unsplashFallback(src) {
  // picsum.photos as alternative
  const w = src.match(/w=(\d+)/);
  const width = w ? w[1] : 600;
  return `https://picsum.photos/${width}/${Math.round(width * 0.75)}?random=${Math.floor(Math.random() * 100)}`;
}

const placeholderMap = {
  1: genPlaceholder(600, 450, 'Bone China'),
  2: genPlaceholder(600, 450, 'Gift Box'),
  3: genPlaceholder(600, 450, 'Silk Bedding'),
  4: genPlaceholder(600, 450, 'Food Processor'),
  5: genPlaceholder(600, 450, 'Crystal Decanter'),
  6: genPlaceholder(600, 450, 'Seasonal Gift'),
  7: genPlaceholder(600, 450, 'Soy Candle'),
  8: genPlaceholder(600, 450, 'Espresso Machine'),
};

function handleImgError(e, fallback) {
  // First time: try picsum as alternative CDN
  if (!e.target.dataset.retried && e.target.src.includes('unsplash')) {
    e.target.dataset.retried = '1';
    e.target.src = unsplashFallback(e.target.src);
    return;
  }
  // Second time: use SVG placeholder
  if (e.target.src !== fallback) { e.target.src = fallback; e.target.onerror = null; }
}

/* ==================================================================================
   Hooks — Animation Engine
   ================================================================================== */

function useScrollReveal(threshold = 0.1, rootMargin = '0px 0px -60px 0px') {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold, rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, rootMargin]);
  return [ref, visible];
}

function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true); },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    let st = null;
    const step = (ts) => {
      if (!st) st = ts;
      const p = Math.min((ts - st) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);
  return [ref, count];
}

function useParallax(speed = 0.08) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    let raf;
    const handle = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const wh = window.innerHeight;
      if (rect.top < wh && rect.bottom > 0) setOffset((rect.top - wh / 2) * speed);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(handle); };
    window.addEventListener('scroll', onScroll, { passive: true });
    handle();
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [speed]);
  return [ref, offset];
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf;
    const handle = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(handle); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return progress;
}

function useTilt(maxDeg = 6) {
  const ref = useRef(null);
  const [style, setStyle] = useState({ transform: 'perspective(1200px)' });
  const handleMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(1200px) rotateY(${x * maxDeg}deg) rotateX(${-y * maxDeg}deg) scale3d(1.015,1.015,1)`,
      boxShadow: `${-x * 16}px ${-y * 16}px 32px rgba(0,0,0,0.06)`,
    });
  }, [maxDeg]);
  const handleLeave = useCallback(() => {
    setStyle({ transform: 'perspective(1200px) rotateY(0) rotateX(0) scale3d(1,1,1)', boxShadow: '', transition: 'all 0.6s cubic-bezier(0.23,1,0.32,1)' });
  }, []);
  return { ref, style, onMouseMove: handleMove, onMouseLeave: handleLeave };
}

/* ==================================================================================
   Magnetic Button — Cursor-attracted button effect
   ================================================================================== */

function MagneticButton({ href, className, children, onClick }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const handleMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    setPos({ x: x * 0.35, y: y * 0.35 });
  }, []);

  const handleLeave = useCallback(() => {
    setHover(false);
    setPos({ x: 0, y: 0 });
  }, []);

  const Comp = href ? 'a' : 'button';
  return (
    <Comp ref={ref} href={href} className={className} onClick={onClick}
      onMouseMove={handleMove} onMouseEnter={() => setHover(true)} onMouseLeave={handleLeave}
      style={{ transform: hover ? `translate3d(${pos.x}px, ${pos.y}px, 0)` : 'translate3d(0, 0, 0)', transition: hover ? 'transform 0.15s ease-out' : 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)' }}>
      {children}
    </Comp>
  );
}

/* ==================================================================================
   Global Cursor Glow — Subtle page-wide cursor halo
   ================================================================================== */

function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200, visible: false });
  const rafRef = useRef(null);
  const targetRef = useRef({ x: -200, y: -200 });

  useEffect(() => {
    const handle = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          setPos(p => ({
            x: p.x + (targetRef.current.x - p.x) * 0.08,
            y: p.y + (targetRef.current.y - p.y) * 0.08,
            visible: true,
          }));
          rafRef.current = null;
        });
      }
    };
    const leave = () => setPos(p => ({ ...p, visible: false }));
    window.addEventListener('mousemove', handle, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', handle);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <div className={`cursor-glow-global ${pos.visible ? 'visible' : ''}`}
      style={{ left: pos.x, top: pos.y }} aria-hidden="true" />
  );
}

/* ==================================================================================
   Reusable Motion Components
   ================================================================================== */

function Reveal({ children, className = '', threshold = 0.1, delay = 0 }) {
  const [ref, visible] = useScrollReveal(threshold);
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

function SectionTag({ children, light }) {
  return <span className={`tag ${light ? 'tag-light' : ''}`}>{children}</span>;
}

/* ==================================================================================
   Header
   ================================================================================== */

function Header({ route }) {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const searchRef = useRef(null);
  const allProducts = t.products || [];

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  // Close search on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Live search
  useEffect(() => {
    if (!searchTerm.trim()) { setSearchResults([]); return; }
    const q = searchTerm.toLowerCase();
    const results = allProducts.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 6);
    setSearchResults(results);
  }, [searchTerm, allProducts]);

  const toggleSearch = () => {
    setSearchOpen(v => !v);
    setSearchTerm('');
    setSearchResults([]);
  };

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#/" aria-label={t.brand}>
        <span className="brand-icon"><Gem size={18} /></span>
        <span className="brand-text">
          <strong>{t.brand}</strong>
          <small>{typeof t.brandSub === 'string' ? t.brandSub : t.slogan}</small>
        </span>
      </a>
      <nav className={'nav-list' + (open ? ' is-open' : '')}>
        {t.nav.map((label, i) => (
          <a key={t.navPaths[i]} href={t.navPaths[i]}
            className={route === t.navPaths[i] || (t.navPaths[i] !== '#/' && route.startsWith(t.navPaths[i])) ? 'active' : ''}
            onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="header-actions">
        {/* Global Search */}
        <div className="header-search" ref={searchRef}>
          <button className={`search-toggle ${searchOpen ? 'active' : ''}`} onClick={toggleSearch} aria-label="Search">
            <Search size={17} />
          </button>
          {searchOpen && (
            <div className="search-dropdown">
              <div className="search-input-wrap">
                <Search size={15} className="search-input-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder={t.searchPlaceholder || 'Search products...'}
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  autoFocus
                />
                {searchTerm && (
                  <button className="search-clear" onClick={() => setSearchTerm('')}><XCircle size={14} /></button>
                )}
              </div>
              {searchResults.length > 0 && (
                <div className="search-results">
                  <span className="search-results-label">{t.searchQuick || 'Quick Search'}</span>
                  {searchResults.map(p => (
                    <a key={p.id} href={`#/product/${p.id}`} className="search-result-item"
                      onClick={() => { setSearchOpen(false); setSearchTerm(''); }}>
                      <img src={p.image || p.img} alt={p.name} className="search-result-img"
                        onError={(e) => { e.target.style.display = 'none'; }} />
                      <div className="search-result-info">
                        <span className="search-result-name">{p.name}</span>
                        <span className="search-result-cat">{p.category}</span>
                      </div>
                      <span className="search-result-price">{p.price}</span>
                    </a>
                  ))}
                </div>
              )}
              {searchTerm && searchResults.length === 0 && (
                <div className="search-no-results">{t.searchNoResults || 'No products found.'}</div>
              )}
            </div>
          )}
        </div>
        <button className="lang-switch" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} title={t.langSwitch}>
          <Globe size={15} /> <span>{t.langLabel}</span>
        </button>
        <a className="btn-primary btn-sm" href="#/contact">{lang === 'en' ? 'Get a Quote' : '立即咨询'}</a>
        <button className="menu-btn" onClick={() => setOpen(v => !v)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

/* ==================================================================================
   Hero Canvas — Particle & Light System
   ================================================================================== */

function useHeroCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, raf;
    const resize = () => { W = canvas.width = canvas.offsetWidth * devicePixelRatio; H = canvas.height = canvas.offsetHeight * devicePixelRatio; };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 0.3 + Math.random() * 3.2,
      vx: (Math.random() - 0.5) * 0.0008,
      vy: -0.0003 - Math.random() * 0.0008,
      o: 0.05 + Math.random() * 0.38,
      life: Math.random(), ls: 0.0008 + Math.random() * 0.005,
      hue: Math.random() > 0.55 ? 38 : (Math.random() > 0.5 ? 260 : 0),
    }));
    const orbs = Array.from({ length: 7 }, (_, i) => ({
      x: 0.08 + i * 0.14, y: 0.2 + Math.random() * 0.6,
      r: 60 + Math.random() * 250, o: 0.008 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2, ps: 0.003 + Math.random() * 0.01,
    }));
    const sparkles = Array.from({ length: 25 }, () => ({
      x: Math.random(), y: Math.random(),
      len: 3 + Math.random() * 15,
      angle: Math.random() * Math.PI * 2,
      o: 0, life: Math.random(), ls: 0.002 + Math.random() * 0.006,
      t: 0, ts: 0.01 + Math.random() * 0.03,
    }));

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, vr: 0 };
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.tx = (e.clientX - r.left) / W; mouse.ty = (e.clientY - r.top) / H; };
    window.addEventListener('mousemove', onMove);

    const draw = (t) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      mouse.vr = Math.hypot(mouse.tx - mouse.x, mouse.ty - mouse.y);
      ctx.clearRect(0, 0, W, H);

      orbs.forEach(o => {
        o.phase += o.ps;
        const pulse = 1 + 0.35 * Math.sin(o.phase);
        const g = ctx.createRadialGradient(o.x * W, o.y * H, 0, o.x * W, o.y * H, o.r * pulse);
        g.addColorStop(0, `hsla(36,55%,65%,${o.o * pulse})`);
        g.addColorStop(0.5, `hsla(36,40%,55%,${o.o * 0.4 * pulse})`);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      });

      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.life += p.ls;
        if (p.life >= 1 || p.y < -0.05) { p.life = 0; p.x = Math.random(); p.y = 0.95 + Math.random() * 0.1; }
        const a = p.o * Math.sin(p.life * Math.PI);
        const px = p.x * W, py = p.y * H;
        ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2);
        if (p.hue === 38) {
          ctx.fillStyle = `rgba(200,160,110,${a})`;
          ctx.shadowColor = `rgba(200,155,100,${a * 0.5})`;
          ctx.shadowBlur = p.r * 2.5;
        } else {
          ctx.fillStyle = p.hue === 0
            ? `rgba(200,200,220,${a * 0.4})`
            : `rgba(200,200,220,${a * 0.35})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      sparkles.forEach(s => {
        s.life += s.ls;
        if (s.life >= 1) { s.life = 0; s.x = Math.random(); s.y = Math.random(); s.angle = Math.random() * Math.PI * 2; }
        s.o = Math.sin(s.life * Math.PI) * 0.6;
        s.t += s.ts;
        const sx = s.x * W + Math.cos(s.t) * 10;
        const sy = s.y * H + Math.sin(s.t) * 10;
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(s.angle);
        const grad = ctx.createLinearGradient(-s.len / 2, 0, s.len / 2, 0);
        grad.addColorStop(0, 'rgba(201,154,107,0)');
        grad.addColorStop(0.5, `rgba(201,154,107,${s.o})`);
        grad.addColorStop(1, 'rgba(201,154,107,0)');
        ctx.strokeStyle = grad; ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(-s.len / 2, 0); ctx.lineTo(s.len / 2, 0); ctx.stroke();
        ctx.restore();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = (particles[i].x - particles[j].x) * W;
          const dy = (particles[i].y - particles[j].y) * H;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            const a = (1 - dist / 90) * 0.05 * Math.sin(particles[i].life * Math.PI) * Math.sin(particles[j].life * Math.PI);
            ctx.beginPath();
            ctx.moveTo(particles[i].x * W, particles[i].y * H);
            ctx.lineTo(particles[j].x * W, particles[j].y * H);
            ctx.strokeStyle = `rgba(200,160,120,${a})`;
            ctx.lineWidth = 0.3;
            ctx.stroke();
          }
        }
      }

      const mg = ctx.createRadialGradient(mouse.x * W, mouse.y * H, 0, mouse.x * W, mouse.y * H, 450);
      mg.addColorStop(0, `rgba(200,155,105,${0.03 + mouse.vr * 0.4})`);
      mg.addColorStop(0.4, `rgba(200,155,105,${0.008 + mouse.vr * 0.12})`);
      mg.addColorStop(1, 'transparent');
      ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H);

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMove); };
  }, []);
  return canvasRef;
}

/* ==================================================================================
   Hero Section
   ================================================================================== */

function HeroSection() {
  const { t, lang } = useLang();
  const canvasRef = useHeroCanvas();
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [px, setPy] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMove = useCallback((e) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    setMousePos({ x: cx, y: cy });
    setPy({ x: (cx / r.width - 0.5) * 30, y: (cy / r.height - 0.5) * 20 });
  }, []);

  return (
    <section className="hero" ref={containerRef} onMouseMove={handleMove} onMouseLeave={() => setMousePos({ x: -200, y: -200 })}>
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      {/* Floating labels with parallax */}
      <div className="hero-float-labels" aria-hidden="true">
        <span className="hfl hfl-1" style={{ transform: `translate(${px.x * 0.6}px, ${px.y * 0.6}px)` }}><Flame size={14} /> Craftsmanship</span>
        <span className="hfl hfl-2" style={{ transform: `translate(${px.x * 0.4}px, ${px.y * 0.4}px)` }}><Star size={14} /> Premium Quality</span>
        <span className="hfl hfl-3" style={{ transform: `translate(${px.x * 0.5}px, ${px.y * 0.5}px)` }}><Box size={14} /> Global Shipping</span>
        <span className="hfl hfl-4" style={{ transform: `translate(${px.x * 0.35}px, ${px.y * 0.35}px)` }}><ShieldCheck size={14} /> ISO 9001</span>
      </div>

      {/* Cursor glow */}
      <div className="hero-cursor-glow" style={{ left: mousePos.x, top: mousePos.y, opacity: mousePos.x > 0 ? 1 : 0 }} aria-hidden="true" />

      <div className="hero-content">
        <span className="hero-tag"><Gem size={13} /> {t.slogan}</span>
        <h1 className="hero-title">
          <span className="hero-title-line">{t.heroTitle1}</span>
          <span className="hero-title-line accent">{t.heroTitle2}</span>
        </h1>
        <p className="hero-desc">{t.heroDesc}</p>
        <div className="hero-actions">
          <MagneticButton href="#/products" className="btn-primary btn-lg">
            <span>{t.heroBtn1}</span> <ArrowRight size={17} />
          </MagneticButton>
          <MagneticButton href="#/contact" className="btn-ghost btn-lg">
            <span>{t.heroBtn2}</span> <ChevronRight size={17} />
          </MagneticButton>
        </div>
        <div className="hero-trust">
          <span><BadgeCheck size={14} /> {t.trust1}</span>
          <span><Award size={14} /> {t.trust2}</span>
          <span><Globe size={14} /> {t.trust3}</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <div className="hsi-line"><div className="hsi-dot" /></div>
      </div>
    </section>
  );
}

/* ==================================================================================
   Trust Bar
   ================================================================================== */

function TrustBar() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.3);
  return (
    <section className="trust-bar" ref={ref}>
      <div className={`trust-bar-inner ${visible ? 'visible' : ''}`}>
        {t.trustItems.map((item, i) => (
          <div key={i} className="trust-item" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="trust-icon"><item.icon size={22} /></div>
            <div className="trust-text">
              <strong>{item.label}</strong>
              <span>{item.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==================================================================================
   Stats
   ================================================================================== */

function StatsBand() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.2);
  return (
    <section className="stats-band" ref={ref}>
      {t.stats.map((s, i) => (
        <StatItem key={s.label} stat={s} index={i} visible={visible} />
      ))}
    </section>
  );
}

function StatItem({ stat, index, visible }) {
  const numPart = parseInt(stat.value.replace(/[^0-9]/g, '')) || 0;
  const [countRef, count] = useCountUp(numPart, 1800 + index * 200);
  const isNum = /^\d/.test(stat.value.trim());
  const suffix = isNum ? stat.value.replace(/^[\d,]+/, '') : '';
  return (
    <div className={`stat-item ${visible ? 'revealed' : ''}`} style={{ transitionDelay: `${0.15 + index * 0.1}s` }}>
      <strong ref={isNum ? countRef : null}>
        {isNum ? count.toLocaleString() + suffix : stat.value}
      </strong>
      <span>{stat.label}</span>
    </div>
  );
}

/* ==================================================================================
   Category Section
   ================================================================================== */

function CategorySection() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.05);

  return (
    <section className="section" ref={ref}>
      <div className={`section-head ${visible ? 'visible' : ''}`}>
        <SectionTag>{t.catTag}</SectionTag>
        <h2>{t.catTitle}</h2>
        <p>{t.catDesc}</p>
      </div>
      <div className={`category-grid ${visible ? 'visible' : ''}`}>
        {t.cats.map((cat, i) => (
          <a href="#/products" className="category-card" key={cat.name} style={{ transitionDelay: `${0.1 + i * 0.1}s` }}>
            <div className="category-icon" style={{ '--cc': cat.color }}><cat.icon size={26} /></div>
            <h3>{cat.name}</h3>
            <p>{cat.desc}</p>
            <div className="category-meta">
              <span className="cat-moq">{cat.moq}</span>
              <span className="cat-lead">{cat.lead}</span>
            </div>
            <span className="category-link">{t.catLink} <ChevronRight size={13} /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ==================================================================================
   Product Card
   ================================================================================== */

function ProductCard({ product }) {
  const { t } = useLang();
  const placeholder = placeholderMap[product.id] || genPlaceholder(600, 450, product.name);
  const tilt = useTilt(5);
  return (
    <article className="product-card" ref={tilt.ref} style={tilt.style}
      onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
      <a href={`#/product/${product.id}`} className="product-img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" onError={(e) => handleImgError(e, placeholder)} />
        <div className="product-img-shine" aria-hidden="true" />
        <span className="product-category">{product.category}</span>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        {product.moq && <span className="product-moq-badge">{product.moq}</span>}
      </a>
      <div className="product-info">
        <a href={`#/product/${product.id}`}><h3>{product.name}</h3></a>
        <p className="product-desc">{product.desc}</p>
        <div className="product-specs">
          {product.specs.slice(0, 3).map(s => <span key={s}><CheckCircle2 size={11} /> {s}</span>)}
        </div>
        <div className="product-footer">
          <div className="product-pricing">
            <span className="product-price">{product.price}</span>
            {product.moqPrice && <span className="product-moq-price">{product.moqPrice}</span>}
          </div>
          <a href={`#/product/${product.id}`} className="btn-outline btn-sm">{t.detailBtn}</a>
        </div>
      </div>
    </article>
  );
}

/* ==================================================================================
   Featured Products
   ================================================================================== */

function FeaturedProducts() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.03);
  return (
    <section className="section section-alt" ref={ref}>
      <div className={`section-head ${visible ? 'visible' : ''}`}>
        <SectionTag>{t.featuredTag}</SectionTag>
        <h2>{t.featuredTitle}</h2>
        <p>{t.featuredDesc}</p>
      </div>
      <div className="products-grid">
        {t.products.slice(0, 6).map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      <div className="section-foot">
        <a href="#/products" className="btn-outline">{t.viewAll} <ArrowRight size={15} /></a>
      </div>
    </section>
  );
}

/* ==================================================================================
   Advantages
   ================================================================================== */

function AdvantageSection() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.05);
  return (
    <section className="section" ref={ref}>
      <div className={`section-head ${visible ? 'visible' : ''}`}>
        <SectionTag>{t.advTag}</SectionTag>
        <h2>{t.advTitle}</h2>
      </div>
      <div className={`advantage-grid ${visible ? 'visible' : ''}`}>
        {t.advantages.map((a, i) => (
          <div className="advantage-card" key={a.title} style={{ transitionDelay: `${i * 0.12}s` }}>
            <div className="advantage-icon"><a.icon size={22} /></div>
            <h3>{a.title}</h3>
            <p>{a.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==================================================================================
   Quality Assurance Section
   ================================================================================== */

function QualitySection() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.05);
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid && visible) {
      vid.playbackRate = 0.6;
      vid.play().catch(() => {});
    }
  }, [visible]);

  return (
    <section className="section section-dark quality-section" ref={ref}>
      {/* Video background */}
      <div className="quality-video-wrap" aria-hidden="true">
        <video ref={videoRef} className="quality-video" autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85">
          <source src="https://cdn.coverr.co/videos/coverr-a-factory-worker-operating-a-machine-9105/1080p.mp4" type="video/mp4" />
        </video>
        <div className="quality-video-overlay" />
      </div>
      {/* Ambient particles */}
      <div className="quality-particles" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className={`qp qp-${i % 3}`} style={{
            left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`, animationDuration: `${6 + Math.random() * 8}s`,
          }} />
        ))}
      </div>
      <div className={`section-head light ${visible ? 'visible' : ''}`}>
        <SectionTag light>Quality Assurance</SectionTag>
        <h2>{t.qualityTitle}</h2>
        <p>{t.qualityDesc}</p>
      </div>
      <div className={`quality-grid ${visible ? 'visible' : ''}`}>
        {t.qualityPoints.map((point, i) => (
          <div className="quality-item" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
            <CheckCircle2 size={18} />
            <span>{point}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==================================================================================
   Process / How We Work
   ================================================================================== */

function ProcessSection() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.05);
  return (
    <section className="section" ref={ref}>
      <div className={`section-head ${visible ? 'visible' : ''}`}>
        <SectionTag>{t.processTag}</SectionTag>
        <h2>{t.processTitle}</h2>
        <p>{t.processDesc}</p>
      </div>
      <div className={`process-track ${visible ? 'visible' : ''}`}>
        {t.process.map((p, i) => (
          <div className="process-item" key={p.step} style={{ transitionDelay: `${i * 0.15}s` }}>
            <div className="process-num">{p.step}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            {i < t.process.length - 1 && <div className="process-arrow"><ChevronRight size={18} /></div>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==================================================================================
   Shipping & Logistics
   ================================================================================== */

function ShippingSection() {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.05);
  return (
    <section className="section section-alt" ref={ref}>
      <div className={`section-head ${visible ? 'visible' : ''}`}>
        <SectionTag>Logistics</SectionTag>
        <h2>{t.shippingTitle}</h2>
      </div>
      <div className={`shipping-grid ${visible ? 'visible' : ''}`}>
        {t.shipping.map((item, i) => (
          <div className="shipping-card" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="shipping-icon"><item.icon size={22} /></div>
            <h3>{item.method}</h3>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ==================================================================================
   Testimonials
   ================================================================================== */

function TestimonialSection() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const items = t.testimonials;
  const [ref, visible] = useScrollReveal(0.05);
  useEffect(() => {
    const timer = setInterval(() => setActive(v => (v + 1) % items.length), 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section className="section" ref={ref}>
      <div className={`section-head ${visible ? 'visible' : ''}`}>
        <SectionTag>{t.testTag}</SectionTag>
        <h2>{t.testTitle}</h2>
      </div>
      <div className={`testimonials-slider ${visible ? 'visible' : ''}`}>
        <div className="testimonials-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {items.map(item => (
            <div className="testimonial-card" key={item.author}>
              <div className="testimonial-stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <blockquote className="testimonial-text">"{item.quote}"</blockquote>
              <div className="testimonial-author"><strong>{item.author}</strong><span>{item.role}</span></div>
            </div>
          ))}
        </div>
        <div className="testimonials-dots">
          {items.map((_, i) => <button key={i} className={active === i ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Review ${i + 1}`} />)}
        </div>
      </div>
    </section>
  );
}

/* ==================================================================================
   CTA
   ================================================================================== */

function CTASection({ bgImage }) {
  const { t } = useLang();
  const [ref, visible] = useScrollReveal(0.05);
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid && visible && !bgImage) {
      vid.playbackRate = 0.7;
      vid.play().catch(() => {});
    }
  }, [visible, bgImage]);

  return (
    <section className="cta-section" ref={ref}>
      <div className={`cta-card ${visible ? 'visible' : ''}`}>
        {bgImage ? (
          <div className="cta-bg-img" aria-hidden="true" style={{ backgroundImage: `url(${bgImage})` }} />
        ) : (
          <div className="cta-video-wrap" aria-hidden="true">
            <video ref={videoRef} className="cta-video" autoPlay muted loop playsInline
              poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85">
              <source src="https://cdn.coverr.co/videos/coverr-busy-factory-workers-6116/1080p.mp4" type="video/mp4" />
            </video>
          </div>
        )}
        <div className="cta-bg-orb cta-orb-1" /><div className="cta-bg-orb cta-orb-2" /><div className="cta-bg-orb cta-orb-3" />
        <div className="cta-content">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaDesc}</p>
          <div className="cta-actions">
            <MagneticButton href="#/contact" className="btn-primary btn-lg">{t.ctaBtn1} <ArrowUpRight size={18} /></MagneticButton>
            <MagneticButton href="tel:+8615771963360" className="btn-ghost btn-lg"><Phone size={16} /> {t.ctaBtn2}</MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================================================
   Back to Top
   ================================================================================== */

function BackToTop() {
  const [show, setShow] = useState(false);
  const progress = useScrollProgress();
  useEffect(() => {
    const handle = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);
  return (
    <button className={`back-to-top ${show ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
      <svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="none" stroke="var(--gold)" strokeWidth="1.5"
        strokeDasharray={`${progress * 125.6} 125.6`} transform="rotate(-90 22 22)" /></svg>
      <span className="btt-arrow"><ArrowRight size={16} style={{ transform: 'rotate(-90deg)' }} /></span>
    </button>
  );
}

/* ==================================================================================
   Home Page
   ================================================================================== */

function ScrollProgressBar() {
  const progress = useScrollProgress();
  return <div className="scroll-progress" style={{ width: `${progress * 100}%` }} aria-hidden="true" />;
}

function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <HeroSection />
      <TrustBar />
      <StatsBand />
      <CategorySection />
      <AdvantageSection />
      <FeaturedProducts />
      <QualitySection />
      <ProcessSection />
      <ShippingSection />
      <TestimonialSection />
      <CTASection />
    </>
  );
}

/* ==================================================================================
   Product Detail Page
   ================================================================================== */

function ProductDetailPage({ id }) {
  const { t } = useLang();
  const product = t.products.find(p => p.id === id);
  if (!product || !product.detail) {
    return (
      <>
        <PageHero title="Product Not Found" subtitle="" />
        <section className="section" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>Sorry, this product could not be found.</p>
          <a href="#/products" className="btn-outline"><ArrowLeft size={16} /> {t.backToProducts}</a>
        </section>
      </>
    );
  }
  const related = t.products.filter(p => p.id !== id && p.category === product.category).slice(0, 3);

  return (
    <>
      <section className="product-detail">
        <a href="#/products" className="detail-back"><ArrowLeft size={16} /> {t.backToProducts}</a>
        <div className="detail-hero">
          <div className="detail-gallery">
            <div className="detail-main-img">
              <img src={product.detail.images[0]} alt={product.name} onError={(e) => handleImgError(e, placeholderMap[product.id] || genPlaceholder(800, 600, product.name))} />
            </div>
            <div className="detail-thumbs">
              {product.detail.images.map((img, i) => (
                <div className="detail-thumb" key={i}><img src={img} alt={`${product.name} ${i + 1}`} loading="lazy" onError={(e) => handleImgError(e, placeholderMap[product.id] || genPlaceholder(400, 300, product.name))} /></div>
              ))}
            </div>
          </div>
          <div className="detail-info">
            <div className="detail-meta">
              <span className="product-category detail-cat">{product.category}</span>
              {product.tag && <span className="product-tag detail-tag">{product.tag}</span>}
            </div>
            <h1>{product.name}</h1>
            <p className="detail-subtitle">{product.detail.subtitle}</p>
            <div className="detail-pricing-block">
              <p className="detail-price">{product.price}</p>
              {product.moq && <span className="detail-moq-badge">{product.moq}</span>}
            </div>
            {product.moqPrice && <p className="detail-tier-price">{product.moqPrice}</p>}
            <p className="detail-desc">{product.detail.fullDesc}</p>
            <div className="detail-actions">
              <a href="#/contact" className="btn-primary btn-lg">{t.inquireProduct} <ArrowUpRight size={18} /></a>
            </div>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-body-main">
            <section className="detail-section">
              <h2>{t.productFeatures}</h2>
              <ul className="detail-features">
                {product.detail.features.map((f, i) => <li key={i}><CheckCircle2 size={16} /> {f}</li>)}
              </ul>
            </section>
            <section className="detail-section">
              <h2>{t.detailedSpecs}</h2>
              <div className="detail-params">
                {product.detail.params.map(([label, value]) => (
                  <div className="param-row" key={label}><span className="param-label">{label}</span><span className="param-value">{value}</span></div>
                ))}
              </div>
            </section>
          </div>
          <aside className="detail-sidebar">
            <div className="detail-cta-card">
              <ShoppingBag size={22} /><h3>Start Your Order</h3>
              <p>Share your requirements and we'll prepare a custom quote with samples.</p>
              <a href="#/contact" className="btn-primary btn-block">Request a Quote</a>
            </div>
            <div className="detail-cta-card pricing-guide">
              <DollarSign size={22} /><h3>Volume Pricing (USD)</h3>
              <div className="pricing-tiers">
                <div className="pricing-tier"><span className="pt-qty">MOQ</span><span className="pt-price">List Price</span></div>
                <div className="pricing-tier"><span className="pt-qty">2× MOQ</span><span className="pt-price">-5% Discount</span></div>
                <div className="pricing-tier"><span className="pt-qty">5× MOQ</span><span className="pt-price">-10% Discount</span></div>
                <div className="pricing-tier"><span className="pt-qty">10× MOQ</span><span className="pt-price">-15% Discount</span></div>
              </div>
              <p className="pricing-note">Contact us for quotes above 10,000 units</p>
            </div>
            <div className="detail-cta-card secondary">
              <Phone size={22} /><h3>Quick Inquiry</h3>
              <p>Need a faster response? Call us directly.</p>
              <a href="tel:+8615771963360" className="btn-outline btn-block">+86 157-7196-3360</a>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="detail-section related-section">
            <h2>{t.relatedProducts}</h2>
            <div className="products-grid">{related.map(p => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        )}
      </section>
    </>
  );
}

/* ==================================================================================
   Sub Pages
   ================================================================================== */

function PageHero({ title, subtitle }) {
  return <section className="page-hero"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</section>;
}

function ProductsPage() {
  const { t, lang } = useLang();
  const allProducts = t.products;
  const cats = [t.filterAll, ...new Set(allProducts.map(p => p.category))];
  const [filter, setFilter] = useState(t.filterAll);
  const [sortBy, setSortBy] = useState('default');
  useEffect(() => { setFilter(t.filterAll); }, [lang]);

  const filtered = (filter === t.filterAll ? allProducts : allProducts.filter(p => p.category === filter));

  // Sort logic
  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortBy) {
      case 'price-low': arr.sort((a, b) => parseFloat(String(a.price).replace(/[^0-9.]/g, '')) - parseFloat(String(b.price).replace(/[^0-9.]/g, ''))); break;
      case 'price-high': arr.sort((a, b) => parseFloat(String(b.price).replace(/[^0-9.]/g, '')) - parseFloat(String(a.price).replace(/[^0-9.]/g, ''))); break;
      case 'name-asc': arr.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': arr.sort((a, b) => b.name.localeCompare(a.name)); break;
      case 'moq-low': arr.sort((a, b) => (a.moq || 9999) - (b.moq || 9999)); break;
      default: break;
    }
    return arr;
  }, [filtered, sortBy]);

  const sortOptions = [
    { value: 'default', label: t.sortDefault || 'Default' },
    { value: 'price-low', label: t.sortPriceLow || 'Price: Low to High' },
    { value: 'price-high', label: t.sortPriceHigh || 'Price: High to Low' },
    { value: 'name-asc', label: t.sortNameAsc || 'Name: A-Z' },
    { value: 'name-desc', label: t.sortNameDesc || 'Name: Z-A' },
    { value: 'moq-low', label: t.sortMoqLow || 'MOQ: Low to High' },
  ];

  return (
    <>
      <PageHero title={t.pageHero.products.title} subtitle={t.pageHero.products.sub} />
      <section className="section">
        <div className="filter-bar">
          <div className="filter-cats">
            {cats.map(c => <button key={c} className={filter === c ? 'active filter-btn' : 'filter-btn'} onClick={() => setFilter(c)}>{c}</button>)}
          </div>
          <div className="filter-sort">
            <span className="sort-label"><SlidersHorizontal size={14} /> {t.sortLabel || 'Sort by'}</span>
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>
        <div className="products-grid">{sorted.map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </>
  );
}

function CustomPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.pageHero.custom.title} subtitle={t.pageHero.custom.sub} />
      <section className="section">
        <div className="custom-detail-grid">
          {t.cats.map(cat => (
            <div className="custom-detail-card" key={cat.name}>
              <div className="category-icon large" style={{ '--cc': cat.color }}><cat.icon size={30} /></div>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
              <ul className="custom-features">{t.customFeatures.map(f => <li key={f}><CheckCircle2 size={13} /> {f}</li>)}</ul>
              <div className="category-meta">
                <span className="cat-moq">{cat.moq}</span>
                <span className="cat-lead">{cat.lead}</span>
              </div>
              <a href="#/contact" className="btn-outline btn-sm">{t.consultCustom}</a>
            </div>
          ))}
        </div>
      </section>
      <ProcessSection />
      <CTASection bgImage="https://images.unsplash.com/photo-1560421683-6856ea585c5f?auto=format&fit=crop&w=1200&q=85" />
    </>
  );
}

function AboutPage() {
  const { t } = useLang();
  const [activeImg, setActiveImg] = useState(0);
  const gallery = SR.aboutGallery;
  const [ref, visible] = useScrollReveal(0.05);

  // Auto-advance gallery every 5s
  useEffect(() => {
    const timer = setInterval(() => setActiveImg(v => (v + 1) % gallery.length), 5000);
    return () => clearInterval(timer);
  }, [gallery.length]);

  return (
    <>
      <PageHero title={t.pageHero.about.title} subtitle={t.pageHero.about.sub} />

      {/* ====== Section 1: Interactive Showroom Gallery + Brand Story ====== */}
      <section className="section about-showroom-section" ref={ref}>
        <div className="section-head about-showroom-head">
          <span className="section-tag"><Building2 size={14} /></span>
          <h2>{t.showroomTitle}</h2>
          <h3 className="section-sub">{t.showroomSub}</h3>
          <p className="section-desc">{t.showroomDesc}</p>
        </div>
        <div className={`about-showroom-grid ${visible ? 'visible' : ''}`}>

          {/* LEFT — Interactive Gallery */}
          <div className="about-gallery">
            {/* Main image with crossfade transition */}
            <div className="about-gallery-main">
              {gallery.map((item, i) => (
                <div
                  key={i}
                  className={`about-gallery-slide ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={item.src} alt={item.caption} loading="lazy"
                    onError={(e) => { e.target.src = showroomFallback(item.caption, 800, 600); }} />
                  <div className="about-slide-overlay" />
                  <div className="about-slide-caption">
                    <span className="asc-tag">{item.caption}</span>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}

              {/* Navigation arrows */}
              <button className="about-gal-nav about-gal-prev"
                onClick={() => setActiveImg(v => (v - 1 + gallery.length) % gallery.length)}
                aria-label="Previous"><ChevronRight size={18} /></button>
              <button className="about-gal-nav about-gal-next"
                onClick={() => setActiveImg(v => (v + 1) % gallery.length)}
                aria-label="Next"><ChevronRight size={18} /></button>

              {/* Counter badge */}
              <span className="about-gal-counter">{String(activeImg + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>
            </div>

            {/* Thumbnail strip */}
            <div className="about-gallery-thumbs">
              {gallery.map((item, i) => (
                <button
                  key={i}
                  className={`about-thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                  aria-label={item.caption}
                >
                  <img src={item.src} alt={item.caption}
                    onError={(e) => { e.target.src = showroomFallback(item.caption, 200, 150); }} />
                  <span className="about-thumb-dot" />
                </button>
              ))}
            </div>

            {/* Dot indicators (below thumbs) */}
            <div className="about-gallery-dots">
              {gallery.map((_, i) =>
                <button key={i} className={i === activeImg ? 'active' : ''}
                  onClick={() => setActiveImg(i)} aria-label={`Slide ${i + 1}`} />
              )}
            </div>
          </div>

          {/* RIGHT — Rich content */}
          <div className="about-content-rich">
            <SectionTag>{t.aboutTag}</SectionTag>
            <h2 className="about-rich-title">{t.aboutTitle}</h2>

            {/* Story paragraphs */}
            <div className="about-story-blocks">
              <div className="about-story-card" style={{ transitionDelay: '0.15s' }}>
                <span className="story-num">01</span>
                <p>{t.aboutP1}</p>
              </div>
              <div className="about-story-card" style={{ transitionDelay: '0.25s' }}>
                <span className="story-num">02</span>
                <p>{t.aboutP2}</p>
              </div>
              <div className="about-story-card" style={{ transitionDelay: '0.35s' }}>
                <span className="story-num">03</span>
                <p>{t.aboutP3}</p>
              </div>
            </div>

            {/* Values grid — 3 pillars matching the brand wall */}
            <div className="about-pillars">
              <div className="pillar-card" style={{ '--pillar-color': '#c99a6b' }}>
                <div className="pillar-icon"><ShieldCheck size={22} /></div>
                <h4>{t.aboutV1Title}</h4>
                <p>{t.aboutV1Desc}</p>
                <span className="pillar-line" />
              </div>
              <div className="pillar-card" style={{ '--pillar-color': '#8b6f5e' }}>
                <div className="pillar-icon"><Palette size={22} /></div>
                <h4>{t.aboutV2Title}</h4>
                <p>{t.aboutV2Desc}</p>
                <span className="pillar-line" />
              </div>
              <div className="pillar-card" style={{ '--pillar-color': '#b8473e' }}>
                <div className="pillar-icon"><Award size={22} /></div>
                <h4>{t.aboutV3Title}</h4>
                <p>{t.aboutV3Desc}</p>
                <span className="pillar-line" />
              </div>
            </div>

            {/* CTA inside about */}
            <a href="#/contact" className="btn-primary about-cta-btn">
              Start a Partnership <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ====== Section 2: Stats + Timeline ====== */}
      <section className="section section-alt about-stats-section">
        <div className="about-stats-grid">
          <div className="about-timeline">
            <h3>Our Journey</h3>
            <div className="timeline-list">
              <div className="timeline-item">
                <span className="tl-year">2006</span>
                <div className="tl-dot" /><p>Founded in Xi'an, Shaanxi. Started as a small ceramic workshop.</p>
              </div>
              <div className="timeline-item">
                <span className="tl-year">2012</span>
                <div className="tl-dot" /><p>Expanded to 4 product lines. Achieved ISO 9001 certification.</p>
              </div>
              <div className="timeline-item">
                <span className="tl-year">2018</span>
                <div className="tl-dot" /><p>Moved to 50,000㎡ facility. Launched international export program.</p>
              </div>
              <div className="timeline-item">
                <span className="tl-year">2026</span>
                <div className="tl-dot" /><p>50+ export countries. Flagship showroom in Xi'an. 20-year milestone.</p>
              </div>
            </div>
          </div>
          <div className="about-metrics">
            {[
              { value: '50K', label: 'Sq.M. Facility', icon: Factory },
              { value: '300+', label: 'Artisans', icon: Users },
              { value: '45+', label: 'Countries', icon: Globe },
              { value: '20+', label: 'Years Experience', icon: Award },
            ].map((m, i) => (
              <div className="metric-card" key={m.label} style={{ transitionDelay: `${i * 0.1}s` }}>
                <m.icon size={20} />
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== Section 3: Philosophy Quote ====== */}
      <section className="about-quote-band">
        <blockquote>
          "We don't see ourselves as just another supplier.
          <em>We're your manufacturing partner</em> — invested in your brand's success from prototype to delivery."
        </blockquote>
        <span className="aq-source">— JINGTAI YIXUAN Philosophy</span>
      </section>

      <CTASection bgImage="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85" />
    </>
  );
}

function ContactPage() {
  const { t, lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState([]);
  const [mapReady, setMapReady] = useState(false); // loading → osm after timeout
  useEffect(() => {
    const timer = setTimeout(() => setMapReady(true), 3000);
    return () => clearTimeout(timer);
  }, []);
  const [productInterest, setProductInterest] = useState('');
  const isZh = lang === 'zh';

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(prev => [...prev, ...selected].slice(0, 5)); // Max 5 files
  };

  const removeFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const fileUploadLabels = {
    title: isZh ? '上传参考文件（可选）' : 'Upload Reference Files (Optional)',
    hint: isZh ? '支持 JPG、PNG、PDF、AI、CDR，最多5个文件，单个不超过10MB' : 'Supports JPG, PNG, PDF, AI, CDR. Max 5 files, 10MB each.',
    btn: isZh ? '选择文件' : 'Choose Files',
  };

  return (
    <>
      <PageHero title={t.pageHero.contact.title} subtitle={t.pageHero.contact.sub} />
      <section className="section">
        <div className="contact-grid">
          {t.contactInfo.map(item => (
            <div className="contact-card" key={item.label}>
              <item.icon size={19} /><div><strong>{item.label}</strong><p>{item.value}</p></div>
            </div>
          ))}
          {/* WhatsApp direct contact card */}
          <a href="https://wa.me/8615771963360?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20your%20products." target="_blank" rel="noopener noreferrer" className="contact-card contact-card-wa">
            <svg viewBox="0 0 24 24" fill="currentColor" width="19" height="19">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
            </svg>
            <div><strong>WhatsApp</strong><p>{isZh ? '即时沟通' : 'Instant Chat'}</p></div>
          </a>
        </div>
      </section>
      <section className="section section-alt">
        <div className="section-head"><SectionTag>{t.bookingTag}</SectionTag><h2>{t.bookingTitle}</h2></div>
        <div className="booking-layout">
          <div className="booking-info">
            <h3>{t.bookingH3}</h3>
            <ul>{t.bookingNotes.map(n => <li key={n}>{n}</li>)}</ul>
            <div className="booking-contact">
              <p>{t.contactInfo[1].label}: {t.contactInfo[1].value}</p>
              <p>{t.contactInfo[2].label}: {t.contactInfo[2].value}</p>
            </div>
          </div>
          <form className="booking-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
            <div className="form-row">
              <label>{t.formName} <span>*</span><input required placeholder={t.formName} /></label>
              <label>{t.formPhone} <span>*</span><input required type="tel" placeholder={t.formPhone} /></label>
            </div>
            <div className="form-row">
              <label>{t.formEmail}<input type="email" placeholder={t.formEmail + ' (optional)'} /></label>
              <label>{t.formCompany}<input placeholder={t.formCompany + ' (optional)'} /></label>
            </div>
            <div className="form-row">
              <label>{t.formType}<select value={productInterest} onChange={e => setProductInterest(e.target.value)}>
                {t.formTypeOptions.map(o => <option key={o} value={o === t.formTypeOptions[0] ? '' : o}>{o}</option>)}
              </select></label>
              <label>{isZh ? '目标市场' : 'Target Market'}<input placeholder={isZh ? '如：美国、欧盟、中东...' : 'e.g. USA, EU, Middle East...'} /></label>
            </div>
            <div className="form-row">
              <label>{isZh ? '预估数量' : 'Est. Quantity'}<input type="text" placeholder={isZh ? '如：1000套' : 'e.g. 1000 sets'} /></label>
              <label>{isZh ? '期望交期' : 'Target Delivery'}<input type="text" placeholder={isZh ? '如：60天内' : 'e.g. Within 60 days'} /></label>
            </div>
            <label>{t.formDesc}<textarea rows="3" placeholder={t.formDescPlaceholder} /></label>

            {/* File Upload */}
            <div className="form-file-upload">
              <label className="ffu-label">{fileUploadLabels.title}</label>
              <p className="ffu-hint">{fileUploadLabels.hint}</p>
              <div className="ffu-area">
                <input type="file" id="inquiry-files" multiple accept=".jpg,.jpeg,.png,.pdf,.ai,.cdr,.eps,.svg,.webp" onChange={handleFileChange} />
                <label htmlFor="inquiry-files" className="ffu-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="18" height="18">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                  </svg>
                  <span>{fileUploadLabels.btn}</span>
                </label>
                {files.length > 0 && (
                  <div className="ffu-preview">
                    {files.map((f, i) => (
                      <div key={i} className="ffu-file">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                        </svg>
                        <span>{f.name}</span>
                        <button type="button" onClick={() => removeFile(i)} title={isZh ? '移除' : 'Remove'}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                            <path d="M18 6L6 18M6 6l12 12"/>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button className="btn-primary btn-lg btn-block" type="submit"><Send size={16} /> {t.formSubmit}</button>
            {submitted && <div className="form-success"><CheckCircle2 size={18} /><span>{t.formSuccess}</span></div>}
          </form>
        </div>
      </section>
      {/* Map Embed — OpenStreetMap (loads worldwide, no blocking) */}
      <section className="section section-map">
        <div className="section-head">
          <span className="section-tag"><MapPin size={14} /></span>
          <h2>{t.mapTitle || 'Visit Our Showroom'}</h2>
        </div>
        <div className="map-container">
          {mapReady ? (
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=108.75,34.15,109.15,34.35&amp;layer=mapnik&amp;marker=34.261,108.940"
              width="100%" height="400" style={{ border: 0, borderRadius: 'var(--radius)' }}
              allowFullScreen="" loading="lazy"
              title="OpenStreetMap"
            />
          ) : (
            <div className="map-skeleton">
              <div className="map-skeleton-inner">
                <MapPin size={32} />
                <p>{isZh ? '地图加载中…' : 'Loading map…'}</p>
              </div>
            </div>
          )}
          <div className="map-address">
            <MapPin size={16} /><span>{t.mapAddress || "Economic & Tech Development Zone, Xi'an, Shaanxi, China"}</span>
          </div>
        </div>
      </section>
    </>
  );
}

/* ==================================================================================
   Admin Login Page
   ================================================================================== */

function AdminLoginPage() {
  const { t, lang } = useLang();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  const isZh = lang === 'zh';
  const labels = {
    brand: isZh ? '后台管理系统' : 'Admin Panel',
    title: isZh ? '管理员登录' : 'Admin Login',
    subtitle: isZh ? '请输入凭证以访问管理后台' : 'Enter credentials to access admin panel',
    username: isZh ? '用户名' : 'Username',
    usernamePlaceholder: isZh ? '请输入用户名' : 'Enter username',
    password: isZh ? '密码' : 'Password',
    passwordPlaceholder: isZh ? '请输入密码' : 'Enter password',
    remember: isZh ? '记住我' : 'Remember me',
    back: isZh ? '← 返回首页' : '← Back to Home',
    login: isZh ? '登 录' : 'Sign In',
    logging: isZh ? '登录中...' : 'Signing in...',
    errorEmptyUser: isZh ? '请输入用户名' : 'Please enter username',
    errorEmptyPass: isZh ? '请输入密码' : 'Please enter password',
    errorInvalid: isZh ? '用户名或密码错误' : 'Invalid username or password',
    capsLock: isZh ? '大写锁定已开启' : 'Caps Lock is on',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) { setError(labels.errorEmptyUser); return; }
    if (!password) { setError(labels.errorEmptyPass); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (username === 'admin' && password === 'admin123') {
        window.location.hash = '#/admin/dashboard';
      } else {
        setError(labels.errorInvalid);
      }
    }, 800);
  };

  const handleKeyDown = useCallback((e) => {
    setCapsLock(e.getModifierState && e.getModifierState('CapsLock'));
  }, []);

  return (
    <div className="admin-login-page">
      {/* Animated background */}
      <div className="admin-login-bg" aria-hidden="true">
        <div className="admin-login-grid" />
        <div className="admin-login-glow admin-login-glow--tl" />
        <div className="admin-login-glow admin-login-glow--br" />
      </div>

      {/* Brand header */}
      <div className="admin-login-brand">
        <span className="admin-login-logo">JINGTAI YIXUAN</span>
        <span className="admin-login-logo-sub">{labels.brand}</span>
      </div>

      {/* Login card */}
      <div className="admin-login-card">
        <div className="admin-login-card-hd">
          <div className="admin-login-avatar">
            <Shield size={24} strokeWidth={1.5} />
          </div>
          <h2>{labels.title}</h2>
          <p>{labels.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form" autoComplete="on">
          {error && (
            <div className="admin-login-alert" role="alert">
              <ShieldCheck size={15} />
              <span>{error}</span>
            </div>
          )}

          <div className="admin-login-field">
            <label htmlFor="admin-username">{labels.username}</label>
            <div className="admin-login-input-row">
              <User size={17} className="admin-login-input-icon" />
              <input
                id="admin-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={labels.usernamePlaceholder}
                autoComplete="username"
                autoFocus
                disabled={loading}
              />
            </div>
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-password">{labels.password}</label>
            <div className="admin-login-input-row">
              <Lock size={17} className="admin-login-input-icon" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={labels.passwordPlaceholder}
                autoComplete="current-password"
                disabled={loading}
              />
              <button
                type="button"
                className="admin-login-pw-btn"
                onClick={() => setShowPassword((v) => !v)}
                tabIndex={-1}
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {capsLock && (
              <div className="admin-login-caps-hint">{labels.capsLock}</div>
            )}
          </div>

          <div className="admin-login-extra">
            <label className="admin-login-cb">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span className="admin-login-cb-mark" />
              <span>{labels.remember}</span>
            </label>
            <a href="#/" className="admin-login-home-link">{labels.back}</a>
          </div>

          <button
            type="submit"
            className="admin-login-submit"
            disabled={loading}
          >
            {loading ? (
              <><Loader size={17} className="admin-spin" /> {labels.logging}</>
            ) : (
              labels.login
            )}
          </button>

          <div className="admin-login-footer-note">
            <span>Demo: admin / admin123</span>
          </div>
        </form>
      </div>
    </div>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#/" className="brand">
            <span className="brand-icon"><Gem size={18} /></span>
            <span className="brand-text"><strong>{t.brand}</strong><small>{typeof t.brandSub === 'string' ? t.brandSub : t.slogan}</small></span>
          </a>
          <p>{t.footerDesc}<br />{t.footerSlogan}</p>
          {/* Social Media Links */}
          {t.socialLinks && (
            <div className="footer-social">
              {t.socialLinks.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={s.label} title={s.label}>
                  <s.icon size={14} />
                </a>
              ))}
              <a href="#" className="social-link" aria-label="RSS Feed" title="RSS Feed">
                <Rss size={14} />
              </a>
            </div>
          )}
        </div>
      <div className="footer-links">
        <div className="footer-col">
          <strong>{t.footerNav}</strong>
          {t.nav.map((label, i) => <a key={t.navPaths[i]} href={t.navPaths[i]}>{label}</a>)}
        </div>
        <div className="footer-col">
          <strong>{t.footerCats}</strong>
          {t.cats.map(c => <a key={c.name} href="#/products">{c.name}</a>)}
        </div>
        <div className="footer-col">
          <strong>{t.footerContact}</strong>
          <a href="tel:+8615771963360">+86 157-7196-3360</a>
          <a href="mailto:info@jingtaiyixuan.com">info@jingtaiyixuan.com</a>
          <span>{t.contactInfo[0].value}</span>
        </div>
      </div>
      <div className="footer-resources">
        <a href="#/catalog">{t.catalogPage || 'Download Catalog'}</a>
        <a href="#/faq">FAQ</a>
        <a href="#/privacy">{t.privacyPage || 'Privacy Policy'}</a>
        <a href="#/terms">{t.termsPage || 'Terms of Service'}</a>
      </div>
      </div>
      <div className="footer-bottom"><span>{t.footerCopy}</span></div>
    </footer>
  );
}


/* ==================================================================================
   Admin Dashboard (Minimal Placeholder)
   ================================================================================== */

function AdminDashboard() {
  const { lang } = useLang();
  const isZh = lang === 'zh';
  const handleLogout = () => { window.location.hash = '#/admin/login'; };

  return (
    <div className="admin-dash-page">
      <div className="admin-dash-bg" aria-hidden="true">
        <div className="admin-login-grid" />
      </div>
      <div className="admin-dash-card">
        <div className="admin-dash-avatar">
          <Shield size={28} strokeWidth={1.5} />
        </div>
        <h2>{isZh ? '欢迎回来' : 'Welcome Back'}</h2>
        <p>{isZh ? '仪表盘开发中...' : 'Dashboard under development...'}</p>
        <div className="admin-dash-info">
          <div className="admin-dash-stat">
            <span className="admin-dash-num">{isZh ? '—' : '—'}</span>
            <span className="admin-dash-label">{isZh ? '今日订单' : 'Orders Today'}</span>
          </div>
          <div className="admin-dash-stat">
            <span className="admin-dash-num">{isZh ? '—' : '—'}</span>
            <span className="admin-dash-label">{isZh ? '待处理询价' : 'Pending Inquiries'}</span>
          </div>
          <div className="admin-dash-stat">
            <span className="admin-dash-num">{isZh ? '—' : '—'}</span>
            <span className="admin-dash-label">{isZh ? '活跃产品' : 'Active Products'}</span>
          </div>
        </div>
        <button className="admin-dash-logout" onClick={handleLogout}>
          {isZh ? '退出登录' : 'Sign Out'}
        </button>
      </div>
    </div>
  );
}

/* ==================================================================================
   App
   ================================================================================== */

function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('jtyx_lang');
    return saved || 'en'; // Default to English for global audience
  });
  useEffect(() => { localStorage.setItem('jtyx_lang', lang); document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'; }, [lang]);

  const t = i18n[lang] || i18n.en;
  const route = useHashRoute();
  const productMatch = route.match(/^#\/product\/(\d+)$/);

  // Admin routes — standalone, no Header/Footer
  if (route.startsWith('#/admin')) {
    return (
      <LangContext.Provider value={{ t, lang, setLang }}>
        {route === '#/admin/login' && <AdminLoginPage />}
        {route === '#/admin/dashboard' && <AdminDashboard />}
        {!route.startsWith('#/admin/login') && !route.startsWith('#/admin/dashboard') && <AdminLoginPage />}
      </LangContext.Provider>
    );
  }

  const page = productMatch
    ? <ProductDetailPage id={parseInt(productMatch[1])} />
    : route === '#/products' ? <ProductsPage />
    : route === '#/custom' ? <CustomPage />
    : route === '#/faq' ? <FAQ />
    : route === '#/stories' ? <CustomerStories />
    : route === '#/blog' ? <Blog />
    : route === '#/certs' ? <Certificates />
    : route === '#/partners' ? <Partners />
    : route === '#/catalog' ? <Catalog />
    : route === '#/privacy' ? <Privacy />
    : route === '#/terms' ? <Terms />
    : route === '#/about' ? <AboutPage />
    : route === '#/contact' ? <ContactPage />
    : route === '#/' || route === '#/home' ? <HomePage />
    : <NotFound />;

  return (
    <LangContext.Provider value={{ t, lang, setLang }}>
      <Header route={route} />
      <CursorGlow />
      <main key={route}>{page}</main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
      <BackToTop />
    </LangContext.Provider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
