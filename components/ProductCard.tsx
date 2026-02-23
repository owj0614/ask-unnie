"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.floor(rating)
              ? "text-amber-400"
              : star - 0.5 <= rating
              ? "text-amber-300"
              : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <Link href={`/product/${product.id}`} className="block group">
      <div className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 cursor-pointer border border-cream-200 flex flex-col h-full">
        {/* Image area with emoji */}
        <div
          className={`relative h-44 bg-gradient-to-br ${product.bgColor} flex items-center justify-center overflow-hidden`}
        >
          <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/20 rounded-full" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/20 rounded-full" />

          <span className="text-6xl relative z-10 drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
            {product.emoji}
          </span>

          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
            className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-all duration-200 hover:scale-110"
            aria-label="찜하기"
          >
            <span className={`text-sm transition-all duration-200 ${isWishlisted ? "scale-125" : ""}`}>
              {isWishlisted ? "❤️" : "🤍"}
            </span>
          </button>

          <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-sm text-warm-brown text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {product.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <p className="text-peach-500 text-xs font-bold uppercase tracking-wider mb-1">
            {product.brand}
          </p>
          <h3 className="text-warm-brown font-bold text-sm leading-snug mb-2 line-clamp-2 flex-1">
            {product.name}
          </h3>

          <div className="flex items-center gap-1.5 mb-3">
            <StarRating rating={product.rating} />
            <span className="text-amber-500 text-xs font-bold">{product.rating}</span>
            <span className="text-warm-muted text-xs">({product.reviews?.toLocaleString() ?? '0'})</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="bg-cream-200 text-warm-muted text-xs px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-cream-200">
            <span className="text-warm-brown font-bold text-base">
              ₩{product.price.toLocaleString()}
            </span>
            <span className="bg-peach-100 group-hover:bg-peach-400 text-peach-600 group-hover:text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200">
              자세히 보기
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
