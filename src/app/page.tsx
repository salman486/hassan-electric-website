"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const featured = products.filter((p) => p.badge).slice(0, 8);
const topRated = products.filter((p) => p.rating && p.rating >= 5).slice(0, 5);
const latest = products.slice(-10).reverse();

const categoryData = categories
  .filter((c) => c !== "All")
  .map((cat) => ({
    name: cat,
    count: products.filter((p) => p.category === cat).length,
    image: products.find((p) => p.category === cat)?.image || "",
  }));

export default function Home() {
  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px"}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 mb-5">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-blue-300 text-xs font-medium">Serving Pakistan Since 2005</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Industrial & Electrical
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mt-1">
                  Products & Solutions
                </span>
              </h1>
              <p className="mt-5 text-slate-400 leading-relaxed max-w-lg text-sm md:text-base">
                From circuit breakers and contactors to sensors and cables &mdash;
                find 500+ quality products from trusted brands at prices 5% below market.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/products" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/25">
                  Browse All Products
                </Link>
                <a href="https://wa.me/923014530650?text=Hi! I need electrical products." target="_blank" rel="noopener noreferrer"
                   className="bg-white/10 backdrop-blur text-white border border-white/20 px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-white/20 transition-colors flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-green-400"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Order
                </a>
              </div>

              {/* Trust badges */}
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { label: "500+ Products", icon: "📦" },
                  { label: "20+ Brands", icon: "🏷️" },
                  { label: "Cash on Delivery", icon: "💵" },
                  { label: "Free Shipping", icon: "🚚" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span>{b.icon}</span>
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured product showcase */}
            <div className="lg:col-span-2 hidden lg:grid grid-cols-2 gap-3">
              {featured.slice(0, 4).map((p) => (
                <Link key={p.id} href={`/products/${p.id}`} className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors group">
                  <div className="h-24 flex items-center justify-center mb-2">
                    <img src={p.image} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform" loading="lazy"/>
                  </div>
                  <p className="text-white text-[11px] font-medium line-clamp-2 leading-tight">{p.name}</p>
                  <p className="text-blue-400 text-xs font-bold mt-1">Rs {p.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Shop by Category</h2>
            <Link href="/products" className="text-blue-600 text-xs font-semibold hover:text-blue-700 flex items-center gap-1">
              View All <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
            {categoryData.map((cat) => (
              <Link key={cat.name} href={`/products?category=${encodeURIComponent(cat.name)}`} className="group text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-50 border border-gray-100 group-hover:border-blue-200 group-hover:bg-blue-50 transition-all flex items-center justify-center p-2.5 mb-2">
                  <img src={cat.image} alt={cat.name} className="max-h-full max-w-full object-contain" loading="lazy"/>
                </div>
                <p className="text-[11px] font-medium text-gray-700 group-hover:text-blue-600 transition-colors leading-tight">{cat.name}</p>
                <p className="text-[9px] text-gray-400">{cat.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-xs text-gray-500 mt-0.5">Hand-picked deals and bestsellers</p>
            </div>
            <Link href="/products" className="text-blue-600 text-xs font-semibold hover:text-blue-700 flex items-center gap-1">
              View All <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="mx-4 sm:mx-6 lg:mx-auto max-w-7xl">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white text-center md:text-left">
            <h3 className="text-lg md:text-xl font-bold">Need bulk orders or custom panels?</h3>
            <p className="text-blue-100 text-sm mt-1">Contact us on WhatsApp for wholesale pricing and custom requirements</p>
          </div>
          <a href="https://wa.me/923014530650?text=Hi! I need a bulk order quote." target="_blank" rel="noopener noreferrer"
             className="bg-white text-blue-600 px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors whitespace-nowrap flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-green-600"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Get Quote on WhatsApp
          </a>
        </div>
      </section>

      {/* Top Rated */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Top Rated</h2>
              <p className="text-xs text-gray-500 mt-0.5">5-star rated by our customers</p>
            </div>
            <Link href="/products" className="text-blue-600 text-xs font-semibold hover:text-blue-700 flex items-center gap-1">
              View All <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {topRated.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 text-center mb-8">Why Shop With Us?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "🔒", title: "100% Genuine", desc: "Original branded products only" },
              { icon: "💰", title: "5% Below Market", desc: "Guaranteed lowest prices" },
              { icon: "🚚", title: "Free Delivery", desc: "On orders above Rs 2,000" },
              { icon: "📱", title: "WhatsApp Support", desc: "Quick response & expert advice" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-gray-100">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Products */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Latest Additions</h2>
              <p className="text-xs text-gray-500 mt-0.5">Recently added to our catalog</p>
            </div>
            <Link href="/products" className="text-blue-600 text-xs font-semibold hover:text-blue-700 flex items-center gap-1">
              View All <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {latest.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
