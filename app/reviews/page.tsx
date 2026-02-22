import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { StarRating } from "@/components/ProductCard";

const reviews = [
  { user: "뷰티인플루언서💄", product: products[0], rating: 5, date: "2025.06.15", text: "달팽이 에센스는 진짜 레전드예요. 한 달 써봤는데 피부 결이 확실히 부드러워졌고 트러블도 많이 줄었어요. K-뷰티 입문자분들한테 무조건 추천해요!", likes: 342 },
  { user: "스킨케어덕후🌸", product: products[5], rating: 5, date: "2025.06.14", text: "TIRTIR 쿠션 진짜 틱톡에서 보고 반신반의하며 샀는데 이거 실화예요? 커버력이 이 정도일 줄 몰랐어요. 자연스럽게 밀착되고 하루 종일 지속돼요.", likes: 289 },
  { user: "피부고민러🔬", product: products[3], rating: 4, date: "2025.06.13", text: "Some By Mi 토너 써보니까 각질 정리가 정말 잘 돼요. 처음엔 따가울까봐 걱정했는데 생각보다 순해서 깜짝 놀랐어요. 모공도 작아진 것 같아요.", likes: 198 },
  { user: "자연주의뷰티🌿", product: products[2], rating: 5, date: "2025.06.11", text: "이니스프리 그린티 세럼은 향도 너무 좋고 피부에 흡수가 정말 빨라요. 기름기 없이 촉촉하게 마무리돼서 여름에도 쓰기 딱 좋아요.", likes: 167 },
  { user: "K뷰티사랑해✨", product: products[7], rating: 5, date: "2025.06.10", text: "조선미녀 레티놀 세럼 한 달 사용 후기예요. 가격 대비 효과가 정말 놀라워요. 피부 탄력이 확실히 올라왔고 잔주름도 옅어진 것 같아요!", likes: 256 },
  { user: "미니멀뷰티💧", product: products[1], rating: 5, date: "2025.06.08", text: "라네즈 워터 슬리핑 마스크는 제 뷰티 루틴의 필수품이 됐어요. 바르고 자면 다음날 아침에 피부가 완전 다른 사람 같아요. 특히 건조한 계절에 최고예요.", likes: 312 },
];

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-cream-100">
      <Navbar />

      {/* Header */}
      <section className="bg-hero-gradient py-12 px-4 sm:px-6 lg:px-8 border-b border-cream-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-warm-muted mb-3">
            <Link href="/" className="hover:text-peach-500 transition-colors">홈</Link>
            <span>›</span>
            <span className="text-warm-brown font-medium">리뷰</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-warm-brown mb-2">
            실제 사용 후기 ⭐
          </h1>
          <p className="text-warm-muted">
            진짜 사용자들의 솔직한 K-뷰티 제품 후기
          </p>

          {/* Summary stats */}
          <div className="flex flex-wrap gap-6 mt-6">
            {[
              { emoji: "📝", value: "480,000+", label: "총 리뷰 수" },
              { emoji: "⭐", value: "4.8", label: "평균 평점" },
              { emoji: "👍", value: "96%", label: "추천율" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="text-2xl">{stat.emoji}</span>
                <div>
                  <div className="text-warm-brown font-bold text-lg leading-none">{stat.value}</div>
                  <div className="text-warm-muted text-xs">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-5">
          {reviews.map((review, i) => (
            <article
              key={i}
              className="bg-white rounded-3xl border border-cream-200 shadow-card p-6 hover:shadow-card-hover transition-shadow"
            >
              {/* Product reference */}
              <Link
                href={`/product/${review.product.id}`}
                className="flex items-center gap-3 mb-4 p-3 bg-cream-100 rounded-2xl hover:bg-peach-50 transition-colors group"
              >
                <span className="text-2xl">{review.product.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-peach-500 text-xs font-bold uppercase">{review.product.brand}</p>
                  <p className="text-warm-brown text-sm font-semibold truncate group-hover:text-peach-500 transition-colors">
                    {review.product.name}
                  </p>
                </div>
                <svg className="w-4 h-4 text-warm-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Reviewer info */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-bold text-warm-brown text-sm">{review.user}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <StarRating rating={review.rating} />
                    <span className="text-amber-500 text-xs font-bold">{review.rating}.0</span>
                  </div>
                </div>
                <span className="text-warm-muted text-xs">{review.date}</span>
              </div>

              {/* Review text */}
              <p className="text-warm-brown text-sm leading-relaxed mb-4">
                {review.text}
              </p>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-3 border-t border-cream-200">
                <button className="flex items-center gap-1.5 text-warm-muted hover:text-peach-500 text-sm transition-colors">
                  <span>👍</span>
                  <span>도움돼요 {review.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-warm-muted hover:text-warm-brown text-sm transition-colors">
                  <span>💬</span>
                  <span>댓글</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="bg-white border-2 border-peach-200 hover:border-peach-400 text-peach-500 hover:bg-peach-50 font-semibold text-sm px-8 py-3 rounded-full transition-all duration-200 hover:shadow-sm">
            리뷰 더 보기
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
