import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tips = [
  {
    emoji: "🌅",
    category: "아침 루틴",
    title: "K-뷰티 아침 스킨케어 루틴 완벽 가이드",
    desc: "클렌저부터 선크림까지, 피부 전문가가 추천하는 아침 루틴 순서를 알려드려요.",
    tags: ["#아침루틴", "#선크림", "#보습"],
    readTime: "5분",
    bgColor: "from-orange-50 to-yellow-50",
    border: "border-orange-200",
  },
  {
    emoji: "🌙",
    category: "저녁 루틴",
    title: "자는 동안 피부 재생! 저녁 스킨케어 루틴",
    desc: "수면 중 피부 재생 골든타임을 활용한 저녁 루틴으로 다음 날 아침 피부가 달라져요.",
    tags: ["#저녁루틴", "#수면팩", "#레티놀"],
    readTime: "7분",
    bgColor: "from-indigo-50 to-violet-50",
    border: "border-indigo-200",
  },
  {
    emoji: "🔬",
    category: "성분 분석",
    title: "나이아신아마이드 vs 비타민C, 어떤 걸 써야 할까?",
    desc: "피부 미백을 원한다면 꼭 알아야 할 두 성분의 차이와 올바른 사용법을 비교해드려요.",
    tags: ["#나이아신아마이드", "#비타민C", "#미백"],
    readTime: "8분",
    bgColor: "from-emerald-50 to-teal-50",
    border: "border-emerald-200",
  },
  {
    emoji: "💧",
    category: "수분 케어",
    title: "건성 vs 지성 피부, 맞춤 수분 케어 방법",
    desc: "피부 타입별로 다른 수분 공급 방법과 제품 선택 팁을 상세하게 알려드려요.",
    tags: ["#건성피부", "#지성피부", "#수분크림"],
    readTime: "6분",
    bgColor: "from-blue-50 to-sky-50",
    border: "border-blue-200",
  },
  {
    emoji: "☀️",
    category: "선케어",
    title: "SPF 50+이면 다 같은 거 아닌가요? 선크림 완전 정복",
    desc: "PA등급, 화학적/물리적 자외선 차단제의 차이, 올바른 덧바르기 방법까지 한 번에.",
    tags: ["#선크림", "#SPF", "#자외선차단"],
    readTime: "9분",
    bgColor: "from-amber-50 to-orange-50",
    border: "border-amber-200",
  },
  {
    emoji: "🌿",
    category: "트러블 케어",
    title: "트러블 피부를 위한 K-뷰티 진정 루틴",
    desc: "뾰루지, 홍조, 민감성 피부를 가진 분들을 위한 저자극 성분과 루틴 추천.",
    tags: ["#트러블케어", "#진정", "#민감성"],
    readTime: "7분",
    bgColor: "from-green-50 to-emerald-50",
    border: "border-green-200",
  },
];

export default function BeautyTipsPage() {
  return (
    <div className="min-h-screen bg-cream-100">
      <Navbar />

      {/* Header */}
      <section className="bg-hero-gradient py-12 px-4 sm:px-6 lg:px-8 border-b border-cream-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-warm-muted mb-3">
            <Link href="/" className="hover:text-peach-500 transition-colors">홈</Link>
            <span>›</span>
            <span className="text-warm-brown font-medium">뷰티팁</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-warm-brown mb-2">
            언니의 뷰티팁 🌸
          </h1>
          <p className="text-warm-muted">
            피부 전문가가 직접 알려주는 K-뷰티 꿀팁 모음
          </p>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip) => (
            <article
              key={tip.title}
              className={`bg-gradient-to-br ${tip.bgColor} border ${tip.border} rounded-3xl p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1 cursor-pointer group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-bold text-warm-muted uppercase tracking-wider">
                    {tip.category}
                  </span>
                  <div className="flex items-center gap-1 text-warm-muted text-xs mt-0.5">
                    <span>⏱</span>
                    <span>읽는 시간 {tip.readTime}</span>
                  </div>
                </div>
                <span className="text-4xl">{tip.emoji}</span>
              </div>

              <h2 className="text-warm-brown font-bold text-base leading-snug mb-2 group-hover:text-peach-500 transition-colors">
                {tip.title}
              </h2>
              <p className="text-warm-muted text-sm leading-relaxed mb-4 line-clamp-2">
                {tip.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {tip.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/70 text-warm-muted text-xs px-2.5 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button className="text-peach-500 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                읽어보기
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
