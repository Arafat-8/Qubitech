'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  ShoppingCart,
  Phone,
  MapPin,
  Search,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  AlertTriangle,
  Facebook,
  SlidersHorizontal,
  ChevronRight,
  Star,
  ShieldCheck,
  Truck,
  Menu,
  Heart,
  Share2,
  ShoppingBag,
  ArrowRight,
  Lock,
  Edit2,
  PlusCircle,
  Eye,
  Settings,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Types ---
interface ProductSpec {
  key: string;
  value: string;
  keyBn?: string;
  valueBn?: string;
}

interface Product {
  id: string;
  name: string;
  nameBn?: string;
  category: string;
  categoryBn?: string;
  price: number;
  oldPrice: number;
  originalStock: number;
  stock: number;
  description: string;
  descriptionBn?: string;
  image: string;
  rating: number;
  reviews: number;
  specs: ProductSpec[];
  isHot?: boolean;
  isBestSeller?: boolean;
  brand: string;
  brandBn?: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface OrderDetails {
  customerName: string;
  phone: string;
  address: string;
  notes: string;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  details: OrderDetails;
  status: 'Pending' | 'Approved' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
}

// --- Initial Product Data ---
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'QUBITECH Premium Modular Switchboard (6-Gang)',
    nameBn: 'কিউবিটেক প্রিমিয়াম মডুলার সুইচবোর্ড (৬-গ্যাং)',
    brand: 'QUBITECH',
    brandBn: 'কিউবিটেক',
    category: 'Switchboards',
    price: 1250,
    oldPrice: 1500,
    originalStock: 15,
    stock: 12,
    description: 'High-end 6-gang modular switchboard featuring a tempered black-glass scratchproof faceplate, fire-resistant polycarbonate frame, and satisfying mechanical feedback switches.',
    descriptionBn: 'টেম্পার্ড ব্ল্যাক-গ্লাস স্ক্র্যাচপ্রুফ ফেসপ্লেট, ফায়ার-রেসিস্ট্যান্ট পলিকার্বোনেট ফ্রেম এবং চমৎকার মেকানিক্যাল ফিডব্যাক সমৃদ্ধ প্রিমিয়াম ৬-গ্যাং মডুলার সুইচবোর্ড।',
    image: 'https://picsum.photos/seed/switchboard/600/450',
    rating: 4.8,
    reviews: 142,
    specs: [
      { key: 'Voltage', value: '220-250V AC', keyBn: 'ভোল্টেজ', valueBn: '২২০-২৫০ ভোল্ট এসি' },
      { key: 'Load capacity', value: '16A Heavy-Duty', keyBn: 'লোড ক্ষমতা', valueBn: '১৬এ হেভি-ডিউটি' },
      { key: 'Material', value: 'Tempered Glass & PC', keyBn: 'উপাদান', valueBn: 'টেম্পার্ড গ্লাস এবং পিসি' }
    ],
    isHot: true,
    isBestSeller: true
  },
  {
    id: 'p2',
    name: 'SuperBright 12W Smart LED Bulb (Adjustable White)',
    nameBn: 'সুপারব্রাইট ১২ওয়াট স্মার্ট এলইডি বাল্ব (অ্যাডজাস্টেবল হোয়াইট)',
    brand: 'QUBITECH Smart',
    brandBn: 'কিউবিটেক স্মার্ট',
    category: 'LED Lighting',
    price: 380,
    oldPrice: 480,
    originalStock: 45,
    stock: 38,
    description: 'Eco-friendly, energy-saving smart LED light bulb with full dimming capabilities, low heat dissipation, and universal B22 / E27 aluminum socket mounts.',
    descriptionBn: 'পরিবেশবান্ধব এবং বিদ্যুৎ সাশ্রয়ী স্মার্ট এলইডি লাইট বাল্ব যা সম্পূর্ণ ডিমার সুবিধা, কম তাপ উৎপাদন এবং ইউনিভার্সাল B22 / E27 অ্যালুমিনিয়াম সকেট মাউন্ট যুক্ত।',
    image: 'https://picsum.photos/seed/bulbgreen/600/450',
    rating: 4.6,
    reviews: 284,
    specs: [
      { key: 'Wattage', value: '12W', keyBn: 'ওয়াটেজ', valueBn: '১২ ওয়াট' },
      { key: 'Luminous Flux', value: '1200 Lumens', keyBn: 'লুমিনাস ফ্লাক্স', valueBn: '১২০০ লুমেন' }
    ]
  },
  {
    id: 'p3',
    name: 'Q-Shield Double Insulated Pure Copper Cable (100M Coil)',
    nameBn: 'কিউ-শিল্ড ডাবল ইনসুলেটেড পিওর কপার কেবল (১০০ মিটার কয়েল)',
    brand: 'Q-Shield',
    brandBn: 'কিউ-শিল্ড',
    category: 'Cables & Wires',
    price: 3450,
    oldPrice: 4200,
    originalStock: 10,
    stock: 6,
    description: 'Highly conductive 100% refined red copper coils with dual-layer specialized PVC insulation to guard against current leakages and electrical faults.',
    descriptionBn: 'কারেন্ট লিকেজ এবং বৈদ্যুতিক দুর্ঘটনা থেকে সুরক্ষার জন্য ডাবল লেয়ার বিশিষ্ট বিশেষায়িত পিভিসি ইনসুলেশন সহ ১০০% পরিশোধিত লাল তামার কয়েল।',
    image: 'https://picsum.photos/seed/copperwire/600/450',
    rating: 4.9,
    reviews: 95,
    specs: [
      { key: 'Length', value: '100 Meter Coil', keyBn: 'দৈর্ঘ্য', valueBn: '১০০ মিটার কয়েল' },
      { key: 'Thickness', value: '1.5rm Single Core', keyBn: 'পুরুত্ব', valueBn: '১.৫ আরএম সিঙ্গেল কোর' }
    ],
    isHot: true,
    isBestSeller: true
  },
  {
    id: 'p4',
    name: 'Cyclone-V High Speed Aerodynamic Ceiling Fan (56")',
    nameBn: 'সাইক্লোন-ভি হাই স্পিড অ্যারোডাইনামিক সিলিং ফ্যান (৫৬")',
    brand: 'QUBITECH Air',
    brandBn: 'কিউবিটেক এয়ার',
    category: 'Fans & Cooling',
    price: 4200,
    oldPrice: 4950,
    originalStock: 8,
    stock: 3,
    description: 'Aerodynamic heavy-duty ceiling fan with powder-coated rustproof aluminum blades. Driven by a double ball-bearing pure silicon-steel copper motor.',
    descriptionBn: 'পাউডার-কোটেড মরিচারোধক অ্যালুমিনিয়াম ব্লেড সহ অ্যারোডাইনামিক হেভি-ডিউটি সিলিং ফ্যান। এটি একটি ডাবল বল-বেয়ারিং খাঁটি সিলিকন-স্টিল কপার মোটর দ্বারা চালিত।',
    image: 'https://picsum.photos/seed/ceilingfan/600/450',
    rating: 4.7,
    reviews: 118,
    specs: [
      { key: 'Sweep Size', value: '1400 mm', keyBn: 'সুইপ সাইজ', valueBn: '১৪০০ মিমি' },
      { key: 'Power Usage', value: '70W', keyBn: 'বিদ্যুৎ ব্যবহার', valueBn: '৭০ ওয়াট' }
    ]
  },
  {
    id: 'p5',
    name: 'Q-Guard 1.5KVA Smart Surge & Voltage Stabilizer',
    nameBn: 'কিউ-গার্ড ১.৫কেভিএ স্মার্ট সার্জ ও ভোল্টেজ স্ট্যাবিলাইজার',
    brand: 'Q-Guard',
    brandBn: 'কিউ-গার্ড',
    category: 'Power Stabilizers',
    price: 8800,
    oldPrice: 10500,
    originalStock: 6,
    stock: 4,
    description: 'Automatic high-accuracy stabilizer equipped with dual digital LED display meters. Keeps refrigerators, LEDs, and computing devices safe from grid voltage swings.',
    descriptionBn: 'ডুয়াল ডিজিটাল এলইডি ডিসপ্লে মিটার সহ অটোমেটিক হাই-অ্যাকুরেসি স্ট্যাবিলাইজার। এটি রেফ্রিজারেটর, এলইডি এবং কম্পিউটার ডিভাইসগুলোকে গ্রিড ভোল্টেজের ওঠানামা থেকে নিরাপদ রাখে।',
    image: 'https://picsum.photos/seed/stabilizer/600/450',
    rating: 4.9,
    reviews: 73,
    specs: [
      { key: 'Capacity', value: '1.5 KVA', keyBn: 'ক্ষমতা', valueBn: '১.৫ কেভিএ' },
      { key: 'Input Limits', value: '130V to 260V AC', keyBn: 'ইনপুট সীমা', valueBn: '১৩০ভি থেকে ২৬০ভি এসি' }
    ],
    isHot: true,
    isBestSeller: true
  }
];

// --- QUBITECH Brand SVG Logo Components ---
function QubitechIcon({ className = "h-10 w-10", light = true }: { className?: string, light?: boolean }) {
  const strokeColor = light ? "#ffffff" : "#1a202c";
  const accentColor = "#f57224"; // The Qubitech brand orange
  
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main Q Circle body with stylized cutouts */}
      <path 
        d="M 50,15 C 30.7,15 15,30.7 15,50 C 15,59.3 18.7,67.8 24.7,74 L 32,66 C 28.3,61.8 26,56.2 26,50 C 26,36.7 36.7,26 50,26 C 63.3,26 74,36.7 74,50 C 74,56.2 71.7,61.8 68,66 C 65.5,63.5 59.5,57.5 55,53 L 44,42 L 58,42 L 76.5,60.5 C 81.3,51.8 81.3,37.2 74,29 C 68,22 59,15 50,15 Z" 
        fill={strokeColor} 
      />
      
      {/* Dynamic Tail wedge of the Q */}
      <path 
        d="M 44,42 L 76,74 L 64,86 L 36,54 Z" 
        fill={strokeColor} 
      />
      
      {/* Circuit lines on the left side of the Q */}
      {/* Node 1: Top left branch */}
      <path d="M 33,35 L 29,31 L 29,23" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="29" cy="21" r="3" fill={accentColor} />
      
      {/* Node 2: Middle top branch */}
      <path d="M 27,41 L 21,35" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="19" cy="33" r="3" fill={accentColor} />

      {/* Node 3: Middle bottom branch */}
      <path d="M 24,47 L 17,40" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="15" cy="38" r="3" fill={accentColor} />
      
      {/* Node 4: Bottom left branch */}
      <path d="M 28,58 L 22,58 L 18,54" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="52" r="3" fill={accentColor} />
      
      {/* Node 5: Inner loop connector */}
      <path d="M 42,48 L 38,52 L 30,52" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
      <circle cx="28" cy="52" r="2.5" fill={accentColor} />
    </svg>
  );
}

