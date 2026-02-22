export default function Footer() {
  const footerLinks = {
    서비스: ["제품 검색", "브랜드별 보기", "성분 분석", "뷰티 루틴"],
    정보: ["언니에게 물어보기", "뷰티팁", "K-뷰티 뉴스", "이벤트"],
    고객지원: ["FAQ", "문의하기", "제품 등록 요청", "이용약관"],
  };

  const socialLinks = [
    { name: "인스타그램", emoji: "📸", href: "#" },
    { name: "유튜브", emoji: "▶️", href: "#" },
    { name: "틱톡", emoji: "🎵", href: "#" },
    { name: "블로그", emoji: "📝", href: "#" },
  ];

  return (
    <footer className="bg-peach-50 border-t border-warm-border">
      {/* Newsletter CTA */}
      <div className="bg-gradient-to-r from-peach-400 to-rose-muted py-10 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h3 className="text-2xl font-bold mb-2">
            최신 K-뷰티 트렌드를 받아보세요! 💌
          </h3>
          <p className="text-white/80 text-sm mb-6">
            매주 언니가 직접 엄선한 뷰티 정보를 이메일로 보내드려요
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="이메일 주소를 입력해주세요"
              className="flex-1 px-4 py-2.5 rounded-full text-warm-brown text-sm outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-peach-500 font-bold text-sm px-6 py-2.5 rounded-full hover:bg-cream-50 transition-colors whitespace-nowrap">
              구독하기
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-peach-300 to-rose-soft flex items-center justify-center text-white text-sm font-bold">
                U
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-peach-500 to-rose-muted bg-clip-text text-transparent">
                Ask Unnie
              </span>
              <span>✨</span>
            </div>
            <p className="text-warm-muted text-sm leading-relaxed mb-4 max-w-xs">
              언니처럼 솔직하게, 전문가처럼 정확하게.
              <br />
              당신의 K-뷰티 여정을 함께합니다.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-9 h-9 bg-white border border-warm-border rounded-full flex items-center justify-center text-base hover:border-peach-300 hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  {social.emoji}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-warm-brown font-bold text-sm mb-3">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-warm-muted text-sm hover:text-peach-500 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-warm-border py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-warm-muted text-xs">
            © 2025 Ask Unnie. K-뷰티 정보 플랫폼. 모든 권리 보유.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-warm-muted text-xs hover:text-peach-500 transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="text-warm-muted text-xs hover:text-peach-500 transition-colors">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
