"use client";

import { useState, useMemo, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";
import { type Product, categories } from "@/data/products";

const sortOptions = [
  { value: "popular", label: "인기순" },
  { value: "rating", label: "평점 높은순" },
  { value: "price-asc", label: "가격 낮은순" },
  { value: "price-desc", label: "가격 높은순" },
  { value: "reviews", label: "리뷰 많은순" },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [sortBy, setSortBy] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");

  async function fetchProducts() {
    const { data, error } = await supabase.from("products").select("*");
    if (!error && data) {
      setProducts(data as Product[]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProducts();

    // DB 변경 시 자동으로 최신 데이터 반영
    const channel = supabase
      .channel("products-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "products" },
        () => {
          fetchProducts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filtered = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "전체") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "reviews":
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        result.sort((a, b) => b.reviews * b.rating - a.reviews * a.rating);
    }

    return result;
  }, [products, selectedCategory, sortBy, searchQuery]);

  return (
    <div className="min-h-screen bg-cream-100">
      <Navbar />

      {/* Page Header */}
      <section className="bg-hero-gradient py-12 px-4 sm:px-6 lg:px-8 border-b border-cream-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-warm-muted mb-3">
            <a href="/" className="hover:text-peach-500 transition-colors">홈</a>
            <span>›</span>
            <span className="text-warm-brown font-medium">제품</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-warm-brown mb-2">
            K-뷰티 제품 전체보기 💄
          </h1>
          <p className="text-warm-muted">
            실제 리뷰 기반으로 엄선된 K-뷰티 제품들을 만나보세요
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="flex-1 relative">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="제품명, 브랜드, 성분 검색..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-cream-300 focus:border-peach-400 rounded-full text-sm text-warm-brown placeholder-warm-muted/60 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-warm-muted hover:text-peach-400"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border-2 border-cream-300 focus:border-peach-400 rounded-full px-4 py-2.5 text-sm text-warm-brown outline-none transition-colors cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {/* Category chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex-shrink-0 flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full border-2 transition-all duration-200
                ${selectedCategory === cat.name
                  ? "bg-peach-400 border-peach-400 text-white shadow-sm"
                  : "bg-white border-cream-300 text-warm-muted hover:border-peach-300 hover:text-peach-500"
                }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Result count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-warm-muted text-sm">
            총{" "}
            <span className="text-peach-500 font-bold">{filtered.length}</span>
            개 제품
            {selectedCategory !== "전체" && (
              <span className="ml-1">
                · <span className="font-semibold text-warm-brown">{selectedCategory}</span>
              </span>
            )}
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-3xl border border-cream-200 overflow-hidden animate-pulse">
                <div className="h-44 bg-cream-200" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-cream-200 rounded-full w-1/3" />
                  <div className="h-4 bg-cream-200 rounded-full w-3/4" />
                  <div className="h-3 bg-cream-200 rounded-full w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-warm-brown font-bold text-lg mb-2">검색 결과가 없어요</p>
            <p className="text-warm-muted text-sm mb-6">다른 키워드나 카테고리로 검색해보세요</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("전체"); }}
              className="bg-peach-400 text-white font-semibold px-6 py-2.5 rounded-full hover:bg-peach-500 transition-colors"
            >
              전체 제품 보기
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
