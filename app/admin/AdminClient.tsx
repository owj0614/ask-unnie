"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { approveProduct, rejectProduct, resetToPending } from "./actions";

export interface TrendingProduct {
  id: number;
  external_id: string;
  title: string;
  brand: string | null;
  image_url: string | null;
  link: string | null;
  lowest_price: number | null;
  mall_name: string | null;
  source: string;
  keyword: string | null;
  trend_score: number;
  status: string;
  collected_at: string;
  approved_at: string | null;
}

const SOURCE_BADGE: Record<string, { label: string; cls: string }> = {
  naver:         { label: "네이버",     cls: "bg-green-100 text-green-700" },
  google_trends: { label: "구글트렌드", cls: "bg-blue-100 text-blue-700" },
  youtube:       { label: "유튜브",     cls: "bg-red-100 text-red-700" },
};

function ProductCard({
  product,
  tab,
  token,
}: {
  product: TrendingProduct;
  tab: string;
  token: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [imgError, setImgError] = useState(false);

  const badge = SOURCE_BADGE[product.source] ?? { label: product.source, cls: "bg-gray-100 text-gray-600" };

  const act = (fn: () => Promise<void>) =>
    startTransition(async () => { await fn(); router.refresh(); });

  return (
    <div className={`bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-opacity ${isPending ? "opacity-40 pointer-events-none" : ""}`}>
      {/* 이미지 */}
      <div className="relative h-40 bg-gray-100">
        {product.image_url && !imgError ? (
          <Image
            src={product.image_url}
            alt={product.title}
            fill
            className="object-cover"
            onError={() => setImgError(true)}
            sizes="260px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🛍️</div>
        )}
        <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full ${badge.cls}`}>
          {badge.label}
        </span>
        {product.trend_score >= 3 && (
          <span className="absolute top-2 right-2 bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">
            🔥 트렌드
          </span>
        )}
      </div>

      {/* 정보 */}
      <div className="p-3">
        {product.brand && (
          <p className="text-pink-500 text-xs font-bold mb-0.5 truncate">{product.brand}</p>
        )}
        <h3 className="text-gray-800 text-sm font-semibold line-clamp-2 mb-1 min-h-[2.5rem]">
          {product.title}
        </h3>
        {product.keyword && (
          <p className="text-gray-400 text-xs mb-1 truncate">키워드: {product.keyword}</p>
        )}
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-800 font-bold text-sm">
            {product.lowest_price ? `₩${product.lowest_price.toLocaleString()}` : "-"}
          </span>
          {product.mall_name && (
            <span className="text-gray-400 text-xs">{product.mall_name}</span>
          )}
        </div>

        {/* 버튼 */}
        <div className="flex gap-2">
          {tab === "pending" && (
            <>
              <button
                onClick={() => act(() => approveProduct(token, product.id))}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white text-sm font-bold py-1.5 rounded-lg transition-colors"
              >
                ✓ 승인
              </button>
              <button
                onClick={() => act(() => rejectProduct(token, product.id))}
                className="flex-1 bg-red-400 hover:bg-red-500 text-white text-sm font-bold py-1.5 rounded-lg transition-colors"
              >
                ✗ 거절
              </button>
            </>
          )}
          {(tab === "approved" || tab === "rejected") && (
            <button
              onClick={() => act(() => resetToPending(token, product.id))}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold py-1.5 rounded-lg transition-colors"
            >
              ↩ 대기로 되돌리기
            </button>
          )}
          {product.link && (
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm rounded-lg transition-colors"
            >
              🔗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminClient({
  pending,
  approved,
  rejected,
  token,
}: {
  pending: TrendingProduct[];
  approved: TrendingProduct[];
  rejected: TrendingProduct[];
  token: string;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"pending" | "approved" | "rejected">("pending");
  const [isCollecting, setIsCollecting] = useState(false);
  const [collectMsg, setCollectMsg] = useState("");

  const tabs = [
    { key: "pending" as const,  label: "대기중",  count: pending.length,  dot: "bg-amber-400" },
    { key: "approved" as const, label: "승인됨",  count: approved.length, dot: "bg-green-500" },
    { key: "rejected" as const, label: "거절됨",  count: rejected.length, dot: "bg-red-400" },
  ];

  const currentList =
    activeTab === "pending" ? pending :
    activeTab === "approved" ? approved : rejected;

  async function handleCollect() {
    setIsCollecting(true);
    setCollectMsg("");
    try {
      const res = await fetch("/api/collect-trends", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCollectMsg(
        data.success
          ? `✅ 수집 완료! 신규 ${data.inserted}개 추가됨`
          : "❌ 수집 중 오류가 발생했어요"
      );
      router.refresh();
    } catch {
      setCollectMsg("❌ 네트워크 오류가 발생했어요");
    } finally {
      setIsCollecting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">🛡️ 관리자 대시보드</h1>
            <p className="text-gray-400 text-sm mt-0.5">K-뷰티 인기 제품 수집 & 승인 관리</p>
          </div>
          <div className="flex items-center gap-3">
            {collectMsg && (
              <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
                {collectMsg}
              </span>
            )}
            <button
              onClick={handleCollect}
              disabled={isCollecting}
              className="bg-pink-500 hover:bg-pink-600 disabled:opacity-50 text-white font-bold text-sm px-5 py-2 rounded-full transition-colors"
            >
              {isCollecting ? "수집 중..." : "🔄 지금 수집하기"}
            </button>
          </div>
        </div>
      </header>

      {/* 탭 + 통계 */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex gap-3 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all ${
                activeTab === tab.key
                  ? "bg-gray-800 border-gray-800 text-white"
                  : "bg-white border-gray-200 text-gray-500 hover:border-gray-400"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${tab.dot}`} />
              {tab.label}
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                activeTab === tab.key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600"
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* 제품 그리드 */}
        {currentList.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-3">📭</p>
            <p className="font-semibold">
              {activeTab === "pending" ? "대기 중인 제품이 없어요. \"지금 수집하기\"를 눌러보세요!" :
               activeTab === "approved" ? "승인된 제품이 없어요." : "거절된 제품이 없어요."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {currentList.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                tab={activeTab}
                token={token}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
