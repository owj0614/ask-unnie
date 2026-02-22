export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  rating: number;
  reviews: number;
  price: number;
  tags: string[];
  emoji: string;
  bgColor: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "어드밴스드 스네일 96 뮤신 파워 에센스",
    brand: "COSRX",
    category: "에센스",
    rating: 4.9,
    reviews: 12480,
    price: 25000,
    tags: ["#보습", "#재생", "#달팽이"],
    emoji: "🐌",
    bgColor: "from-green-100 to-emerald-100",
    description: "96% 달팽이 뮤신으로 피부 재생을 도와주는 베스트셀러 에센스",
  },
  {
    id: 2,
    name: "워터 슬리핑 마스크",
    brand: "Laneige",
    category: "마스크",
    rating: 4.8,
    reviews: 9870,
    price: 38000,
    tags: ["#수분", "#수면팩", "#아침피부"],
    emoji: "💧",
    bgColor: "from-blue-100 to-sky-100",
    description: "자는 동안 피부 수분을 집중 공급하는 슬리핑 마스크",
  },
  {
    id: 3,
    name: "그린티 씨드 세럼",
    brand: "Innisfree",
    category: "세럼",
    rating: 4.7,
    reviews: 8230,
    price: 22000,
    tags: ["#녹차", "#수분", "#청량함"],
    emoji: "🍵",
    bgColor: "from-green-100 to-lime-100",
    description: "제주 녹차 성분으로 피부 수분 밸런스를 맞춰주는 세럼",
  },
  {
    id: 4,
    name: "AHA/BHA 클래리파잉 트리트먼트 토너",
    brand: "Some By Mi",
    category: "토너",
    rating: 4.8,
    reviews: 11200,
    price: 19800,
    tags: ["#각질케어", "#트러블", "#AHA"],
    emoji: "✨",
    bgColor: "from-yellow-100 to-amber-100",
    description: "30일 트러블 집중 케어를 위한 산 성분 토너",
  },
  {
    id: 5,
    name: "퍼스트 케어 액티베이팅 세럼",
    brand: "Sulwhasoo",
    category: "세럼",
    rating: 4.9,
    reviews: 6540,
    price: 78000,
    tags: ["#한방", "#프리미엄", "#안티에이징"],
    emoji: "🌿",
    bgColor: "from-amber-100 to-orange-100",
    description: "한방 성분으로 피부 본연의 힘을 끌어올리는 럭셔리 세럼",
  },
  {
    id: 6,
    name: "미러 글로우 쿠션",
    brand: "TIRTIR",
    category: "쿠션",
    rating: 4.8,
    reviews: 15600,
    price: 32000,
    tags: ["#글로우", "#커버력", "#쿠션"],
    emoji: "💄",
    bgColor: "from-pink-100 to-rose-100",
    description: "유리알 피부를 완성시켜주는 틱톡 바이럴 쿠션",
  },
  {
    id: 7,
    name: "수퍼 발란싱 클렌징 오일",
    brand: "Klairs",
    category: "클렌저",
    rating: 4.7,
    reviews: 7890,
    price: 28000,
    tags: ["#클렌징", "#무향", "#민감성"],
    emoji: "🌸",
    bgColor: "from-peach-100 to-rose-100",
    description: "민감한 피부를 위한 저자극 밸런싱 클렌징 오일",
  },
  {
    id: 8,
    name: "레티놀 인스턴트 퍼밍 세럼",
    brand: "Beauty of Joseon",
    category: "세럼",
    rating: 4.8,
    reviews: 10340,
    price: 18000,
    tags: ["#레티놀", "#탄력", "#고전미"],
    emoji: "🏺",
    bgColor: "from-orange-100 to-yellow-100",
    description: "조선 한방 성분과 레티놀이 만난 탄력 집중 케어 세럼",
  },
];

export const categories = [
  { name: "전체", emoji: "✨" },
  { name: "세럼", emoji: "💧" },
  { name: "에센스", emoji: "🌿" },
  { name: "토너", emoji: "🫙" },
  { name: "마스크", emoji: "🎭" },
  { name: "클렌저", emoji: "🧼" },
  { name: "쿠션", emoji: "💄" },
  { name: "선크림", emoji: "☀️" },
];