function QubitechBrandLogo({ className = "", light = true, showTagline = true }: { className?: string; light?: boolean; showTagline?: boolean }) {
  const textColor = light ? "text-white" : "text-slate-900";
  const taglineColor = light ? "text-slate-400" : "text-slate-500";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <QubitechIcon className="h-10 w-10 shrink-0" light={light} />
      <div className="leading-none">
        <span className={cn("font-display text-2xl font-black tracking-tight block leading-none", textColor)}>
          QUBITECH
        </span>
        {showTagline && (
          <span className={cn("text-[10px] uppercase tracking-widest font-extrabold text-[#f57224] font-mono block mt-1.5", taglineColor)}>
            Tech Reimagined
          </span>
        )}
      </div>
    </div>
  );
}

const CATEGORY_TRANSLATIONS: Record<string, string> = {
  'All': 'সব ক্যাটাগরি',
  'Switchboards': 'সুইচবোর্ড',
  'LED Lighting': 'এলইডি লাইটিং',
  'Cables & Wires': 'তার এবং ক্যাবল',
  'Fans & Cooling': 'ফ্যান এবং কুলিং',
  'Power Stabilizers': 'পাওয়ার স্ট্যাবিলাইজার',
  'Uncategorized': 'শ্রেণীবিহীন'
};

const UI_TRANSLATIONS = {
  en: {
    title: 'QUBITECH - Tech Reimagined',
    searchPlaceholder: 'Search products by name or brand...',
    allCategories: 'All Categories',
    cart: 'Shopping Cart',
    cartEmpty: 'Your shopping cart is empty.',
    checkout: 'Checkout Details',
    customerName: 'Customer Name',
    customerNamePlaceholder: 'e.g. Arafat Hossain',
    phone: 'Contact Phone Number',
    phonePlaceholder: 'e.g. 01871234083',
    address: 'Delivery Address (Kurigram)',
    addressPlaceholder: 'e.g. College Road, Kurigram Sadar',
    notes: 'Special Delivery Instructions / Notes',
    notesPlaceholder: 'e.g. Call before delivery, deliver in afternoon...',
    placeOrder: 'Confirm Order (Cash on Delivery)',
    orderSuccess: 'Order Placed Successfully!',
    invoice: 'Invoice',
    backToShop: 'Back to Shop',
    hotBadge: 'HOT',
    bestSellerBadge: 'BESTSELLER',
    addToCart: 'Add to Cart',
    outOfStock: 'Out of Stock',
    onlyLeft: 'Only {count} units left!',
    inStock: 'In Stock',
    warrantyTitle: 'QUBITECH Official Warranty & Dispatch Guarantee',
    warrantyDesc: 'Every single modular board, circuit protective breaker, and copper coil is manually inspected by our Sadar Dispatch team. We issue a physical 1-year product warranty receipt and dispatch via local courier within 24 hours of confirmation.',
    directPhoneLine: 'Direct Phone Line',
    whatsappDesk: 'WhatsApp Desk',
    facebookPage: 'Facebook Page',
    adminPanel: 'Admin Panel',
    adminLoginTitle: 'QUBITECH Admin Workspace Access',
    adminPasswordLabel: 'Enter Security Password',
    adminLoginButton: 'Authenticate',
    adminProductsTab: 'Manage Products',
    adminCategoriesTab: 'Manage Categories',
    adminOrdersTab: 'Manage Orders',
    addProductButton: 'Create New Product Entry',
    editProductTitle: 'Edit Product details',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    logout: 'Logout',
    price: 'Price',
    stock: 'Stock',
    specs: 'Specifications',
    category: 'Category',
    brand: 'Brand',
    actions: 'Actions',
    orderId: 'Order ID',
    customer: 'Customer',
    itemsCount: 'Items',
    totalPrice: 'Total Price',
    status: 'Status',
    date: 'Date',
    noOrders: 'No orders placed yet.',
    currencySymbol: '৳',
    whatsappSupport: 'WhatsApp Support',
    sadarSupport: 'Sadar Dispatch Support',
    allRightsReserved: '© 2026 QUBITECH Electronics Hub. All Rights Reserved.'
  },
  bn: {
    title: 'কিউবিটেক - প্রযুক্তি নতুনরূপে',
    searchPlaceholder: 'পণ্য বা ব্র্যান্ডের নাম দিয়ে খুঁজুন...',
    allCategories: 'সব ক্যাটাগরি',
    cart: 'শপিং কার্ট',
    cartEmpty: 'আপনার শপিং কার্ট খালি আছে।',
    checkout: 'চেকআউট বিবরণ',
    customerName: 'গ্রাহকের নাম',
    customerNamePlaceholder: 'যেমন: আরাফাত হোসেন',
    phone: 'যোগাযোগের ফোন নম্বর',
    phonePlaceholder: 'যেমন: 01871234083',
    address: 'ডেলিভারি ঠিকানা (কুড়িগ্রাম)',
    addressPlaceholder: 'যেমন: কলেজ রোড, কুড়িগ্রাম সদর',
    notes: 'বিশেষ ডেলিভারি নির্দেশনাবলী / নোট',
    notesPlaceholder: 'যেমন: ডেলিভারির আগে কল করুন, বিকেলে ডেলিভারি দিন...',
    placeOrder: 'অর্ডার নিশ্চিত করুন (ক্যাশ অন ডেলিভারি)',
    orderSuccess: 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!',
    invoice: 'ইনভয়েস',
    backToShop: 'দোকানে ফিরে যান',
    hotBadge: 'গরম অফার',
    bestSellerBadge: 'সেরা বিক্রেতা',
    addToCart: 'কার্টে যোগ করুন',
    outOfStock: 'স্টক শেষ',
    onlyLeft: 'মাত্র {count} টি পণ্য বাকি আছে!',
    inStock: 'স্টকে আছে',
    warrantyTitle: 'কিউবিটেক অফিসিয়াল ওয়ারেন্টি ও ডিসপ্যাচ গ্যারান্টি',
    warrantyDesc: 'প্রতিটি মডুলার বোর্ড, সার্কিট ব্রেকার এবং কপার কয়েল আমাদের সদর ডিসপ্যাচ টিম দ্বারা স্বয়ংক্রিয়ভাবে ও ম্যানুয়ালি পরীক্ষা করা হয়। আমরা ১ বছরের পণ্য ওয়ারেন্টি রশিদ প্রদান করি এবং নিশ্চিতকরণের ২৪ ঘণ্টার মধ্যে স্থানীয় কুরিয়ারের মাধ্যমে পাঠাই।',
    directPhoneLine: 'সরাসরি ফোন লাইন',
    whatsappDesk: 'হোয়াটসঅ্যাপ ডেস্ক',
    facebookPage: 'ফেসবুক পেজ',
    adminPanel: 'অ্যাডমিন প্যানেল',
    adminLoginTitle: 'কিউবিটেক অ্যাডমিন ওয়ার্কস্পেস অ্যাক্সেস',
    adminPasswordLabel: 'নিরাপত্তা পাসওয়ার্ড দিন',
    adminLoginButton: 'প্রবেশ করুন',
    adminProductsTab: 'পণ্য ব্যবস্থাপনা',
    adminCategoriesTab: 'ক্যাটাগরি ব্যবস্থাপনা',
    adminOrdersTab: 'অর্ডার ব্যবস্থাপনা',
    addProductButton: 'নতুন পণ্য যোগ করুন',
    editProductTitle: 'পণ্য বিবরণ সম্পাদনা করুন',
    saveChanges: 'পরিবর্তন সংরক্ষণ করুন',
    cancel: 'বাতিল করুন',
    logout: 'লগআউট',
    price: 'মূল্য',
    stock: 'স্টক',
    specs: 'স্পেসিফিকেশন',
    category: 'ক্যাটাগরি',
    brand: 'ব্র্যান্ড',
    actions: 'পদক্ষেপ',
    orderId: 'অর্ডার আইডি',
    customer: 'গ্রাহক',
    itemsCount: 'পণ্য সংখ্যা',
    totalPrice: 'মোট মূল্য',
    status: 'অবস্থা',
    date: 'তারিখ',
    noOrders: 'এখনও কোনো অর্ডার করা হয়নি।',
    currencySymbol: '৳',
    whatsappSupport: 'হোয়াটসঅ্যাপ সাপোর্ট',
    sadarSupport: 'সদর ডিসপ্যাচ সাপোর্ট',
    allRightsReserved: '© ২০২৬ কিউবিটেক ইলেকট্রনিক্স হাব। সর্বস্বত্ব সংরক্ষিত।'
  }
};

const BANNER_SLIDES = [
  {
    id: 1,
    badge: 'QUBITECH SPECIAL',
    badgeBn: 'কিউবিটেক স্পেশাল',
    title: 'Up to 30% Off on Premium Switches',
    titleBn: 'প্রিমিয়াম সুইচবোর্ডে ৩০% পর্যন্ত ছাড়',
    subtitle: 'Free cash on delivery inside Kurigram Sadar. Durable premium solutions.',
    subtitleBn: 'কুড়িগ্রাম সদরে একদম ফ্রি ক্যাশ অন ডেলিভারি। দীর্ঘস্থায়ী প্রিমিয়াম পণ্য।',
    highlight: 'Code: QUBITECH30',
    highlightBn: 'কোড: QUBITECH30',
    cta: 'Shop Switches Now',
    ctaBn: 'সুইচবোর্ড কিনুন',
    color: 'from-orange-600 via-rose-600 to-amber-700',
    image: 'https://picsum.photos/seed/banner1/900/400'
  },
  {
    id: 2,
    badge: 'HEAVY POWER EXCLUSIVE',
    badgeBn: 'হেভি পাওয়ার এক্সক্লুসিভ',
    title: 'Q-Shield Double Insulated Copper Cables',
    titleBn: 'কিউ-শিল্ড ডাবল ইনসুলেটেড কপার কেবলস',
    subtitle: '100% fire-resistant certified copper wire coils. Protect your household and business with BSTI-approved standards.',
    subtitleBn: '১০০% অগ্নি-প্রতিরোধী কপার তারের কয়েল। আপনার বাড়ি এবং ব্যবসাকে সুরক্ষিত রাখুন উন্নত স্ট্যান্ডার্ডের সাথে।',
    highlight: '5 Years Replacement Warranty',
    highlightBn: '৫ বছরের রিপ্লেসমেন্ট ওয়ারেন্টি',
    cta: 'Order Heavy Duty Coils',
    ctaBn: 'তার ও ক্যাবল অর্ডার করুন',
    color: 'from-teal-800 via-slate-950 to-indigo-950',
    image: 'https://picsum.photos/seed/banner2/900/400'
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'QBT-738291',
    date: '2026-06-27T10:15:30.000Z',
    details: {
      customerName: 'আরাফাত রহমান',
      phone: '01871234083',
      address: 'কুড়িগ্রাম সদর, কুড়িগ্রাম',
      notes: 'দয়া করে বিকালের দিকে ডেলিভারি দিন।'
    },
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        quantity: 1
      }
    ],
    total: 1250,
    status: 'Pending'
  },
  {
    id: 'QBT-492810',
    date: '2026-06-26T14:22:10.000Z',
    details: {
      customerName: 'Sadekul Islam',
      phone: '01712345678',
      address: 'College Road, Kurigram Sadar',
      notes: 'Urgent delivery request.'
    },
    items: [
      {
        product: INITIAL_PRODUCTS[1],
        quantity: 2
      },
      {
        product: INITIAL_PRODUCTS[2],
        quantity: 1
      }
    ],
    total: 4210,
    status: 'Delivered'
  }
];

