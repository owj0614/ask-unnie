"use client";

import { useState } from "react";

interface SearchBarProps {
  size?: "default" | "large";
}

export default function SearchBar({ size = "default" }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const suggestions = ["COSRX 에센스", "달팽이 크림", "선크림 추천", "레티놀 세럼", "비타민C"];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      alert(`"${query}" 검색 중... (데모)`);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSearch} className="relative">
        <div
          className={`
            flex items-center bg-white rounded-full border-2 transition-all duration-300
            ${isFocused ? "border-peach-400 shadow-search" : "border-cream-300 shadow-card"}
            ${size === "large" ? "px-6 py-4" : "px-5 py-3"}
          `}
        >
          {/* Search Icon */}
          <svg
            className={`flex-shrink-0 text-warm-muted transition-colors duration-200 ${isFocused ? "text-peach-400" : ""} ${size === "large" ? "w-6 h-6" : "w-5 h-5"}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>

          {/* Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
            placeholder="제품, 브랜드, 성분을 검색해보세요..."
            className={`
              flex-1 mx-3 bg-transparent outline-none text-warm-brown placeholder-warm-muted/60
              ${size === "large" ? "text-base" : "text-sm"}
            `}
          />

          {/* Clear button */}
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-warm-muted hover:text-peach-400 mr-2 transition-colors"
              aria-label="검색어 지우기"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className={`
              flex-shrink-0 bg-gradient-to-r from-peach-400 to-peach-500 hover:from-peach-500 hover:to-peach-600
              text-white font-semibold rounded-full transition-all duration-200 hover:shadow-md active:scale-95
              ${size === "large" ? "px-6 py-2.5 text-sm" : "px-4 py-1.5 text-xs"}
            `}
          >
            검색
          </button>
        </div>

        {/* Suggestions */}
        {isFocused && !query && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-card-hover border border-cream-300 overflow-hidden z-10">
            <div className="px-4 py-2 text-xs font-semibold text-warm-muted border-b border-cream-200">
              인기 검색어
            </div>
            {suggestions.map((suggestion, i) => (
              <button
                key={i}
                type="button"
                onMouseDown={() => setQuery(suggestion)}
                className="w-full text-left px-4 py-2.5 text-sm text-warm-brown hover:bg-cream-100 transition-colors flex items-center gap-2"
              >
                <span className="text-peach-400">🔥</span>
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
