"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryParam = searchParams.get("category") || "All";
  const searchParam = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);

  // Sync from URL -> state
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  // Sync from state -> URL when user clicks sidebar
  const handleCategoryClick = useCallback((category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (searchQuery) params.set("search", searchQuery);
    const qs = params.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [router, pathname, searchQuery]);

  const filtered = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar */}
      <aside className="lg:w-64 flex-shrink-0">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden sticky top-36">
          <div className="bg-blue-600 text-white px-4 py-3 font-semibold text-sm">
            Product Categories
          </div>
          <div className="p-2">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? products.length
                  : products.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors flex justify-between items-center cursor-pointer ${
                    selectedCategory === category
                      ? "bg-blue-50 text-blue-600 font-semibold"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-xs text-gray-400">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {selectedCategory === "All" ? "All Products" : selectedCategory}
            </h1>
            <p className="text-sm text-gray-500">
              Showing {filtered.length} products
            </p>
          </div>
          <input
            type="text"
            placeholder="Filter products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-blue-500 text-sm"
          />
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-400 text-lg">No products found.</p>
            <button
              onClick={() => handleCategoryClick("All")}
              className="mt-3 text-blue-600 hover:underline text-sm cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense
          fallback={
            <div className="text-center py-20 text-gray-400">Loading...</div>
          }
        >
          <ProductsContent />
        </Suspense>
      </div>
    </div>
  );
}
