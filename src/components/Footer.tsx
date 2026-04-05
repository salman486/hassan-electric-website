import Link from "next/link";
import { categories } from "@/data/products";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">HE</div>
              <div>
                <span className="text-sm font-bold text-white block leading-none">Hassan Electric</span>
                <span className="text-[9px] text-blue-400 uppercase tracking-[0.2em]">Store</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed mb-4">Quality industrial & electrical products at wholesale prices. Serving Pakistan since 2005.</p>
            <a href="https://wa.me/923014530650" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 bg-green-600/20 text-green-400 text-xs px-3 py-1.5 rounded-full hover:bg-green-600/30 transition-colors">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Categories</h4>
            <ul className="space-y-1.5">
              {categories.filter(c => c !== "All").slice(0, 7).map(cat => (
                <li key={cat}><Link href={`/products?category=${encodeURIComponent(cat)}`} className="text-xs hover:text-blue-400 transition-colors">{cat}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">More Categories</h4>
            <ul className="space-y-1.5">
              {categories.filter(c => c !== "All").slice(7).map(cat => (
                <li key={cat}><Link href={`/products?category=${encodeURIComponent(cat)}`} className="text-xs hover:text-blue-400 transition-colors">{cat}</Link></li>
              ))}
              <li><Link href="/products" className="text-xs text-blue-400 hover:text-blue-300">View All Products &rarr;</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Contact</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">&#9679;</span>Street #3, House #1, Boston Colony, Qainchi Amar Sadhu, Lahore</li>
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">&#9679;</span>+92 301 4530650</li>
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">&#9679;</span>sales@hassanelectric.pk</li>
              <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">&#9679;</span>Mon-Sat: 9AM - 9PM</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-[10px] text-gray-600">
          &copy; {new Date().getFullYear()} Hassan Electric Store. All rights reserved. | Hall Road, Lahore, Pakistan
        </div>
      </div>
    </footer>
  );
}
