"use client";

import { useState } from "react";
import Image from "next/image";
import type { TrendingProduct } from "@/app/admin/AdminClient";

export default function TrendingProductCard({ product }: { product: TrendingProduct }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={product.link ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="block group bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 border border-cream-200 flex flex-col h-full"
    >
      {/* 이미지 */}
      <div className="relative h-44 bg-cream-100 overflow-hidden">
        {product.image_url && !imgError ? (
          <Image
            src={product.image_url}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-cream-100">
            🛍️
          </div>
        )}
        {product.mall_name && (
          <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-sm text-warm-brown text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {product.mall_name}
          </div>
        )}
      </div>

      {/* 정보 */}
      <div className="p-4 flex flex-col flex-1">
        {product.brand && (
          <p className="text-peach-500 text-xs font-bold uppercase tracking-wider mb-1 truncate">
            {product.brand}
          </p>
        )}
        <h3 className="text-warm-brown font-bold text-sm leading-snug mb-3 line-clamp-2 flex-1">
          {product.title}
        </h3>

        <div className="flex items-center justify-between pt-2 border-t border-cream-200">
          <span className="text-warm-brown font-bold text-base">
            {product.lowest_price ? `₩${product.lowest_price.toLocaleString()}` : "가격 문의"}
          </span>
          <span className="bg-peach-100 group-hover:bg-peach-400 text-peach-600 group-hover:text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-200">
            구매 →
          </span>
        </div>
      </div>
    </a>
  );
}
