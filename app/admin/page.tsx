import { supabase } from "@/lib/supabase";
import AdminClient, { type TrendingProduct } from "./AdminClient";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: { token?: string };
}

export default async function AdminPage({ searchParams }: Props) {
  const { token } = searchParams;
  const adminSecret = process.env.ADMIN_SECRET;

  // 인증 실패 시 로그인 폼 표시
  if (!adminSecret || token !== adminSecret) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-lg p-10 w-full max-w-md text-center">
          <p className="text-5xl mb-4">🔒</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">관리자 전용 페이지</h1>
          <p className="text-gray-400 text-sm mb-6">
            URL에 <code className="bg-gray-100 px-1.5 py-0.5 rounded text-pink-500">?token=비밀번호</code>를 붙여서 접속하세요
          </p>
          <p className="text-gray-300 text-xs">
            예: /admin?token=your_admin_secret
          </p>
        </div>
      </div>
    );
  }

  // 상태별 제품 목록 fetch
  const [
    { data: pending, error: e1 },
    { data: approved, error: e2 },
    { data: rejected, error: e3 },
  ] = await Promise.all([
    supabase
      .from("trending_products")
      .select("*")
      .eq("status", "pending")
      .order("trend_score", { ascending: false }),
    supabase
      .from("trending_products")
      .select("*")
      .eq("status", "approved")
      .order("approved_at", { ascending: false }),
    supabase
      .from("trending_products")
      .select("*")
      .eq("status", "rejected")
      .order("collected_at", { ascending: false }),
  ]);

  const dbError = e1 || e2 || e3;
  if (dbError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-lg p-10 w-full max-w-lg text-center">
          <p className="text-5xl mb-4">❌</p>
          <h1 className="text-xl font-bold text-red-600 mb-2">Supabase 오류</h1>
          <pre className="text-left text-sm bg-gray-100 p-4 rounded-xl text-red-700 overflow-auto">
            {JSON.stringify(dbError, null, 2)}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <AdminClient
      pending={(pending ?? []) as TrendingProduct[]}
      approved={(approved ?? []) as TrendingProduct[]}
      rejected={(rejected ?? []) as TrendingProduct[]}
      token={token}
    />
  );
}
