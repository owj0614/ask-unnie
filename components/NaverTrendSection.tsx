"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface NaverProduct {
  productId: string;
  title: string;
  brand: string;
  mallName: string;
  link: string;
  image: string;
  lowestPrice: number | null;
}

const TREND_CATEGORIES = [
  { label: "토너", emoji: "🫙", query: "K뷰티 토너 인기" },
  { label: "세럼", emoji: "💧", query: "K뷰티 세럼 인기" },
  { label: "선크림", emoji: "☀️", query: "K뷰티 선크림 인기" },
  { label: "클렌징", emoji: "🧼", query: "K뷰티 클렌징 인기" },
];

function NaverProductCard({ item }: { item: NaverProduct }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-shrink-0 w-44 bg-white rounded-2xl border border-cream-200 overflow-hidden shadow-sm hover:shadow-card transition-all duration-300 hover:-translate-y-1 group"
    >
      {/* 이미지 */}
      <div className="relative h-40 bg-cream-100 overflow-hidden">
        {!imgError ? (
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
            sizes="176px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl bg-cream-100">
            🛍️
          </div>
        )}
        {item.mallName && (
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-xs text-warm-muted font-medium px-2 py-0.5 rounded-full shadow-sm truncate max-w-[80px]">
            {item.mallName}
          </div>
        )}
      </div>

      {/* 정보 */}
      <div className="p-3">
        {item.brand && (
          <p className="text-peach-500 text-xs font-bold uppercase tracking-wide mb-0.5 truncate">
            {item.brand}
          </p>
        )}
        <h4 className="text-warm-brown text-xs font-semibold leading-snug line-clamp-2 mb-2 min-h-[2.5rem]">
          {item.title}
        </h4>
        <div className="flex items-center justify-between pt-2 border-t border-cream-100">
          <span className="text-warm-brown font-bold text-sm">
            {item.lowestPrice ? `₩${item.lowestPrice.toLocaleString()}` : "-"}
          </span>
          <span className="text-xs text-peach-500 font-semibold group-hover:text-peach-600 transition-colors">
            구매 →
          </span>
        </div>
      </div>
    </a>
  );
}

function SkeletonCards() {
  return (
    <>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="flex-shrink-0 w-44 bg-white rounded-2xl border border-cream-200 overflow-hidden animate-pulse"
        >
          <div className="h-40 bg-cream-200" />
          <div className="p-3 space-y-2">
            <div className="h-2.5 bg-cream-200 rounded-full w-1/2" />
            <div className="h-2.5 bg-cream-200 rounded-full w-full" />
            <div className="h-2.5 bg-cream-200 rounded-full w-3/4" />
            <div className="h-2.5 bg-cream-200 rounded-full w-1/3 mt-1" />
          </div>
        </div>
      ))}
    </>
  );
}

export default function NaverTrendSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [products, setProducts] = useState<NaverProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setError(false);
      const cat = TREND_CATEGORIES[activeIdx];
      try {
        const res = await fetch(
          `/api/naver-products?q=${encodeURIComponent(cat.query)}&display=10&sort=sim`
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!cancelled) setProducts(data.items ?? []);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadProducts();
    return () => { cancelled = true; };
  }, [activeIdx]);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-cream-200">
      <div className="max-w-7xl mx-auto">
        {/* 헤더 */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1 h-6 bg-gradient-to-b from-peach-400 to-rose-muted rounded-full" />
            <span className="text-peach-500 text-sm font-bold uppercase tracking-wider">
              네이버 쇼핑 트렌드
            </span>
          </div>
          <h2 className="text-3xl font-bold text-warm-brown">
            카테고리별 인기 제품 🛒
          </h2>
          <p className="text-warm-muted text-sm mt-1">
            네이버 쇼핑 실시간 K-뷰티 인기 아이템
          </p>
        </div>

        {/* 카테고리 탭 */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TREND_CATEGORIES.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveIdx(i)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200
                ${activeIdx === i
                  ? "bg-peach-400 border-peach-400 text-white shadow-sm"
                  : "bg-white border-cream-300 text-warm-muted hover:border-peach-300 hover:text-peach-500"
                }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* 상품 가로 스크롤 */}
        <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
          {loading ? (
            <SkeletonCards />
          ) : error ? (
            <p className="text-warm-muted text-sm py-10">데이터를 불러오지 못했어요. 잠시 후 다시 시도해주세요.</p>
          ) : (
            products.map((item) => (
              <NaverProductCard key={item.productId} item={item} />
            ))
          )}
        </div>

        <p className="text-warm-muted/50 text-xs mt-3 text-right">
          * 네이버 쇼핑 제공 데이터
        </p>
      </div>
    </section>
  );
}
