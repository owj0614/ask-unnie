const NAVER_SHOP_URL = "https://openapi.naver.com/v1/search/shop.json";

export interface NaverProduct {
  productId: string;
  title: string;
  brand: string;
  mallName: string;
  link: string;
  image: string;
  lowestPrice: number | null;
}

function stripHtml(str: string) {
  return str.replace(/<[^>]*>/g, "");
}

export async function fetchNaverProducts(
  query: string,
  { display = 10, sort = "sim" }: { display?: number; sort?: string } = {}
): Promise<NaverProduct[]> {
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;
  if (!clientId || !clientSecret) return [];

  const params = new URLSearchParams({ query, display: String(display), sort });

  try {
    const res = await fetch(`${NAVER_SHOP_URL}?${params}`, {
      headers: {
        "X-Naver-Client-Id": clientId,
        "X-Naver-Client-Secret": clientSecret,
      },
      cache: "no-store",
    });
    if (!res.ok) return [];

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (data.items ?? []).map((item: any) => ({
      productId: item.productId,
      title: stripHtml(item.title),
      brand: item.brand || item.maker,
      mallName: item.mallName,
      link: item.link,
      image: item.image,
      lowestPrice: item.lprice ? Number(item.lprice) : null,
    }));
  } catch {
    return [];
  }
}