export default function Home() {
  // --- States ---
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  
  // Shopping Cart States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderForm, setOrderForm] = useState<OrderDetails>({
    customerName: '',
    phone: '',
    address: 'Kurigram sadar, Kurigram',
    notes: ''
  });
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [lastOrderInvoice, setLastOrderInvoice] = useState<{
    id: string;
    items: CartItem[];
    total: number;
    details: OrderDetails;
  } | null>(null);

  // Active Promo Banner Slide
  const [currentSlide, setCurrentSlide] = useState(0);

  // Admin Panel States
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminError, setAdminError] = useState('');

  // Admin CRUD Product States
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // --- Dynamic Category States & Handlers ---
  const [categories, setCategories] = useState<string[]>(['Switchboards', 'LED Lighting', 'Cables & Wires', 'Fans & Cooling', 'Power Stabilizers']);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryIndex, setEditingCategoryIndex] = useState<number | null>(null);
  const [editingCategoryValue, setEditingCategoryValue] = useState('');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [adminTab, setAdminTab] = useState<'products' | 'categories' | 'orders'>('products');

  // --- LocalStorage Synchronization ---
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const timer = setTimeout(() => {
        const savedProducts = localStorage.getItem('qubitech-products');
        if (savedProducts) {
          try { setProducts(JSON.parse(savedProducts)); } catch (e) { console.error(e); }
        }
        const savedCategories = localStorage.getItem('qubitech-categories');
        if (savedCategories) {
          try { setCategories(JSON.parse(savedCategories)); } catch (e) { console.error(e); }
        }
        const savedOrders = localStorage.getItem('qubitech-orders');
        if (savedOrders) {
          try { setOrders(JSON.parse(savedOrders)); } catch (e) { console.error(e); }
        }
        
        const savedLang = localStorage.getItem('qubitech-lang');
        if (savedLang === 'en' || savedLang === 'bn') {
          setLang(savedLang);
        } else {
          const browserLang = navigator.language || '';
          if (browserLang.toLowerCase().includes('bn') || browserLang.toLowerCase().includes('bd')) {
            setLang('bn');
          } else {
            setLang('bn'); // Default to Bangla as per instructions
          }
        }
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('qubitech-products', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('qubitech-categories', JSON.stringify(categories));
    }
  }, [categories]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('qubitech-orders', JSON.stringify(orders));
    }
  }, [orders]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('qubitech-lang', lang);
    }
  }, [lang]);

  // translation helper function
  const t = (key: keyof typeof UI_TRANSLATIONS.en) => {
    return UI_TRANSLATIONS[lang][key] || UI_TRANSLATIONS.en[key];
  };

  const getProductField = (product: Product, field: 'name' | 'description' | 'brand') => {
    if (lang === 'bn') {
      if (field === 'name') return product.nameBn || product.name;
      if (field === 'description') return product.descriptionBn || product.description;
      if (field === 'brand') return product.brandBn || product.brand;
    }
    return product[field];
  };

  const getSpecField = (spec: ProductSpec, field: 'key' | 'value') => {
    if (lang === 'bn') {
      if (field === 'key') return spec.keyBn || spec.key;
      if (field === 'value') return spec.valueBn || spec.value;
    }
    return spec[field];
  };

  const getCategoryName = (cat: string) => {
    if (lang === 'en') return cat;
    return CATEGORY_TRANSLATIONS[cat] || cat;
  };

  const allCategories = useMemo(() => {
    const uniqueFromProducts = Array.from(new Set(products.map(p => p.category)));
    const list = [...categories];
    uniqueFromProducts.forEach(cat => {
      if (!list.includes(cat) && cat !== 'Uncategorized') {
        list.push(cat);
      }
    });
    if (uniqueFromProducts.includes('Uncategorized') && !list.includes('Uncategorized')) {
      list.push('Uncategorized');
    }
    return list;
  }, [categories, products]);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    if (categories.some(cat => cat.toLowerCase() === trimmed.toLowerCase()) || trimmed.toLowerCase() === 'all' || trimmed.toLowerCase() === 'uncategorized') {
      alert("This category name is already reserved or exists.");
      return;
    }
    setCategories(prev => [...prev, trimmed]);
    setNewCategoryName('');
  };

  const handleRenameCategory = (index: number, oldValue: string, newValue: string) => {
    const trimmedNew = newValue.trim();
    if (!trimmedNew || trimmedNew === oldValue) {
      setEditingCategoryIndex(null);
      return;
    }
    if (categories.some((cat, i) => i !== index && cat.toLowerCase() === trimmedNew.toLowerCase()) || trimmedNew.toLowerCase() === 'all' || trimmedNew.toLowerCase() === 'uncategorized') {
      alert("Category name already reserved or exists.");
      return;
    }
    setCategories(prev => prev.map((cat, i) => i === index ? trimmedNew : cat));
    setProducts(prev => prev.map(p => p.category === oldValue ? { ...p, category: trimmedNew } : p));
    if (selectedCategory === oldValue) {
      setSelectedCategory(trimmedNew);
    }
    setEditingCategoryIndex(null);
    setEditingCategoryValue('');
  };

  const handleDeleteCategory = (index: number, catValue: string) => {
    if (categories.length <= 1) {
      alert("You must have at least one category remaining.");
      return;
    }
    if (confirm(`Are you sure you want to delete the category "${catValue}"? Existing products in this category will be updated to "Uncategorized".`)) {
      setCategories(prev => prev.filter((_, i) => i !== index));
      setProducts(prev => prev.map(p => p.category === catValue ? { ...p, category: 'Uncategorized' } : p));
      if (selectedCategory === catValue) {
        setSelectedCategory('All');
      }
    }
  };

  const [ordersSearch, setOrdersSearch] = useState('');

  const filteredOrders = useMemo(() => {
    const query = ordersSearch.trim().toLowerCase();
    if (!query) return orders;
    return orders.filter(o => 
      o.id.toLowerCase().includes(query) ||
      o.details.customerName.toLowerCase().includes(query) ||
      o.details.phone.includes(query) ||
      o.details.address.toLowerCase().includes(query)
    );
  }, [orders, ordersSearch]);

  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm(`Are you sure you want to delete order ${orderId}? This cannot be undone.`)) {
      setOrders(prev => prev.filter(o => o.id !== orderId));
    }
  };
  
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    brand: 'QUBITECH',
    category: 'Switchboards',
    price: 0,
    oldPrice: 0,
    stock: 10,
    description: '',
    image: 'https://picsum.photos/seed/elec/600/450',
    isHot: false,
    isBestSeller: false,
    specKey1: 'Voltage',
    specValue1: '220V',
    specKey2: 'Warranty',
    specValue2: '1 Year'
  });

  // --- Actions ---
  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          alert(`Warehouse Limit: Only ${product.stock} units are currently available in the Kurigram Sadar warehouse!`);
          return prevCart;
        }
        return prevCart.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });

    setIsCartOpen(true); // Open sidebar drawer on add
  };

  const updateCartQty = (productId: string, delta: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          if (newQty > product.stock) {
            alert(`Warehouse Limit: Only ${product.stock} units are left in stock!`);
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  // Submit checkout order
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Check stock final verification
    let stockViolation = false;
    cart.forEach(item => {
      const currentProd = products.find(p => p.id === item.product.id);
      if (!currentProd || currentProd.stock < item.quantity) {
        stockViolation = true;
        alert(`Stock mismatch: '${item.product.name}' only has ${currentProd?.stock || 0} units left.`);
      }
    });

    if (stockViolation) return;

    // Deduct stock permanently
    setProducts(prevProducts =>
      prevProducts.map(p => {
        const cartItem = cart.find(item => item.product.id === p.id);
        return cartItem ? { ...p, stock: Math.max(0, p.stock - cartItem.quantity) } : p;
      })
    );

    const orderId = `QBT-${Math.floor(200000 + Math.random() * 799999)}`;
    const totalCost = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const newInvoice = {
      id: orderId,
      items: [...cart],
      total: totalCost,
      details: { ...orderForm }
    };

    const newOrder: Order = {
      id: orderId,
      items: [...cart],
      total: totalCost,
      details: { ...orderForm },
      status: 'Pending',
      date: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    setLastOrderInvoice(newInvoice);
    setIsCheckoutSuccess(true);
    setCart([]); // Clear cart
  };

  // --- Admin Core Logic ---
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'Qubitech.a.m.99') {
      setIsAdminAuthenticated(true);
      setAdminError('');
    } else {
      setAdminError('Invalid password. Please try again.');
    }
  };

  const handleLogoutAdmin = () => {
    setIsAdminAuthenticated(false);
    setAdminPassword('');
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `p-${Date.now()}`;
    const productToAdd: Product = {
      id: newId,
      name: newProductForm.name,
      brand: newProductForm.brand,
      category: newProductForm.category,
      price: Number(newProductForm.price) || 0,
      oldPrice: Number(newProductForm.oldPrice) || Number(newProductForm.price) || 0,
      originalStock: Number(newProductForm.stock) || 0,
      stock: Number(newProductForm.stock) || 0,
      description: newProductForm.description || 'Premium electric product.',
      image: newProductForm.image || 'https://picsum.photos/seed/elec/600/450',
      rating: 4.5,
      reviews: 1,
      specs: [
        { key: newProductForm.specKey1, value: newProductForm.specValue1 },
        { key: newProductForm.specKey2, value: newProductForm.specValue2 }
      ],
      isHot: newProductForm.isHot,
      isBestSeller: newProductForm.isBestSeller
    };

    setProducts(prev => [productToAdd, ...prev]);
    setShowAddForm(false);
    setNewProductForm({
      name: '',
      brand: 'QUBITECH',
      category: 'Switchboards',
      price: 0,
      oldPrice: 0,
      stock: 10,
      description: '',
      image: 'https://picsum.photos/seed/elec/600/450',
      isHot: false,
      isBestSeller: false,
      specKey1: 'Voltage',
      specValue1: '220V',
      specKey2: 'Warranty',
      specValue2: '1 Year'
    });
  };

  const handleEditProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    setProducts(prev =>
      prev.map(p => (p.id === editingProduct.id ? editingProduct : p))
    );
    setEditingProduct(null);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you sure you want to completely delete this product from the inventory?')) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      setCart(prev => prev.filter(item => item.product.id !== productId));
    }
  };

  const handleAdminRestock = (productId: string, amount: number) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const newStock = Math.max(0, p.stock + amount);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );
  };

  // --- Computations / Filters ---
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim() !== '') {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const totalCartCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const totalCartPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f4f4f6] text-slate-800 antialiased selection:bg-[#f57224] selection:text-white">
      
      {/* --- Top Utility Strip (Amazon & Daraz standard) --- */}
      <div className="bg-[#131921] text-slate-300 text-[11px] py-1.5 px-4 md:px-8 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-4">
          <span className="text-[#f57224] font-extrabold tracking-wider flex items-center gap-1">
            QUBITECH ELECTRIC CO. RETAIL DESK
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:flex items-center gap-1 text-slate-200">
            <MapPin className="h-3 w-3 text-amber-500" />
            Office: <strong className="text-slate-100 font-bold ml-1">Kurigram Sadar, Kurigram</strong>
          </span>
        </div>
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-800 rounded px-1.5 py-0.5 border border-slate-700 shrink-0">
            <button
              onClick={() => setLang('bn')}
              className={cn(
                "px-1.5 py-0.5 rounded text-[9px] font-extrabold transition-all cursor-pointer",
                lang === 'bn' ? "bg-[#f57224] text-white font-bold" : "text-slate-400 hover:text-slate-200"
              )}
            >
              বাংলা
            </button>
            <button
              onClick={() => setLang('en')}
              className={cn(
                "px-1.5 py-0.5 rounded text-[9px] font-extrabold transition-all cursor-pointer",
                lang === 'en' ? "bg-[#f57224] text-white font-bold" : "text-slate-400 hover:text-slate-200"
              )}
            >
              EN
            </button>
          </div>

          <a
            href="https://www.facebook.com/profile.php?id=61579548133847"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1"
          >
            <Facebook className="h-3 w-3 text-[#1877F2]" /> Facebook
          </a>
          <span className="text-slate-500">|</span>
          <a
            href="https://wa.me/8801871234083?text=Hello%20QUBITECH"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-emerald-400"
          >
            <Phone className="h-3 w-3" /> 01871-234083
          </a>
        </div>
      </div>

      {/* --- Header / Navigation Bar --- */}
      <header className="bg-[#1a202c] text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-[1400px] mx-auto px-4 py-3 flex flex-col lg:flex-row items-center gap-3 lg:gap-5">
          
          {/* Logo Section */}
          <div className="flex items-center justify-between w-full lg:w-auto gap-4">
            <div className="flex items-center gap-2 shrink-0">
              <QubitechBrandLogo light={true} showTagline={true} />
            </div>

            {/* deliver to widget */}
            <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-slate-700">
              <MapPin className="h-4.5 w-4.5 text-[#f57224]" />
              <div className="text-[11px] leading-tight">
                <span className="text-slate-400 block text-[10px]">{lang === 'bn' ? 'ডেলিভারি ঠিকানা' : 'Deliver to'}</span>
                <span className="text-slate-100 font-bold block">{lang === 'bn' ? 'কুড়িগ্রাম' : 'Kurigram'}</span>
              </div>
            </div>

            {/* Mobile Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="lg:hidden relative p-2 bg-[#f57224] hover:bg-orange-600 text-white rounded transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#ff4d4f] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>

          {/* Search Box */}
          <div className="flex flex-1 w-full relative">
            <div className="flex w-full rounded overflow-hidden shadow-sm border border-slate-700 focus-within:ring-2 focus-within:ring-[#f57224]">
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-800 text-slate-200 px-3 py-2.5 text-xs font-semibold hover:bg-slate-700 cursor-pointer border-r border-slate-700 focus:outline-none max-w-[150px] hidden md:block"
              >
                <option value="All">{t('allCategories')}</option>
                {allCategories.map(cat => (
                  <option key={cat} value={cat}>{getCategoryName(cat)}</option>
                ))}
              </select>

              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-white text-slate-900 py-2.5 px-4 text-sm focus:outline-none placeholder-slate-400 font-medium"
              />

              <button
                type="button"
                className="bg-[#f57224] hover:bg-orange-600 text-white px-5 transition-colors flex items-center justify-center shrink-0"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right menu items */}
          <div className="hidden lg:flex items-center gap-6 shrink-0 text-xs">
            <div className="leading-tight">
              <span className="text-slate-400 block text-[10px]">{lang === 'bn' ? 'ডেসপ্যাচ হাব' : 'Location Desk'}</span>
              <span className="text-slate-100 font-bold block">{lang === 'bn' ? 'কুড়িগ্রাম সদর' : 'Kurigram Sadar'}</span>
            </div>

            <div className="leading-tight">
              <span className="text-slate-400 block text-[10px]">{lang === 'bn' ? 'পেমেন্ট মোড' : 'Payment Mode'}</span>
              <span className="text-[#f57224] font-bold block">{lang === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery'}</span>
            </div>

            {/* Mega Shopping Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 text-slate-100 hover:text-[#f57224] transition-all relative group cursor-pointer"
            >
              <div className="relative">
                <ShoppingCart className="h-7 w-7 text-white" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#f57224] text-white text-[11px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-[#1a202c]">
                    {totalCartCount}
                  </span>
                )}
              </div>
              <div className="text-left leading-tight hidden xl:block">
                <span className="text-slate-400 text-[10px] block">{t('cart')}</span>
                <span className="text-white font-black text-xs block">
                  ৳{totalCartPrice.toLocaleString()}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Sub Navigation Bar */}
        <div className="bg-[#232f3e] text-slate-200 py-2 px-4 md:px-8 flex justify-between items-center text-xs border-t border-slate-700/50">
          <div className="flex items-center gap-5 overflow-x-auto scrollbar-none">
            <button className="flex items-center gap-1 font-bold text-white hover:text-[#f57224]">
              <Menu className="h-4 w-4" /> {lang === 'bn' ? 'সব বিভাগ' : 'All'}
            </button>
            <a href="#catalog" className="hover:text-[#f57224] transition-colors whitespace-nowrap">
              {lang === 'bn' ? 'সকল পণ্যের তালিকা' : 'All Products Catalog'}
            </a>
            <a href="#benefits" className="hover:text-white transition-colors whitespace-nowrap">
              {lang === 'bn' ? 'নিরাপত্তা স্ট্যান্ডার্ড' : 'Our Safety Standards'}
            </a>
            <a href="#contact-info" className="hover:text-white transition-colors whitespace-nowrap">
              Store Location
            </a>
            {isAdminAuthenticated && (
              <span className="bg-emerald-600 text-white font-bold px-2 py-0.5 rounded text-[10px] tracking-wide animate-pulse">
                ADMIN ENGAGED
              </span>
            )}
          </div>
          <div className="hidden md:block">
            <span className="text-slate-300 font-bold font-mono text-[11px]">
              {lang === 'bn' ? 'সদর ডিসপ্যাচ সাপোর্ট' : 'Sadar Dispatch Support'}: 01871-234083
            </span>
          </div>
        </div>
      </header>

      {/* --- Promotional Carousel Banner --- */}
      <section className="relative bg-slate-200 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative h-[250px] sm:h-[300px] md:h-[360px] w-full bg-[#111] overflow-hidden">
            <AnimatePresence mode="wait">
              {BANNER_SLIDES.map((slide, index) => {
                if (index !== currentSlide) return null;
                return (
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className={cn(
                      "absolute inset-0 bg-gradient-to-r text-white p-6 sm:p-12 md:p-16 flex flex-col justify-center",
                      slide.color
                    )}
                  >
                    <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none bg-cover bg-center hidden md:block" style={{ backgroundImage: `url(${slide.image})` }} />
                    <div className="relative max-w-xl space-y-3 z-10">
                      <span className="inline-block bg-amber-500 text-slate-900 font-bold text-[9px] tracking-widest uppercase px-2.5 py-1 rounded">
                        {lang === 'bn' ? slide.badgeBn : slide.badge}
                      </span>
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-black leading-tight">
                        {lang === 'bn' ? slide.titleBn : slide.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-lg">
                        {lang === 'bn' ? slide.subtitleBn : slide.subtitle}
                      </p>
                      
                      <div className="flex items-center gap-3 pt-1">
                        <span className="text-[#f57224] bg-white text-[10px] font-bold px-2 py-1 rounded">
                          {lang === 'bn' ? slide.highlightBn : slide.highlight}
                        </span>
                        <a
                          href="#catalog"
                          className="bg-[#f57224] hover:bg-orange-600 text-white font-bold text-xs px-4 py-2 rounded transition-all shadow flex items-center gap-1"
                        >
                          {lang === 'bn' ? 'অর্ডার করুন' : 'Shop Now'}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Slide Navigation Dots */}
            <div className="absolute bottom-3 left-6 flex gap-2 z-20">
              {BANNER_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all cursor-pointer",
                    currentSlide === idx ? "w-5 bg-[#f57224]" : "w-1.5 bg-white/50"
                  )}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Amazon Classic 4-Box Bento grid --- */}
      <section className="-mt-8 sm:-mt-12 md:-mt-16 relative z-20 max-w-[1400px] w-full mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white p-5 rounded shadow border border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#f57224] border-b border-slate-100 pb-1.5">
                Switchboards
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                Premium glass panel design and 16A heavy load mechanical boards. Secure build quality.
              </p>
              <div className="mt-2.5 h-24 bg-slate-100 rounded overflow-hidden relative">
                <img
                  src="https://picsum.photos/seed/switch/400/250"
                  alt="Switch"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <button
              onClick={() => setSelectedCategory('Switchboards')}
              className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline text-left block cursor-pointer"
            >
              See models
            </button>
          </div>

          <div className="bg-white p-5 rounded shadow border border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#f57224] border-b border-slate-100 pb-1.5">
                Safety Cables
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                Q-Shield double insulated standard pure copper wires for secure domestic installations.
              </p>
              <div className="mt-2.5 h-24 bg-slate-100 rounded overflow-hidden relative">
                <img
                  src="https://picsum.photos/seed/cable/400/250"
                  alt="Cable"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <button
              onClick={() => setSelectedCategory('Cables & Wires')}
              className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline text-left block cursor-pointer"
            >
              Shop copper wiring
            </button>
          </div>

          <div className="bg-white p-5 rounded shadow border border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#f57224] border-b border-slate-100 pb-1.5">
                Local Logistics
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                Fast order dispatches to Kurigram Sadar, Phulbari, and other areas with cash-on-delivery convenience.
              </p>
              <div className="mt-2 bg-orange-50 rounded p-2 border border-orange-100 flex items-center gap-2">
                <Truck className="h-7 w-7 text-[#f57224] shrink-0" />
                <span className="text-[11px] font-bold text-slate-800">
                  Direct town delivery to Kurigram Sadar
                </span>
              </div>
            </div>
            <a
              href="#contact-info"
              className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline text-left block"
            >
              Delivery details
            </a>
          </div>

          <div className="bg-white p-5 rounded shadow border border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#f57224] border-b border-slate-100 pb-1.5">
                Authentic Goods
              </h3>
              <p className="text-xs text-slate-500 mt-2">
                No replicas or low quality parts. All units backed by physical replacement warranty.
              </p>
              <div className="mt-2 bg-slate-900 text-white rounded p-2 flex items-center gap-2">
                <ShieldCheck className="h-7 w-7 text-emerald-400 shrink-0" />
                <span className="text-[11px] font-bold">
                  Up to 5 Years replacements!
                </span>
              </div>
            </div>
            <a
              href="https://wa.me/8801871234083?text=Hello%20QUBITECH,%20I'm%20asking%20about%20the%20electric%20product%20warranties."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline text-left block"
            >
              Contact customer desk
            </a>
          </div>

        </div>
      </section>

      {/* --- Main Product Catalog Grid (Daraz & Amazon responsive layout) --- */}
      <main id="catalog" className="max-w-[1400px] w-full mx-auto px-4 py-8 space-y-6">
        
        {/* Filtering & Sorting bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded shadow border border-slate-200">
          <div>
            <h2 className="font-display font-black text-base text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <span className="h-3 w-3 bg-[#f57224] rounded-sm shrink-0" />
              QUBITECH STORE CATALOG
            </h2>
            <p className="text-xs text-slate-500">
              Select products to add to your order. We support direct Cash-on-Delivery inside Kurigram.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-100 text-slate-800 text-xs font-bold py-1 px-2 rounded border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#f57224] cursor-pointer"
            >
              <option value="default">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {['All', ...allCategories].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-4 py-1.5 rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer",
                selectedCategory === category
                  ? "bg-[#f57224] text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
              )}
            >
              {getCategoryName(category)}
            </button>
          ))}
        </div>

        {/* Product Cards Layout */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded border border-slate-200 p-12 text-center max-w-md mx-auto space-y-4">
            <div className="h-12 w-12 rounded-full bg-orange-50 text-[#f57224] flex items-center justify-center mx-auto">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">
              {lang === 'bn' ? 'অনুসন্ধানের সাথে কোনো পণ্য মেলেনি' : 'No products match your search filters'}
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              {lang === 'bn' 
                ? 'অনুগ্রহ করে অন্য ক্যাটাগরি নির্বাচন করুন বা অনুসন্ধান শব্দটি পরিবর্তন করে কিউবিটেক ইলেকট্রনিক্স আইটেম খুঁজুন।' 
                : 'Try choosing a different category tab or adjusting search keywords to locate electrical items.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="bg-[#f57224] hover:bg-orange-600 text-white text-xs font-bold py-2 px-4 rounded cursor-pointer"
            >
              {lang === 'bn' ? 'সব পণ্য দেখুন' : 'View All Products'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5">
            {filteredProducts.map((product) => {
              const isOutOfStock = product.stock <= 0;
              const isLowStock = product.stock > 0 && product.stock <= 5;
              const discountPercent = product.oldPrice > product.price 
                ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
                : 0;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex flex-col group relative overflow-hidden"
                  id={`product-${product.id}`}
                >
                  {/* Badging */}
                  {product.isHot && (
                    <span className="absolute top-2 left-2 z-10 bg-[#f57224] text-white text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded shadow-sm">
                      {lang === 'bn' ? 'হট অফার' : 'Hot'}
                    </span>
                  )}
                  {product.isBestSeller && !product.isHot && (
                    <span className="absolute top-2 left-2 z-10 bg-amber-500 text-slate-900 text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded shadow-sm">
                      {lang === 'bn' ? 'সেরা বিক্রেতা' : 'Best Seller'}
                    </span>
                  )}

                  {/* Stock Level status bubble */}
                  <div className="absolute top-2 right-2 z-10 text-[8px] font-bold">
                    {isOutOfStock ? (
                      <span className="bg-rose-600 text-white px-1.5 py-0.5 rounded">
                        {lang === 'bn' ? 'স্টক শেষ' : 'Out of Stock'}
                      </span>
                    ) : isLowStock ? (
                      <span className="bg-amber-500 text-white px-1.5 py-0.5 rounded">
                        {lang === 'bn' ? `মাত্র ${product.stock} টি বাকি` : `Only ${product.stock} Left`}
                      </span>
                    ) : (
                      <span className="bg-slate-900/80 text-teal-400 px-1.5 py-0.5 rounded">
                        {lang === 'bn' ? `${product.stock} টি স্টকে` : `${product.stock} In Stock`}
                      </span>
                    )}
                  </div>

                  {/* Product Image Stage */}
                  <div className="h-40 bg-[#f4f4f6] relative overflow-hidden flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Product Details Content */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 font-mono">
                        {getProductField(product, 'brand')}
                      </span>
                      <h3 className="font-semibold text-xs text-slate-900 leading-snug group-hover:text-[#f57224] transition-colors line-clamp-2 min-h-[32px]">
                        {getProductField(product, 'name')}
                      </h3>
                      
                      {/* Rating Stars like Amazon */}
                      <div className="flex items-center gap-1 pt-0.5">
                        <div className="flex items-center text-amber-500">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={cn(
                                "h-3 w-3",
                                idx < Math.floor(product.rating) ? "fill-amber-500" : "text-slate-200"
                              )}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold">
                          ({product.reviews})
                        </span>
                      </div>
                    </div>

                    {/* Stock Meter */}
                    <div className="bg-slate-50 p-1.5 rounded border border-slate-100 text-[9px]">
                      <div className="flex justify-between items-center font-mono">
                        <span className="text-slate-400">{lang === 'bn' ? 'গুদাম স্টক:' : 'Warehouse stock:'}</span>
                        <span className={cn(
                          "font-bold",
                          isOutOfStock ? "text-rose-600" : "text-slate-700"
                        )}>
                          {isOutOfStock ? '0' : product.stock} {lang === 'bn' ? 'টি' : 'units'}
                        </span>
                      </div>
                      <div className="h-1 bg-slate-200 rounded-full mt-1 overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            isOutOfStock ? "bg-rose-500" : isLowStock ? "bg-amber-400" : "bg-emerald-500"
                          )}
                          style={{ width: `${Math.min(100, (product.stock / (product.originalStock || 10)) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Action & Pricing Footer */}
                    <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between gap-1.5">
                      <div>
                        <span className="text-[10px] text-slate-400 block leading-none">{lang === 'bn' ? 'মূল্য' : 'Price'}</span>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-sm font-black text-[#f57224] font-mono leading-none">
                            ৳{product.price.toLocaleString()}
                          </span>
                          {discountPercent > 0 && (
                            <span className="text-[9px] text-slate-400 line-through font-mono leading-none">
                              ৳{product.oldPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(product)}
                        disabled={isOutOfStock}
                        className={cn(
                          "p-2 rounded font-bold text-xs transition-all select-none cursor-pointer",
                          isOutOfStock
                            ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                            : "bg-[#f57224] text-white hover:bg-orange-600 shadow-sm active:scale-95"
                        )}
                        aria-label="Add to cart"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* --- Benefits / Safety Standards Section --- */}
      <section id="benefits" className="bg-white py-12 border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          
          <div className="p-6 space-y-3 bg-[#fbfbfb] rounded border border-slate-100">
            <div className="h-12 w-12 rounded-full bg-orange-50 text-[#f57224] flex items-center justify-center mx-auto shadow-sm">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
              {lang === 'bn' ? 'পরীক্ষিত গুণমান নিশ্চিতকরণ' : 'Tested Quality Assurance'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              {lang === 'bn' 
                ? 'আমরা কুড়িগ্রামের ভিতরে ডেলিভারির আগে প্রতিটি মডুলার প্যানেল, হেভি ক্যাবল এবং স্ট্যাবিলাইজার শারীরিকভাবে পরীক্ষা করি।' 
                : 'We check every shipment of modular panels, heavy electrical cables, and stabilizers physically before delivery inside Kurigram.'}
            </p>
          </div>

          <div className="p-6 space-y-3 bg-[#fbfbfb] rounded border border-slate-100">
            <div className="h-12 w-12 rounded-full bg-orange-50 text-[#f57224] flex items-center justify-center mx-auto shadow-sm">
              <Truck className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
              {lang === 'bn' ? 'দ্রুত ক্যাশ অন ডেলিভারি' : 'Fast Cash on Delivery'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              {lang === 'bn' 
                ? 'কুড়িগ্রাম শহরের ভেতরে মাত্র কয়েক ঘণ্টার মধ্যে প্রিমিয়াম সুইচ এবং ওয়্যারিং সরাসরি আপনার দরজায় ডেলিভারি পান। পণ্য পাওয়ার পর পরীক্ষা করে মূল্য পরিশোধ করুন।' 
                : 'Get premium switches and wiring delivered directly to your doorstep in Kurigram town limits within hours. Pay only after receiving and checking the items.'}
            </p>
          </div>

          <div className="p-6 space-y-3 bg-[#fbfbfb] rounded border border-slate-100">
            <div className="h-12 w-12 rounded-full bg-orange-50 text-[#f57224] flex items-center justify-center mx-auto shadow-sm">
              <Phone className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">
              {lang === 'bn' ? 'তাত্ক্ষণিক স্থানীয় সহায়তা' : 'Instant Local Support'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              {lang === 'bn' 
                ? 'ওয়্যারিং পুরুত্ব, মডুলার প্যানেল সামঞ্জস্যতা, নাকি সুইচের সাইজ নিয়ে প্রশ্ন আছে? তাত্ক্ষণিক পরামর্শের জন্য সরাসরি হোয়াটসঅ্যাপে চ্যাট করুন।' 
                : 'Have questions about wiring thickness, modular panel compatibility, or switch sizes? Chat directly via WhatsApp for quick advice.'}
            </p>
          </div>

        </div>
      </section>

      {/* --- Store Location & Contact Information Section --- */}
      <section id="contact-info" className="bg-slate-900 text-white py-12 border-t border-slate-800">
        <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#f57224] font-mono block">
              {lang === 'bn' ? 'সরাসরি শোরুম এবং গুদাম' : 'PHYSICAL OUTLET & WAREHOUSE'}
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              {lang === 'bn' ? 'কিউবিটেক কুড়িগ্রাম সদর কার্যালয়' : 'QUBITECH Kurigram Headquarters'}
            </h2>
            <p className="text-slate-400 text-xs leading-relaxed">
              {lang === 'bn' 
                ? 'আমরা উত্তর অঞ্চলের একটি নির্ভরযোগ্য লজিস্টিক ডিস্ট্রিবিউটর, যা সরাসরি বাড়ি, অ্যাপার্টমেন্ট, বাণিজ্যিক মার্কেট এবং ইঞ্জিনিয়ারিং প্রজেক্টে সুইচবোর্ড, এলইডি বাল্ব, তামার তার এবং স্ট্যাবিলাইজার সরবরাহ করে থাকি।' 
                : 'We are a reliable logistics distributor supplying switchboards, LED bulbs, copper cables, and high-performance power stabilizers directly to individual homes, apartments, commercial markets, and engineering projects in the northern region.'}
            </p>

            <div className="space-y-3 text-xs pt-2">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="h-4.5 w-4.5 text-[#f57224] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{lang === 'bn' ? 'গুদাম ও শো-রুমের অবস্থান' : 'Warehouse Desk Location'}</strong>
                  <span>{lang === 'bn' ? 'কুড়িগ্রাম সদর, কুড়িগ্রাম, বাংলাদেশ' : 'Kurigram Sadar, Kurigram, Bangladesh'}</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-slate-300">
                <Phone className="h-4.5 w-4.5 text-[#f57224] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{lang === 'bn' ? 'সরাসরি মোবাইল নম্বর' : 'Direct Phone Line'}</strong>
                  <span>01871-234083</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections box */}
          <div className="lg:col-span-6 bg-slate-850 p-6 rounded-lg border border-slate-800 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-extrabold text-[#f57224] font-mono">
              {lang === 'bn' ? 'সোশ্যাল ডেস্কে অর্ডার করুন' : 'ORDER VIA SOCIAL DESKS'}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {lang === 'bn' 
                ? 'আপনার কোনো কাস্টম কোটেশন লাগবে বা পাইকারি মূল্য নির্ধারণ করতে চান? আমাদের ফেসবুক অথবা হোয়াটসঅ্যাপে নির্দ্বিধায় যোগাযোগ করুন।' 
                : 'Want to request a custom quote, negotiate bulk pricing, or ask questions? Feel free to write to our Facebook or WhatsApp lines.'}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/8801871234083?text=Hello%20QUBITECH"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded font-bold text-xs flex items-center gap-1.5 transition-all shadow"
              >
                <Phone className="h-3.5 w-3.5" /> {lang === 'bn' ? 'হোয়াটসঅ্যাপ ডেস্ক' : 'WhatsApp Desk'}
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61579548133847"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded font-bold text-xs flex items-center gap-1.5 transition-all shadow"
              >
                <Facebook className="h-3.5 w-3.5 text-sky-400 fill-sky-400" /> {lang === 'bn' ? 'ফেসবুক পেজ' : 'Facebook Page'}
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* --- Footer & Passcode protected Admin Panel link --- */}
      <footer className="bg-[#131921] text-slate-400 py-10 px-4 md:px-8 text-center text-xs border-t border-slate-800 space-y-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-left space-y-1">
            <span className="font-display font-black text-slate-100 text-sm tracking-tight block">
              {lang === 'bn' ? 'কিউবিটেক ইলেকট্রিক্যাল লজিস্টিকস' : 'QUBITECH ELECTRICAL LOGISTICS'}
            </span>
            <p className="text-[11px] text-slate-500">
              {lang === 'bn' 
                ? 'কুড়িগ্রাম সদর, কুড়িগ্রাম। সমস্ত প্রোডাক্ট ব্র্যান্ড, ওয়ারেন্টি এবং স্টক রেকর্ডস স্থানীয়ভাবে সংরক্ষিত।' 
                : 'Kurigram Sadar, Kurigram. All product brands, warranties, and stock records managed locally.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-slate-500">
            <a href="#catalog" className="hover:text-slate-300 transition-colors">{lang === 'bn' ? 'ক্যাটালগ' : 'Catalog'}</a>
            <span>•</span>
            <a href="#benefits" className="hover:text-slate-300 transition-colors">{lang === 'bn' ? 'নিরাপত্তা মান' : 'Standards'}</a>
            <span>•</span>
            <a href="#contact-info" className="hover:text-slate-300 transition-colors">{lang === 'bn' ? 'যোগাযোগ' : 'Find Store'}</a>
            <span>•</span>
            
            {/* The secure Admin Panel option required to be at the very bottom */}
            <button
              onClick={() => {
                setIsAdminOpen(true);
                // Scroll to top or just show the admin modal/drawer
              }}
              className="text-[#f57224] hover:text-orange-500 font-extrabold flex items-center gap-1 cursor-pointer animate-pulse"
            >
              <Lock className="h-3.5 w-3.5" />
              {lang === 'bn' ? 'অ্যাডমিন পোর্টাল' : 'Admin Portal'}
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>&copy; {new Date().getFullYear()} QUBITECH Corporation. {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}</span>
          <span>{lang === 'bn' ? 'কুড়িগ্রাম সদর ও পার্শ্ববর্তী এলাকায় ক্যাশ অন ডেলিভারি।' : 'Cash on Delivery inside Kurigram Sadar & surrounding wards.'}</span>
        </div>
      </footer>

      {/* --- Amazon-style Sidebar Shopping Cart Drawer --- */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Side Panel */}
            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
              >
                {/* Drawer Header */}
                <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5 text-[#f57224]" />
                    <span className="font-bold text-sm tracking-tight uppercase">
                      {lang === 'bn' ? `আমার শপিং কার্ট (${totalCartCount} টি পণ্য)` : `My Shopping Cart (${totalCartCount} Items)`}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutSuccess(false);
                    }}
                    className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Drawer Content */}
                <div className="flex-1 overflow-y-auto p-5 space-y-6">
                  {isCheckoutSuccess && lastOrderInvoice ? (
                    // Checkout success invoice
                    <div className="space-y-4 bg-emerald-50 p-4 rounded border border-emerald-100 text-slate-800">
                      <div className="flex items-center gap-2 text-emerald-800">
                        <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                        <div>
                          <h4 className="font-bold text-sm">
                            {lang === 'bn' ? 'অর্ডারটি সফলভাবে সম্পন্ন হয়েছে!' : 'Order Placed Successfully!'}
                          </h4>
                          <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-700 font-extrabold">
                            {lang === 'bn' ? 'ইনভয়েস' : 'Invoice'}: #{lastOrderInvoice.id}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs space-y-2 border-t border-emerald-200/60 pt-3">
                        <p><strong>{lang === 'bn' ? 'গ্রাহকের নাম:' : 'Customer Name:'}</strong> {lastOrderInvoice.details.customerName}</p>
                        <p><strong>{lang === 'bn' ? 'মোবাইল নম্বর:' : 'Contact Phone:'}</strong> {lastOrderInvoice.details.phone}</p>
                        <p><strong>{lang === 'bn' ? 'ডেলিভারি ঠিকানা:' : 'Delivery Point:'}</strong> {lastOrderInvoice.details.address}</p>
                        {lastOrderInvoice.details.notes && (
                          <p><strong>{lang === 'bn' ? 'বিশেষ নোট:' : 'Notes:'}</strong> {lastOrderInvoice.details.notes}</p>
                        )}
                      </div>

                      <div className="border-t border-emerald-200/60 pt-3 space-y-1.5">
                        <span className="text-[10px] text-emerald-800 uppercase tracking-wider font-extrabold font-mono block">
                          {lang === 'bn' ? 'ক্রয়কৃত মালামাল:' : 'Purchased Goods:'}
                        </span>
                        {lastOrderInvoice.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-xs text-emerald-950 font-medium">
                            <span className="truncate max-w-[250px]">{item.quantity}x {getProductField(item.product, 'name')}</span>
                            <span className="font-mono">৳{(item.product.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-emerald-200 pt-3 flex justify-between items-center">
                        <span className="font-bold text-xs">{lang === 'bn' ? 'মোট মূল্য (ক্যাশ অন ডেলিভারি):' : 'Total Amount (COD):'}</span>
                        <span className="font-black font-mono text-emerald-900 text-base">
                          ৳{lastOrderInvoice.total.toLocaleString()}
                        </span>
                      </div>

                      <div className="pt-2">
                        <a
                          href={`https://wa.me/8801871234083?text=Hello%20QUBITECH,%20I%20just%20placed%20order%20%23${lastOrderInvoice.id}%20for%20৳${lastOrderInvoice.total.toLocaleString()}%20to%20be%20shipped%20to%20${lastOrderInvoice.details.customerName}%20in%20Kurigram.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-500 text-white w-full py-2.5 rounded font-bold text-xs text-center block shadow transition-all cursor-pointer"
                        >
                          {lang === 'bn' ? 'হোয়াটসঅ্যাপে দ্রুত নিশ্চিত করুন' : 'Confirm instantly via WhatsApp'}
                        </a>
                      </div>
                    </div>
                  ) : cart.length === 0 ? (
                    // Empty state
                    <div className="text-center py-12 space-y-3">
                      <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto">
                        <ShoppingBag className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        {lang === 'bn' ? 'আপনার শপিং কার্ট খালি আছে' : 'Your shopping cart is empty'}
                      </h4>
                      <p className="text-xs text-slate-500 max-w-xs leading-relaxed mx-auto">
                        {lang === 'bn' 
                          ? 'আমাদের কাছে প্রিমিয়াম সুইচবোর্ড, এলইডি বাল্ব এবং ডাবল ইনসুলেটেড তামার তার স্টকে আছে। অর্ডার করতে কার্টে যোগ করুন।' 
                          : 'We have premium switchboards, LED bulbs, and double insulated copper cables in stock. Add items to continue.'}
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="bg-[#f57224] hover:bg-orange-600 text-white text-xs font-bold py-1.5 px-4 rounded cursor-pointer"
                      >
                        {lang === 'bn' ? 'ক্যাটালগ দেখুন' : 'Browse Catalog'}
                      </button>
                    </div>
                  ) : (
                    // Cart item list
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex gap-3 border-b border-slate-100 pb-3 items-center">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-12 w-12 rounded object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 truncate">
                              {item.product.name}
                            </h4>
                            <span className="text-[10px] text-slate-400 block font-mono">
                              ৳{item.product.price.toLocaleString()} {lang === 'bn' ? 'প্রতিটি' : 'each'}
                            </span>
                            
                            <div className="flex items-center gap-2 mt-1.5">
                              <button
                                onClick={() => updateCartQty(item.product.id, -1)}
                                className="p-0.5 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-bold font-mono px-2">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQty(item.product.id, 1)}
                                className="p-0.5 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>

                          <div className="text-right shrink-0 space-y-1">
                            <span className="text-xs font-black font-mono block text-slate-900">
                              ৳{(item.product.price * item.quantity).toLocaleString()}
                            </span>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-xs text-rose-500 hover:text-rose-600 font-bold flex items-center gap-1 cursor-pointer ml-auto"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Cash on Delivery Form */}
                      <form onSubmit={handleCheckout} className="border-t border-slate-200 pt-5 space-y-3">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900">
                          {lang === 'bn' ? 'ক্যাশ অন ডেলিভারি অর্ডার ফর্ম' : 'Cash on Delivery Shipping Form'}
                        </h4>
                        
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                            {lang === 'bn' ? 'পূর্ণ নাম' : 'Full Name'}
                          </label>
                          <input
                            type="text"
                            required
                            placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your name'}
                            value={orderForm.customerName}
                            onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded py-2 px-3 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                            {lang === 'bn' ? 'মোবাইল বা হোয়াটসঅ্যাপ নম্বর' : 'WhatsApp / Mobile Phone'}
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. 01871234083"
                            value={orderForm.phone}
                            onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded py-2 px-3 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                            {lang === 'bn' ? 'কুড়িগ্রামে ডেলিভারি ঠিকানা' : 'Delivery Address in Kurigram'}
                          </label>
                          <input
                            type="text"
                            required
                            placeholder={lang === 'bn' ? 'যেমন: কুড়িগ্রাম সদর, কলেজ পাড়া' : 'e.g. College Para, Kurigram Sadar'}
                            value={orderForm.address}
                            onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded py-2 px-3 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                            {lang === 'bn' ? 'ডেলিভারি নোট (ঐচ্ছিক)' : 'Delivery Notes (Optional)'}
                          </label>
                          <textarea
                            placeholder={lang === 'bn' ? 'বিশেষ কোনো নির্দেশনা বা পরিচিত ল্যান্ডমার্ক থাকলে লিখুন।' : 'Special delivery instructions, landmarks, wire specs request etc.'}
                            value={orderForm.notes}
                            onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded py-1.5 px-3 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none h-16 resize-none"
                          />
                        </div>

                        <div className="bg-slate-50 p-3 rounded border border-slate-100 space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-500">{lang === 'bn' ? 'কুড়িগ্রাম সদরের ভেতরে শিপিং চার্জ:' : 'Shipping inside Kurigram Sadar:'}</span>
                            <span className="text-emerald-600 font-bold">{lang === 'bn' ? 'ফ্রি (৳০)' : 'FREE (৳0)'}</span>
                          </div>
                          <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-200/50 font-bold">
                            <span>{lang === 'bn' ? 'সর্বমোট মূল্য:' : 'Subtotal (COD):'}</span>
                            <span className="font-mono text-[#f57224] text-sm">
                              ৳{totalCartPrice.toLocaleString()}
                            </span>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="bg-[#f57224] hover:bg-orange-600 text-white w-full py-2.5 rounded font-black text-xs transition-all uppercase tracking-wide cursor-pointer"
                        >
                          {lang === 'bn' ? 'ক্যাশ অন ডেলিভারি অর্ডার সাবমিট করুন' : 'Submit Cash On Delivery Order'}
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Passcode-protected Admin Panel Dialog --- */}
      <AnimatePresence>
        {isAdminOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Backdrop */}
            <div
              onClick={() => setIsAdminOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            />

            {/* Modal Body */}
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-white w-full max-w-4xl rounded-lg shadow-2xl border border-slate-200 overflow-hidden"
              >
                {/* Header bar */}
                <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#f57224]" />
                    <span className="font-bold text-xs uppercase tracking-wider font-mono">
                      QUBITECH Central Inventory Database Management Console
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setIsAdminOpen(false);
                      setAdminError('');
                    }}
                    className="p-1 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
                  {!isAdminAuthenticated ? (
                    // PASSCODE SCREEN
                    <form onSubmit={handleAdminLogin} className="max-w-md mx-auto py-8 space-y-4">
                      <div className="text-center space-y-1.5">
                        <div className="h-12 w-12 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-[#f57224]">
                          <Lock className="h-6 w-6" />
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm">Protected Staff Authorization</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Please enter the default passcode to configure products, adjust stocks, or perform custom modifications.
                        </p>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          Security Passcode
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Enter admin password..."
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded py-2 px-3 text-xs text-center tracking-widest font-mono focus:ring-1 focus:ring-[#f57224] focus:outline-none"
                        />
                      </div>

                      {adminError && (
                        <p className="text-rose-600 text-xs text-center font-bold font-mono">
                          {adminError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="bg-[#f57224] hover:bg-orange-600 text-white w-full py-2 rounded font-bold text-xs uppercase transition-all tracking-wide cursor-pointer"
                      >
                        Authorize &amp; Open Control Panel
                      </button>
                    </form>
                  ) : (
                    // AUTHENTICATED STAFF CONTROL BOARD
                    <div className="space-y-6">
                      
                      {/* Top quick panel info */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50 p-4 rounded border border-slate-200">
                        <div>
                          <p className="text-xs text-slate-500">Authorized Agent: <strong className="text-slate-950 font-bold">Qubitech Staff</strong></p>
                          <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider font-mono">
                            Full CRUD Actions Permitted
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setShowAddForm(!showAddForm)}
                            className="bg-slate-900 hover:bg-[#f57224] text-white py-1.5 px-3 rounded text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                          >
                            <PlusCircle className="h-4 w-4" />
                            {showAddForm ? 'Cancel Add Form' : 'Add New Product'}
                          </button>

                          <button
                            type="button"
                            onClick={handleLogoutAdmin}
                            className="text-slate-500 hover:text-slate-800 text-xs font-semibold py-1.5 px-2 transition-colors cursor-pointer"
                          >
                            Logout
                          </button>
                        </div>
                      </div>

                      {/* Admin Tab Selector */}
                      <div className="flex border-b border-slate-200 mb-2">
                        <button
                          type="button"
                          onClick={() => setAdminTab('products')}
                          className={cn(
                            "py-2 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer",
                            adminTab === 'products'
                              ? "border-[#f57224] text-[#f57224]"
                              : "border-transparent text-slate-500 hover:text-slate-800"
                          )}
                        >
                          {t('adminProductsTab')} ({products.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdminTab('categories')}
                          className={cn(
                            "py-2 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer",
                            adminTab === 'categories'
                              ? "border-[#f57224] text-[#f57224]"
                              : "border-transparent text-slate-500 hover:text-slate-800"
                          )}
                        >
                          {t('adminCategoriesTab')} ({categories.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdminTab('orders')}
                          className={cn(
                            "py-2 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer",
                            adminTab === 'orders'
                              ? "border-[#f57224] text-[#f57224]"
                              : "border-transparent text-slate-500 hover:text-slate-800"
                          )}
                        >
                          {t('adminOrdersTab')} ({orders.length})
                        </button>
                      </div>

                      {adminTab === 'categories' && (
                        <div className="space-y-4">
                          {/* Add Category Form */}
                          <form onSubmit={handleAddCategory} className="p-4 bg-orange-50/40 rounded border border-slate-200 space-y-3">
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                              <PlusCircle className="h-4 w-4 text-[#f57224]" /> Add New Category
                            </h4>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                required
                                placeholder="e.g. Smart Switches, Outlets..."
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                className="flex-1 bg-white border border-slate-200 rounded py-1.5 px-3 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none text-slate-900"
                              />
                              <button
                                type="submit"
                                className="bg-[#f57224] hover:bg-orange-600 text-white px-4 py-1.5 rounded text-xs font-bold cursor-pointer transition-colors"
                              >
                                Create Category
                              </button>
                            </div>
                          </form>

                          {/* Categories Table/List */}
                          <div className="border border-slate-200 rounded overflow-hidden">
                            <table className="w-full text-left border-collapse text-xs bg-white text-slate-800">
                              <thead>
                                <tr className="bg-slate-100 border-b border-slate-200 text-[10px] text-slate-500 uppercase font-mono">
                                  <th className="p-3">Category Name</th>
                                  <th className="p-3 text-center">Associated Products</th>
                                  <th className="p-3 text-center">Actions</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {categories.map((cat, idx) => {
                                  const associatedCount = products.filter(p => p.category === cat).length;
                                  const isEditing = editingCategoryIndex === idx;
                                  return (
                                    <tr key={idx} className="hover:bg-slate-50/50">
                                      <td className="p-3 font-semibold text-slate-800">
                                        {isEditing ? (
                                          <div className="flex gap-1.5 max-w-sm">
                                            <input
                                              type="text"
                                              value={editingCategoryValue}
                                              onChange={(e) => setEditingCategoryValue(e.target.value)}
                                              className="flex-1 bg-white border border-slate-200 rounded py-1 px-2 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none text-slate-900"
                                              autoFocus
                                            />
                                            <button
                                              type="button"
                                              onClick={() => handleRenameCategory(idx, cat, editingCategoryValue)}
                                              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                                              title="Save"
                                            >
                                              <Check className="h-4 w-4" />
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setEditingCategoryIndex(null)}
                                              className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                                              title="Cancel"
                                            >
                                              <X className="h-4 w-4" />
                                            </button>
                                          </div>
                                        ) : (
                                          <span>{cat}</span>
                                        )}
                                      </td>
                                      <td className="p-3 text-center font-bold font-mono text-slate-600">
                                        {associatedCount}
                                      </td>
                                      <td className="p-3 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                          {!isEditing && (
                                            <>
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setEditingCategoryIndex(idx);
                                                  setEditingCategoryValue(cat);
                                                }}
                                                className="text-blue-600 hover:text-blue-800 p-1 hover:bg-slate-100 rounded"
                                                title="Rename Category"
                                              >
                                                <Edit2 className="h-3.5 w-3.5" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => handleDeleteCategory(idx, cat)}
                                                className="text-rose-600 hover:text-rose-800 p-1 hover:bg-slate-100 rounded"
                                                title="Delete Category"
                                              >
                                                <Trash2 className="h-3.5 w-3.5" />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {adminTab === 'orders' && (
                        <div className="space-y-4 text-slate-800">
                          {/* Search bar and stats */}
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded border border-slate-200">
                            <div className="bg-white p-3 rounded border border-slate-150 text-center shadow-sm">
                              <span className="text-[10px] text-slate-500 uppercase font-mono block">Total Orders</span>
                              <span className="text-xl font-bold text-slate-800">{orders.length}</span>
                            </div>
                            <div className="bg-amber-50 p-3 rounded border border-amber-150 text-center shadow-sm">
                              <span className="text-[10px] text-amber-600 uppercase font-mono block">Pending</span>
                              <span className="text-xl font-bold text-amber-700">{orders.filter(o => o.status === 'Pending').length}</span>
                            </div>
                            <div className="bg-blue-50 p-3 rounded border border-blue-150 text-center shadow-sm">
                              <span className="text-[10px] text-blue-600 uppercase font-mono block">Shipped / Approved</span>
                              <span className="text-xl font-bold text-blue-700">{orders.filter(o => o.status === 'Approved' || o.status === 'Shipped').length}</span>
                            </div>
                            <div className="bg-emerald-50 p-3 rounded border border-emerald-150 text-center shadow-sm">
                              <span className="text-[10px] text-emerald-600 uppercase font-mono block">Delivered</span>
                              <span className="text-xl font-bold text-emerald-700">{orders.filter(o => o.status === 'Delivered').length}</span>
                            </div>
                          </div>

                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                              <ShoppingCart className="h-4 w-4 text-[#f57224]" /> {t('adminOrdersTab')}
                            </h4>
                            <div className="relative max-w-sm w-full">
                              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                              <input
                                type="text"
                                placeholder="Search by ID, name, phone..."
                                value={ordersSearch}
                                onChange={(e) => setOrdersSearch(e.target.value)}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 pl-9 pr-3 text-xs focus:ring-1 focus:ring-[#f57224] focus:outline-none text-slate-900"
                              />
                            </div>
                          </div>

                          {filteredOrders.length === 0 ? (
                            <div className="p-8 text-center bg-white border border-slate-200 rounded text-slate-500 text-xs">
                              {t('noOrders')}
                            </div>
                          ) : (
                            <div className="border border-slate-200 rounded overflow-hidden">
                              <table className="w-full text-left border-collapse text-xs bg-white text-slate-800">
                                <thead>
                                  <tr className="bg-slate-100 border-b border-slate-200 text-[10px] text-slate-500 uppercase font-mono">
                                    <th className="p-3">{t('orderId')}</th>
                                    <th className="p-3">{t('date')}</th>
                                    <th className="p-3">{t('customer')}</th>
                                    <th className="p-3">{t('itemsCount')}</th>
                                    <th className="p-3">{t('totalPrice')}</th>
                                    <th className="p-3">{t('status')}</th>
                                    <th className="p-3 text-center">{t('actions')}</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                  {filteredOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-slate-50/50">
                                      <td className="p-3 font-bold font-mono text-slate-800">
                                        #{order.id}
                                      </td>
                                      <td className="p-3 text-slate-500 text-[11px]">
                                        {new Date(order.date).toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
                                          year: 'numeric',
                                          month: 'short',
                                          day: 'numeric',
                                          hour: '2-digit',
                                          minute: '2-digit'
                                        })}
                                      </td>
                                      <td className="p-3 max-w-[200px]">
                                        <div className="font-bold text-slate-800">{order.details.customerName}</div>
                                        <div className="text-[11px] font-mono text-teal-600 font-semibold">{order.details.phone}</div>
                                        <div className="text-[10px] text-slate-500 truncate" title={order.details.address}>{order.details.address}</div>
                                        {order.details.notes && (
                                          <div className="text-[10px] bg-slate-100 text-slate-600 rounded px-1.5 py-0.5 mt-1 border-l-2 border-slate-400 italic">
                                            {order.details.notes}
                                          </div>
                                        )}
                                      </td>
                                      <td className="p-3 max-w-[240px]">
                                        <div className="space-y-1">
                                          {order.items.map((item, idx) => (
                                            <div key={idx} className="text-[11px] text-slate-700 leading-tight">
                                              <span className="font-bold text-slate-900">{item.quantity}x</span> {getProductField(item.product, 'name')}
                                            </div>
                                          ))}
                                        </div>
                                      </td>
                                      <td className="p-3 font-black text-slate-900 font-mono">
                                        ৳{order.total.toLocaleString()}
                                      </td>
                                      <td className="p-3">
                                        <div className="flex flex-col gap-1.5">
                                          <span className={cn(
                                            "inline-block px-2 py-0.5 rounded text-[10px] font-extrabold font-mono text-center w-24",
                                            order.status === 'Pending' && "bg-amber-100 text-amber-800 border border-amber-200",
                                            order.status === 'Approved' && "bg-blue-100 text-blue-800 border border-blue-200",
                                            order.status === 'Shipped' && "bg-indigo-100 text-indigo-800 border border-indigo-200",
                                            order.status === 'Delivered' && "bg-emerald-100 text-emerald-800 border border-emerald-200",
                                            order.status === 'Cancelled' && "bg-rose-100 text-rose-800 border border-rose-200",
                                          )}>
                                            {order.status}
                                          </span>
                                          <select
                                            value={order.status}
                                            onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                                            className="bg-slate-50 border border-slate-200 rounded p-1 text-[10px] font-bold focus:outline-none focus:ring-1 focus:ring-[#f57224] w-24 cursor-pointer text-slate-900"
                                          >
                                            <option value="Pending">Pending</option>
                                            <option value="Approved">Approved</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                          </select>
                                        </div>
                                      </td>
                                      <td className="p-3 text-center">
                                        <button
                                          type="button"
                                          onClick={() => handleDeleteOrder(order.id)}
                                          className="text-rose-600 hover:text-rose-800 p-1 hover:bg-rose-50 rounded transition-colors"
                                          title="Delete Order Record"
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      )}

                      {adminTab === 'products' && (
                        <>
                          {/* Add Product Form */}
                          {showAddForm && (
                        <form onSubmit={handleAddProduct} className="p-4 rounded border border-slate-200 bg-orange-50/40 space-y-4">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800">
                            Create New Product Entry
                          </h4>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Product Title</label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. QUBITECH Deluxe 4-Way Switchboard"
                                value={newProductForm.name}
                                onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#f57224]"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Brand Name</label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. QUBITECH"
                                value={newProductForm.brand}
                                onChange={(e) => setNewProductForm({ ...newProductForm, brand: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#f57224]"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Category Group</label>
                              <select
                                value={newProductForm.category}
                                onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none"
                              >
                                {categories.map(cat => (
                                  <option key={cat} value={cat}>{cat}</option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Current Stock Level</label>
                              <input
                                type="number"
                                required
                                min="0"
                                value={newProductForm.stock}
                                onChange={(e) => setNewProductForm({ ...newProductForm, stock: Number(e.target.value) || 0 })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Price (৳)</label>
                              <input
                                type="number"
                                required
                                min="1"
                                value={newProductForm.price}
                                onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) || 0 })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Old Crossed Price (৳)</label>
                              <input
                                type="number"
                                value={newProductForm.oldPrice}
                                onChange={(e) => setNewProductForm({ ...newProductForm, oldPrice: Number(e.target.value) || 0 })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Image URL</label>
                              <input
                                type="text"
                                value={newProductForm.image}
                                onChange={(e) => setNewProductForm({ ...newProductForm, image: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-[#f57224]"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Description / Bullet Details</label>
                              <textarea
                                value={newProductForm.description}
                                onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs h-16 focus:outline-none resize-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Spec 1 Name</label>
                              <input
                                type="text"
                                value={newProductForm.specKey1}
                                onChange={(e) => setNewProductForm({ ...newProductForm, specKey1: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none"
                              />
                            </div>

                            <div>
                              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Spec 1 Value</label>
                              <input
                                type="text"
                                value={newProductForm.specValue1}
                                onChange={(e) => setNewProductForm({ ...newProductForm, specValue1: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5 text-xs focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="flex gap-2 justify-end pt-2">
                            <button
                              type="button"
                              onClick={() => setShowAddForm(false)}
                              className="px-3 py-1.5 border border-slate-300 text-slate-700 rounded text-xs font-bold cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-1.5 bg-[#f57224] hover:bg-orange-600 text-white rounded text-xs font-bold transition-all shadow cursor-pointer"
                            >
                              Create Product Entry
                            </button>
                          </div>
                        </form>
                      )}

                      {/* Edit Product Modal Form */}
                      {editingProduct && (
                        <form onSubmit={handleEditProductSubmit} className="p-4 rounded border border-blue-200 bg-blue-50/40 space-y-4">
                          <div className="flex justify-between items-center">
                            <h4 className="font-bold text-xs uppercase tracking-wider text-blue-900">
                              Edit Product details: {editingProduct.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => setEditingProduct(null)}
                              className="text-slate-400 hover:text-slate-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div>
                              <label className="font-bold text-slate-500 block mb-0.5">Product Title</label>
                              <input
                                type="text"
                                required
                                value={editingProduct.name}
                                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-slate-500 block mb-0.5">Price (৳)</label>
                              <input
                                type="number"
                                required
                                value={editingProduct.price}
                                onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) || 0 })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-slate-500 block mb-0.5">Warehouse stock level</label>
                              <input
                                type="number"
                                required
                                value={editingProduct.stock}
                                onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) || 0, originalStock: Math.max(editingProduct.originalStock, Number(e.target.value) || 0) })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5"
                              />
                            </div>

                            <div>
                              <label className="font-bold text-slate-500 block mb-0.5">Category group</label>
                              <select
                                value={editingProduct.category}
                                onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                                className="w-full bg-white border border-slate-200 rounded py-1.5 px-2.5"
                              >
                                {categories.map(cat => (
                                  <option key={cat} value={cat}>{cat}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="flex gap-2 justify-end">
                            <button
                              type="button"
                              onClick={() => setEditingProduct(null)}
                              className="px-3 py-1.5 border border-slate-200 text-slate-700 rounded text-xs font-bold"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-bold"
                            >
                              Save details
                            </button>
                          </div>
                        </form>
                      )}

                      {/* PRODUCTS TABLE VIEW */}
                      <div className="border border-slate-200 rounded overflow-hidden">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-slate-100 border-b border-slate-200 text-[10px] text-slate-500 uppercase font-mono">
                              <th className="p-3">Product Info</th>
                              <th className="p-3">Category</th>
                              <th className="p-3">Price</th>
                              <th className="p-3 text-center">Stock</th>
                              <th className="p-3 text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {products.map((p) => (
                              <tr key={p.id} className="hover:bg-slate-50/50">
                                <td className="p-3">
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={p.image}
                                      alt={p.name}
                                      className="h-10 w-10 rounded object-cover border shrink-0"
                                    />
                                    <div className="min-w-0">
                                      <strong className="text-slate-900 font-bold block truncate max-w-[200px]">
                                        {p.name}
                                      </strong>
                                      <span className="text-[10px] text-slate-400 font-mono">ID: {p.id}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-3 font-semibold text-slate-600">{p.category}</td>
                                <td className="p-3 font-mono font-bold text-slate-900">৳{p.price.toLocaleString()}</td>
                                <td className="p-3 text-center">
                                  <div className="inline-flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded">
                                    <button
                                      onClick={() => handleAdminRestock(p.id, -1)}
                                      className="p-0.5 hover:bg-slate-200 rounded text-rose-600"
                                      title="Reduce Stock"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="font-bold font-mono text-xs min-w-[20px] text-center">
                                      {p.stock}
                                    </span>
                                    <button
                                      onClick={() => handleAdminRestock(p.id, 1)}
                                      className="p-0.5 hover:bg-slate-200 rounded text-emerald-600"
                                      title="Add Stock"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>
                                </td>
                                <td className="p-3 text-center">
                                  <div className="flex items-center justify-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setEditingProduct(p)}
                                      className="text-blue-600 hover:text-blue-800 p-1 hover:bg-slate-100 rounded"
                                      title="Edit Details"
                                    >
                                      <Edit2 className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteProduct(p.id)}
                                      className="text-rose-600 hover:text-rose-800 p-1 hover:bg-slate-100 rounded"
                                      title="Delete Product"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      </>
                      )}

                    </div>
                  )}
                </div>

                <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setIsAdminOpen(false);
                      setAdminError('');
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-1.5 px-4 rounded transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
