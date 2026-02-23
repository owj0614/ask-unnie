import { NextRequest, NextResponse } from "next/server";

const NAVER_API_URL = "https://openapi.naver.com/v1/search/shop.json";

// 네이버 쇼핑 API 응답 타입
interface NaverShopItem {
  title: string;
  link: string;
  image: string;
  lprice: string;
  hprice: string;
  mallName: string;
  productId: string;
  productType: string;
  brand: string;
  maker: string;
  category1: string;
  category2: string;
  category3: string;
  category4: string;
}

interface NaverShopResponse {
  lastBuildDate: string;
  total: number;
  start: number;
  display: number;
  items: NaverShopItem[];
}

// 네이버 API 응답 title에 포함된 HTML 태그 제거 (<b>, </b> 등)
function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, "");
}

export async function GET(req: NextRequest) {
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.json(
      { error: "네이버 API 키가 설정되지 않았습니다." },
      { status: 500 }
    );
  }

  const { searchParams } = req.nextUrl;
  const query = searchParams.get("q") || "K뷰티 인기";
  const display = Math.min(Number(searchParams.get("display") || "20"), 100);
  const start = Math.max(Number(searchParams.get("start") || "1"), 1);
  // sim(정확도순) | date(날짜순) | asc(가격 낮은순) | dsc(가격 높은순)
  const sort = searchParams.get("sort") || "sim";

  const params = new URLSearchParams({
    query,
    display: String(display),
    start: String(start),
    sort,
  });

  const naverRes = await fetch(`${NAVER_API_URL}?${params}`, {
    headers: {
      "X-Naver-Client-Id": clientId,
      "X-Naver-Client-Secret": clientSecret,
    },
    // 서버에서 캐시 없이 항상 최신 데이터
    cache: "no-store",
  });

  if (!naverRes.ok) {
    const errorText = await naverRes.text();
    return NextResponse.json(
      { error: "네이버 API 요청 실패", detail: errorText },
      { status: naverRes.status }
    );
  }

  const data: NaverShopResponse = await naverRes.json();

  // 클라이언트에 내려줄 때 title의 HTML 태그 제거
  const items = data.items.map((item) => ({
    productId: item.productId,
    title: stripHtml(item.title),
    brand: item.brand || item.maker,
    mallName: item.mallName,
    link: item.link,
    image: item.image,
    lowestPrice: item.lprice ? Number(item.lprice) : null,
    highestPrice: item.hprice ? Number(item.hprice) : null,
    category1: item.category1,
    category2: item.category2,
    category3: item.category3,
  }));

  return NextResponse.json({
    total: data.total,
    display: data.display,
    start: data.start,
    items,
  });
}
