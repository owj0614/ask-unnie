import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import TrendingProductCard from "@/components/TrendingProductCard";
import NaverTrendSection from "@/components/NaverTrendSection";
import Footer from "@/components/Footer";
import { products, categories } from "@/data/products";
import { supabase } from "@/lib/supabase";
import type { TrendingProduct } from "@/app/admin/AdminClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // 관리자가 승인한 제품만 핫템 섹션에 표시
  const { data: approvedProducts } = await supabase
    .from("trending_products")
    .select("*")
    .eq("status", "approved")
    .order("approved_at", { ascending: false })
    .limit(8);

  const hotProducts = (approvedProducts ?? []) as TrendingProduct[];
  const useApproved = hotProducts.length > 0;

  return (
    <div className="min-h-screen bg-cream-100">
      <Navbar />
      <main>
        {/* Hero */}
        <HeroSection />

        {/* Category Chips */}
        <section className="bg-white border-b border-cream-200 sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
              {categories.map((cat, i) => (
                <button
                  key={cat.name}
                  className={`
                    flex-shrink-0 flex items-center gap-1.5 text-sm font-semibold px-4 py-1.5 rounded-full transition-all duration-200
                    ${i === 0
                      ? "bg-peach-400 text-white shadow-sm"
                      : "bg-cream-100 text-warm-muted hover:bg-peach-100 hover:text-peach-500"
                    }
                  `}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 핫템 섹션 — 승인된 제품 있으면 그걸로, 없으면 샘플 데이터 */}
        <section id="products" className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-peach-400 to-rose-muted rounded-full" />
                  <span className="text-peach-500 text-sm font-bold uppercase tracking-wider">
                    {useApproved ? "에디터 픽" : "인기 제품"}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-warm-brown">
                  지금 가장 핫한 K-뷰티 🔥
                </h2>
                <p className="text-warm-muted text-sm mt-1">
                  {useApproved
                    ? "트렌드 분석 후 직접 선별한 핫템"
                    : "실제 구매자 리뷰 기반으로 선별된 인기 제품들"}
                </p>
              </div>
              <a
                href="/products"
                className="hidden sm:flex items-center gap-1 text-peach-500 hover:text-peach-600 font-semibold text-sm transition-colors group"
              >
                전체 보기
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {useApproved
                ? hotProducts.map((product) => (
                    <TrendingProductCard key={product.id} product={product} />
                  ))
                : products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href="/products"
                className="inline-block bg-white border-2 border-peach-200 hover:border-peach-400 text-peach-500 hover:bg-peach-50 font-semibold text-sm px-8 py-3 rounded-full transition-all duration-200 hover:shadow-sm"
              >
                더 많은 제품 보기 ✨
              </a>
            </div>
          </div>
        </section>

        {/* 네이버 쇼핑 트렌드 */}
        <NaverTrendSection />

        {/* Brand Spotlight */}
        <section className="bg-white py-14 px-4 sm:px-6 lg:px-8 border-y border-cream-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-warm-brown mb-2">
                인기 K-뷰티 브랜드 💄
              </h2>
              <p className="text-warm-muted text-sm">글로벌에서 사랑받는 K-뷰티 브랜드를 만나보세요</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "COSRX", emoji: "🐌", color: "bg-green-50 border-green-200 text-green-700" },
                { name: "Laneige", emoji: "💧", color: "bg-blue-50 border-blue-200 text-blue-700" },
                { name: "Innisfree", emoji: "🍵", color: "bg-emerald-50 border-emerald-200 text-emerald-700" },
                { name: "Some By Mi", emoji: "✨", color: "bg-yellow-50 border-yellow-200 text-yellow-700" },
                { name: "Sulwhasoo", emoji: "🌿", color: "bg-amber-50 border-amber-200 text-amber-700" },
                { name: "TIRTIR", emoji: "💄", color: "bg-pink-50 border-pink-200 text-pink-700" },
                { name: "Klairs", emoji: "🌸", color: "bg-rose-50 border-rose-200 text-rose-700" },
                { name: "Beauty of Joseon", emoji: "🏺", color: "bg-orange-50 border-orange-200 text-orange-700" },
              ].map((brand) => (
                <button
                  key={brand.name}
                  className={`flex items-center gap-2 border ${brand.color} px-5 py-2.5 rounded-full font-semibold text-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5`}
                >
                  <span>{brand.emoji}</span>
                  <span>{brand.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Beauty Tips Banner */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  emoji: "🔬",
                  title: "성분 분석기",
                  desc: "성분표를 붙여넣으면 언니가 분석해드려요",
                  bg: "from-purple-50 to-violet-100",
                  border: "border-purple-200",
                  btn: "text-purple-600 bg-purple-100 hover:bg-purple-200",
                },
                {
                  emoji: "🎯",
                  title: "피부타입 테스트",
                  desc: "내 피부타입에 딱 맞는 루틴을 추천받아요",
                  bg: "from-peach-50 to-rose-100",
                  border: "border-peach-200",
                  btn: "text-peach-600 bg-peach-100 hover:bg-peach-200",
                },
                {
                  emoji: "🏆",
                  title: "이달의 랭킹",
                  desc: "실시간 리뷰 기반 K-뷰티 베스트셀러",
                  bg: "from-amber-50 to-yellow-100",
                  border: "border-amber-200",
                  btn: "text-amber-600 bg-amber-100 hover:bg-amber-200",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className={`bg-gradient-to-br ${card.bg} border ${card.border} rounded-3xl p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="text-4xl mb-3">{card.emoji}</div>
                  <h3 className="text-warm-brown font-bold text-lg mb-1">{card.title}</h3>
                  <p className="text-warm-muted text-sm mb-4 leading-relaxed">{card.desc}</p>
                  <button className={`${card.btn} font-semibold text-sm px-4 py-2 rounded-full transition-colors`}>
                    바로가기 →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
