import { NextResponse } from "next/server";
import { fetchNaverProducts } from "@/lib/naver";
import { supabase } from "@/lib/supabase";

// 네이버 고정 검색 쿼리
const NAVER_QUERIES = [
  "K뷰티 스킨케어 인기",
  "한국 화장품 베스트셀러",
  "K뷰티 세럼 추천",
  "K뷰티 선크림 인기",
  "K뷰티 토너 추천",
  "K뷰티 클렌징 인기",
];

// 구글 트렌드에서 한국 뷰티 관련 키워드 가져오기
async function getGoogleTrendsKeywords(): Promise<string[]> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const googleTrends = (await import("google-trends-api")) as any;
    const result = await googleTrends.default.dailyTrends({
      trendDate: new Date(),
      geo: "KR",
    });
    const data = JSON.parse(result);
    const searches =
      data?.default?.trendingSearchesDays?.[0]?.trendingSearches ?? [];

    const BEAUTY_KEYWORDS = [
      "화장", "피부", "뷰티", "스킨", "크림", "세럼",
      "마스크", "선크림", "토너", "에센스", "로션", "파운데이션",
    ];

    return searches
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((item: any) => item.title?.query as string)
      .filter(
        (term: string) =>
          term && BEAUTY_KEYWORDS.some((kw) => term.includes(kw))
      )
      .slice(0, 3);
  } catch {
    return [];
  }
}

// 유튜브에서 K뷰티 트렌딩 영상 키워드 가져오기
async function getYoutubeKeywords(): Promise<string[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey || apiKey.includes("여기에")) return [];

  try {
    const params = new URLSearchParams({
      part: "snippet",
      q: "K뷰티 제품 추천",
      type: "video",
      order: "viewCount",
      maxResults: "10",
      regionCode: "KR",
      relevanceLanguage: "ko",
      key: apiKey,
    });

    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${params}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (data.items ?? []).map((item: any) => item.snippet.title as string).slice(0, 3);
  } catch {
    return [];
  }
}

// Supabase에 제품 upsert (이미 있는 제품은 건드리지 않음)
async function upsertProduct(
  product: Awaited<ReturnType<typeof fetchNaverProducts>>[0],
  source: string,
  keyword: string,
  trendScore: number
) {
  const { error } = await supabase.from("trending_products").upsert(
    {
      external_id: product.productId,
      title: product.title,
      brand: product.brand,
      image_url: product.image,
      link: product.link,
      lowest_price: product.lowestPrice,
      mall_name: product.mallName,
      source,
      keyword,
      trend_score: trendScore,
      status: "pending",
      collected_at: new Date().toISOString(),
    },
    { onConflict: "external_id", ignoreDuplicates: true } // 이미 검토된 제품은 유지
  );
  return error;
}

function isAuthorized(req: Request): boolean {
  const authHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  const adminSecret = process.env.ADMIN_SECRET;
  return (
    (!!cronSecret && authHeader === `Bearer ${cronSecret}`) ||
    (!!adminSecret && authHeader === `Bearer ${adminSecret}`)
  );
}

// GET: Vercel cron 자동 실행
export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return runCollection();
}

// POST: 관리자 페이지에서 수동 실행
export async function POST(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return runCollection();
}

async function runCollection() {
  let inserted = 0;
  const errors: string[] = [];

  // 1. 네이버 고정 쿼리 수집
  for (const query of NAVER_QUERIES) {
    const products = await fetchNaverProducts(query, { display: 5 });
    for (const product of products) {
      const err = await upsertProduct(product, "naver", query, 1);
      if (err) errors.push(err.message);
      else inserted++;
    }
  }

  // 2. 구글 트렌드 키워드 → 네이버 검색
  const trendKeywords = await getGoogleTrendsKeywords();
  for (const keyword of trendKeywords) {
    const products = await fetchNaverProducts(`K뷰티 ${keyword}`, { display: 5 });
    for (const product of products) {
      const err = await upsertProduct(product, "google_trends", keyword, 3);
      if (err) errors.push(err.message);
      else inserted++;
    }
  }

  // 3. 유튜브 트렌딩 제목 → 네이버 검색
  const ytTitles = await getYoutubeKeywords();
  for (const title of ytTitles) {
    const products = await fetchNaverProducts(title, { display: 3 });
    for (const product of products) {
      const err = await upsertProduct(product, "youtube", title, 2);
      if (err) errors.push(err.message);
      else inserted++;
    }
  }

  return NextResponse.json({
    success: true,
    inserted,
    googleTrendsKeywords: trendKeywords,
    youtubeKeywords: ytTitles,
    errors: errors.length > 0 ? errors.slice(0, 5) : undefined,
  });
}
