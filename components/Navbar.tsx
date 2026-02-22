"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "홈", href: "/" },
    { label: "제품", href: "/products" },
    { label: "뷰티팁", href: "/beauty-tips" },
    { label: "리뷰", href: "/reviews" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-warm-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-peach-300 to-rose-soft flex items-center justify-center text-white text-sm font-bold shadow-sm group-hover:scale-110 transition-transform">
              U
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-peach-500 to-rose-muted bg-clip-text text-transparent">
              Ask Unnie
            </span>
            <span className="text-lg">✨</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`font-medium text-sm transition-colors duration-200 relative group
                  ${isActive(link.href) ? "text-peach-500" : "text-warm-muted hover:text-peach-500"}`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-peach-400 rounded-full transition-all duration-200
                    ${isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/products"
              className="text-warm-muted hover:text-peach-500 text-sm font-medium flex items-center gap-1 transition-colors"
            >
              <span>🔍</span>
              <span>검색</span>
            </Link>
            <button className="bg-peach-100 hover:bg-peach-200 text-peach-600 font-semibold text-sm px-4 py-2 rounded-full transition-all duration-200 hover:shadow-sm flex items-center gap-1">
              <span>🤍</span>
              <span>내 찜목록</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-warm-muted hover:text-peach-500 hover:bg-peach-50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="메뉴 열기"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current rounded transition-all duration-200 ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block h-0.5 bg-current rounded transition-all duration-200 ${isMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-current rounded transition-all duration-200 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-warm-border px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`font-medium text-base py-1 transition-colors
                ${isActive(link.href) ? "text-peach-500" : "text-warm-muted hover:text-peach-500"}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-warm-border my-1" />
          <button className="bg-peach-100 hover:bg-peach-200 text-peach-600 font-semibold text-sm px-4 py-2 rounded-full transition-colors w-fit flex items-center gap-1">
            <span>🤍</span>
            <span>내 찜목록</span>
          </button>
        </div>
      )}
    </nav>
  );
}
