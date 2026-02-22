import SearchBar from "./SearchBar";

export default function HeroSection() {
  const badges = ["🌸 트러블케어", "💧 수분크림", "☀️ 선크림", "✨ 세럼", "🌿 클렌저"];

  return (
    <section className="relative overflow-hidden bg-hero-gradient min-h-[560px] flex items-center">
      {/* Decorative background blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-peach-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-rose-soft/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cream-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* Floating decorative elements */}
      <div className="absolute top-12 left-[8%] text-4xl opacity-30 animate-float select-none pointer-events-none">🌸</div>
      <div className="absolute top-20 right-[12%] text-3xl opacity-25 animate-float-delay select-none pointer-events-none">💫</div>
      <div className="absolute bottom-16 left-[15%] text-2xl opacity-20 animate-float select-none pointer-events-none">✨</div>
      <div className="absolute bottom-12 right-[8%] text-4xl opacity-25 animate-float-delay select-none pointer-events-none">🌺</div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm border border-peach-200 text-peach-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 shadow-sm">
          <span className="w-1.5 h-1.5 bg-peach-400 rounded-full animate-pulse" />
          K-뷰티 정보의 모든 것
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-brown leading-tight mb-4">
          당신의 완벽한
          <br />
          <span className="bg-gradient-to-r from-peach-500 via-rose-muted to-peach-400 bg-clip-text text-transparent">
            K-뷰티
          </span>
          를 찾아드려요
          <span className="ml-2 inline-block">🌸</span>
        </h1>

        {/* Sub heading */}
        <p className="text-warm-muted text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          언니처럼 솔직하게, 전문가처럼 정확하게.
          <br className="hidden sm:block" />
          수천 가지 K-뷰티 제품 중 당신에게 맞는 것을 찾아보세요.
        </p>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar size="large" />
        </div>

        {/* Quick badge filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-warm-muted text-sm font-medium mr-1">빠른 검색:</span>
          {badges.map((badge) => (
            <button
              key={badge}
              className="bg-white/70 hover:bg-white border border-peach-200 hover:border-peach-300 text-warm-brown text-sm px-3 py-1 rounded-full transition-all duration-200 hover:shadow-sm hover:-translate-y-0.5 backdrop-blur-sm"
            >
              {badge}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
          {[
            { value: "12,000+", label: "등록 제품", emoji: "💄" },
            { value: "480,000+", label: "실제 리뷰", emoji: "⭐" },
            { value: "350+", label: "K-뷰티 브랜드", emoji: "🏷️" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-warm-brown">
                {stat.emoji} {stat.value}
              </div>
              <div className="text-warm-muted text-sm mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
