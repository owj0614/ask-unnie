import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { StarRating } from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";

// 캐시 없이 항상 최신 DB 데이터를 가져옴
export const dynamic = "force-dynamic";

interface Props {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: Props) {
  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", Number(params.id))
    .single();

  if (error || !product) notFound();

  const { data: relatedRaw } = await supabase
    .from("products")
    .select("*")
    .eq("category", product.category)
    .neq("id", product.id)
    .limit(4);

  const { data: othersRaw } = await supabase
    .from("products")
    .select("*")
    .neq("id", product.id)
    .limit(4);

  const related = relatedRaw ?? [];
  const others = othersRaw ?? [];
  const otherRelated = related.length >= 4
    ? related
    : [...related, ...others.filter((p) => !related.find((r) => r.id === p.id))].slice(0, 4);

  const mockReviews = [
    { user: "뷰티러버💄", rating: 5, date: "2025.06.12", text: "진짜 써보고 감동받았어요! 피부가 촉촉하게 변했고 트러블도 줄었어요. 재구매 무조건 할 것 같아요." },
    { user: "피부고민중🌸", rating: 5, date: "2025.06.08", text: "K-뷰티 입문템으로 이거 추천받았는데 정말 잘 샀어요. 흡수력도 좋고 자극도 없어요." },
    { user: "스킨케어덕후", rating: 4, date: "2025.05.29", text: "향이 거의 없고 산뜻하게 쓸 수 있어요. 민감한 피부에도 잘 맞아서 만족스러워요!" },
  ];

  return (
    <div className="min-h-screen bg-cream-100">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center gap-2 text-sm text-warm-muted">
          <Link href="/" className="hover:text-peach-500 transition-colors">홈</Link>
          <span>›</span>
          <Link href="/products" className="hover:text-peach-500 transition-colors">제품</Link>
          <span>›</span>
          <span className="text-warm-brown font-medium line-clamp-1">{product.name}</span>
        </div>
      </div>

      {/* Product Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-card overflow-hidden border border-cream-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Left: Emoji showcase */}
            <div className={`bg-gradient-to-br ${product.bgColor} min-h-72 md:min-h-96 flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/20 rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full" />
              <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-white/10 rounded-full" />
              <span className="text-[120px] relative z-10 drop-shadow-lg">{product.emoji}</span>

              {/* Category badge */}
              <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-warm-brown text-sm font-bold px-3 py-1.5 rounded-full shadow-sm">
                {product.category}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <p className="text-peach-500 text-sm font-bold uppercase tracking-widest mb-2">
                  {product.brand}
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-warm-brown leading-tight mb-4">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={product.rating} />
                    <span className="text-amber-500 font-bold">{product.rating}</span>
                  </div>
                  <span className="text-warm-muted text-sm">
                    리뷰 {product.reviews.toLocaleString()}개
                  </span>
                </div>

                {/* Description */}
                <p className="text-warm-muted text-sm leading-relaxed mb-5 bg-cream-100 rounded-2xl px-4 py-3">
                  {product.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-peach-50 border border-peach-200 text-peach-600 text-sm font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "평점", value: `${product.rating} / 5`, emoji: "⭐" },
                    { label: "리뷰 수", value: product.reviews.toLocaleString(), emoji: "💬" },
                    { label: "카테고리", value: product.category, emoji: "🏷️" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-cream-100 rounded-2xl p-3 text-center">
                      <div className="text-xl mb-1">{stat.emoji}</div>
                      <div className="text-warm-brown font-bold text-sm">{stat.value}</div>
                      <div className="text-warm-muted text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & CTA */}
              <div>
                <div className="flex items-end gap-2 mb-4">
                  <span className="text-3xl font-bold text-warm-brown">
                    ₩{product.price.toLocaleString()}
                  </span>
                  <span className="text-warm-muted text-sm pb-1">최저가 기준</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-peach-400 to-peach-500 hover:from-peach-500 hover:to-peach-600 text-white font-bold py-3 rounded-full transition-all duration-200 hover:shadow-md active:scale-95">
                    구매하러 가기 →
                  </button>
                  <button className="w-12 h-12 bg-cream-100 hover:bg-peach-100 border-2 border-cream-300 hover:border-peach-300 rounded-full flex items-center justify-center text-xl transition-all duration-200 hover:scale-110">
                    🤍
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-3xl shadow-card border border-cream-200 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-warm-brown">
              실제 사용 후기 💬
            </h2>
            <span className="text-warm-muted text-sm">총 {product.reviews.toLocaleString()}개</span>
          </div>

          {/* Rating summary */}
          <div className="flex items-center gap-6 p-5 bg-cream-100 rounded-2xl mb-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-warm-brown">{product.rating}</div>
              <StarRating rating={product.rating} />
              <div className="text-warm-muted text-xs mt-1">평균 평점</div>
            </div>
            <div className="flex-1 space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 6 : star === 2 ? 1 : 1;
                return (
                  <div key={star} className="flex items-center gap-2 text-xs">
                    <span className="text-warm-muted w-4">{star}</span>
                    <span className="text-amber-400">★</span>
                    <div className="flex-1 bg-cream-300 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-warm-muted w-7 text-right">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Review cards */}
          <div className="space-y-4">
            {mockReviews.map((review, i) => (
              <div key={i} className="border border-cream-200 rounded-2xl p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="font-bold text-warm-brown text-sm">{review.user}</span>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[...Array(review.rating)].map((_, j) => (
                        <span key={j} className="text-amber-400 text-xs">★</span>
                      ))}
                    </div>
                  </div>
                  <span className="text-warm-muted text-xs">{review.date}</span>
                </div>
                <p className="text-warm-brown text-sm leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-5 border-2 border-cream-300 hover:border-peach-300 text-warm-muted hover:text-peach-500 font-semibold text-sm py-3 rounded-full transition-all duration-200">
            리뷰 더 보기
          </button>
        </div>
      </section>

      {/* Related Products */}
      {otherRelated.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-1 h-6 bg-gradient-to-b from-peach-400 to-rose-muted rounded-full" />
            <h2 className="text-xl font-bold text-warm-brown">함께 보면 좋은 제품 ✨</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherRelated.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
