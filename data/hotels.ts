import type { OfferRegion } from './offer-regions';

export type HotelRateOption = {
  date: string;
  detail: string;
  price: string;
  unit?: string;
};

export type HotelOffer = {
  id: string;
  hotel: string;
  englishName: string;
  city: string;
  cityEnglish: string;
  region?: OfferRegion;
  checkIn?: string;
  homepage?: boolean;
  checkOut?: string;
  dateLabel?: string;
  expiresOn?: string;
  expiresAt?: string;
  expiresMonth?: string;
  room: string;
  breakfast?: string;
  price: string;
  priceUnit?: string;
  referencePrice?: string;
  stock?: number;
  recommendation?: number;
  featured?: boolean;
  highlight?: string;
  filterDates?: string[];
  availableDates?: string[];
  rateOptions?: HotelRateOption[];
  status: 'available' | 'limited' | 'soldout';
  image?: string;
  imageViewport?: { x: number; y: number; width: number; height: number; sourceWidth: number; sourceHeight: number };
};

export function isHotelOfferCurrent(offer: HotelOffer, today: string): boolean {
  if (offer.status === 'soldout') return false;
  if (offer.expiresAt && Date.now() >= Date.parse(offer.expiresAt)) return false;
  if (!today) return true;
  if (offer.availableDates && !offer.availableDates.some((date) => date >= today)) return false;
  if (offer.expiresMonth) return offer.expiresMonth >= today.slice(0, 7);
  const expiry = offer.expiresOn || offer.checkIn;
  return !expiry || expiry >= today;
}

export function formatAvailableHotelDates(dates: string[], today: string): string {
  const months = new Map<string, string[]>();
  for (const date of [...new Set(dates)].filter((date) => date >= today).sort()) {
    const month = date.slice(0, 7);
    months.set(month, [...(months.get(month) || []), String(Number(date.slice(8)))]);
  }
  return [...months].map(([month, days]) =>
    `${month.slice(0, 4)}年${Number(month.slice(5))}月${days.join('、')}日`
  ).join('；') || '暂无可预约日期';
}

// 仅收录用户明确说“加入主页特价”的房源；其他资料保留在内部清单。
// 有截止日的项目会在日期过后自动从首页隐藏。
export const hotelOffers: HotelOffer[] = [
  {
    "id": "mo-mandarin-bay-king-dec28-pkg-2026",
    "hotel": "澳门文华东方酒店",
    "englishName": "MANDARIN ORIENTAL MACAU",
    "city": "澳门",
    "cityEnglish": "MACAU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-28"
    ],
    "expiresOn": "2026-12-28",
    "room": "湾海景大床房",
    "breakfast": "双早",
    "price": "2998",
    "priceUnit": "人民币 / 两晚",
    "status": "available",
    "checkIn": "2026-12-28",
    "checkOut": "2026-12-30",
    "filterDates": [
      "2026-12-28",
      "2026-12-29"
    ],
    "dateLabel": "12月28日入住至30日退房 · 连住两晚",
    "highlight": "¥1,499／晚 · 两晚连住",
    "featured": true,
    "recommendation": 110
  },
  {
    "id": "hk-centric-high-floor-harbour-dec31-2026",
    "hotel": "香港维港凯悦尚萃酒店",
    "englishName": "HYATT CENTRIC VICTORIA HARBOUR HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "高层海景房",
    "breakfast": "含早餐",
    "price": "2639",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "featured": true,
    "recommendation": 106
  },
  {
    "id": "gz-w-fantastic-nobf-dec18-2026",
    "hotel": "广州W酒店",
    "englishName": "W GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "奇幻套房",
    "breakfast": "无早",
    "price": "1858",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "featured": true,
    "recommendation": 105
  },
  {
    "id": "gz-w-fantastic-bf-dec18-2026",
    "hotel": "广州W酒店",
    "englishName": "W GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "奇幻套房",
    "breakfast": "双早",
    "price": "1968",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-fairfield-dameisha-dec19-2026",
    "hotel": "深圳大梅沙万枫酒店",
    "englishName": "FAIRFIELD BY MARRIOTT SHENZHEN DAMEISHA",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "大床房",
    "breakfast": "双早",
    "price": "580",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-futian-shangrila-dec19-2026",
    "hotel": "深圳福田香格里拉",
    "englishName": "FUTIAN SHANGRI-LA SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "房型请询",
    "breakfast": "双早",
    "price": "1320",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-airport-hyatt-dec19-2026",
    "hotel": "深圳机场凯悦酒店",
    "englishName": "HYATT REGENCY SHENZHEN AIRPORT",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "房型请询",
    "breakfast": "双早",
    "price": "700",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-airport-hyatt-airport-view-dec20-2026",
    "hotel": "深圳机场凯悦酒店",
    "englishName": "HYATT REGENCY SHENZHEN AIRPORT",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-20"
    ],
    "expiresOn": "2026-12-20",
    "room": "空港景观大床房",
    "breakfast": "双早",
    "price": "680",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-airport-hyatt-suite-dec20-2026",
    "hotel": "深圳机场凯悦酒店",
    "englishName": "HYATT REGENCY SHENZHEN AIRPORT",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-20"
    ],
    "expiresOn": "2026-12-20",
    "room": "套房",
    "breakfast": "双早",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sh-banyan-tree-bund-dec20-21-2026",
    "hotel": "上海外滩悦榕庄",
    "englishName": "BANYAN TREE SHANGHAI ON THE BUND",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-20",
      "2026-12-21"
    ],
    "expiresOn": "2026-12-21",
    "room": "外滩全江景大床房",
    "breakfast": "双早",
    "price": "2199",
    "priceUnit": "人民币 / 晚",
    "status": "limited",
    "dateLabel": "12月20日或21日入住 · 任选一晚",
    "stock": 1
  },
  {
    "id": "hk-four-points-tung-chung-dec18-19-2026",
    "hotel": "香港东涌福朋喜来登酒店",
    "englishName": "FOUR POINTS HONG KONG TUNG CHUNG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18",
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "房型请询",
    "breakfast": "含早餐",
    "price": "1320",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "dateLabel": "12月18日或19日入住 · 任选一晚",
    "featured": true,
    "recommendation": 99,
    "highlight": "香港亚博演出日住宿"
  },
  {
    "id": "gz-nansha-lingnan-suite-dec18-2026",
    "hotel": "南沙岭南东方酒店",
    "englishName": "LN GARDEN HOTEL NANSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "木棉花豪华套房 · 实名入住",
    "breakfast": "双早",
    "price": "799",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-harbour-dec18-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "维港海景房",
    "breakfast": "双早",
    "price": "4730",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-harbour-dec19-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "维港海景房",
    "breakfast": "双早",
    "price": "4950",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-harbour-no-breakfast-dec18-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "维港景房",
    "breakfast": "无早",
    "price": "4608",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-superior-dec18-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "高级客房",
    "breakfast": "无早",
    "price": "3960",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-superior-two-nights-dec18-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "高级客房",
    "breakfast": "无早",
    "price": "9733",
    "priceUnit": "人民币 / 2晚总价",
    "status": "available",
    "checkIn": "2026-12-18",
    "checkOut": "2026-12-20",
    "dateLabel": "12月18日入住至20日退房 · 两晚打包"
  },
  {
    "id": "hk-ritz-sea-harbour-dec19-2026",
    "hotel": "香港丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "海景／维港大床房（具体房型请询）",
    "breakfast": "无早",
    "price": "3850",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-sea-king-dec18-2026",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "2750",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-sea-king-dec18-20-2026",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2026-12-20",
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "2860",
    "priceUnit": "人民币（计价请询）",
    "status": "available",
    "dateLabel": "12月18日至20日房期 · 可订日期及计价请询"
  },
  {
    "id": "hk-kimpton-sea-dec18-2026",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "海景房",
    "breakfast": "双早",
    "price": "2860",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-premium-twin-dec18-2026",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "尊享双床房",
    "breakfast": "双早",
    "price": "3080",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-sea-dec19-2026",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "海景房",
    "breakfast": "双早",
    "price": "3190",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-grand-stanford-harbour-dec18-2026",
    "hotel": "香港海景嘉福洲际酒店",
    "englishName": "INTERCONTINENTAL GRAND STANFORD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "维港大床房",
    "breakfast": "双早",
    "price": "2420",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-rosewood-sea-dec18-20-2026",
    "hotel": "香港瑰丽酒店",
    "englishName": "ROSEWOOD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "room": "雅尚海景房",
    "breakfast": "无早",
    "price": "6600",
    "priceUnit": "人民币（计价请询）",
    "status": "available",
    "dateLabel": "12月18日至20日房期 · 可订日期及计价请询",
    "expiresOn": "2026-12-20"
  },
  {
    "id": "hk-w-sea-dec18-20-2026",
    "hotel": "香港 W 酒店",
    "englishName": "W HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "room": "海景房",
    "breakfast": "双早",
    "price": "2640",
    "priceUnit": "人民币（计价请询）",
    "status": "available",
    "dateLabel": "12月18日至20日房期 · 可订日期及计价请询",
    "expiresOn": "2026-12-20"
  },
  {
    "id": "hk-marco-polo-dec18-20-2026",
    "hotel": "马哥孛罗香港酒店",
    "englishName": "MARCO POLO HONGKONG HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "room": "大床或双床（具体房型请询）",
    "price": "1978",
    "priceUnit": "人民币（计价请询）",
    "status": "available",
    "dateLabel": "12月18日至20日房期 · 可订日期及计价请询",
    "expiresOn": "2026-12-20"
  },
  {
    "id": "hk-grand-hyatt-city-dec19-2026",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "城景房",
    "price": "3178",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-grand-hyatt-tower-dec19-2026",
    "hotel": "广州富力君悦大酒店",
    "englishName": "GRAND HYATT GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "塔景房",
    "breakfast": "无早",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-grand-hyatt-tower-breakfast-dec19-2026",
    "hotel": "广州富力君悦大酒店",
    "englishName": "GRAND HYATT GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "塔景房",
    "breakfast": "双早",
    "price": "1210",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-river-suite-dec19-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "江景套房",
    "breakfast": "双早",
    "price": "1638",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "12月19日入住 · 翌日广马"
  },
  {
    "id": "gz-ritz-tower-dec19-2026",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "塔景房",
    "breakfast": "双早",
    "price": "2688",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-one-bedroom-dec26-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "单卧套房",
    "breakfast": "双早",
    "price": "1748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-executive-dec31-2026",
    "hotel": "广州白云万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "行政房",
    "breakfast": "双早",
    "price": "988",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-executive-suite-dec31-2026",
    "hotel": "广州白云万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "行政套房",
    "price": "1418",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-panoramic-suite-dec31-2026",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "全景套房",
    "price": "3728",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-suite-dec31-2026",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "套房（具体房型请询）",
    "price": "3948",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-executive-room-long-supply",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "room": "行政房 · 双人酒廊",
    "breakfast": "双早",
    "price": "1858",
    "priceUnit": "人民币 起 / 晚",
    "status": "available",
    "dateLabel": "长期供应 · 具体日期及房态请询"
  },
  {
    "id": "gz-ritz-tower-executive-suite-long-supply",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "room": "塔景行政套房 · 双人酒廊",
    "breakfast": "双早",
    "price": "2848",
    "priceUnit": "人民币 起 / 晚",
    "status": "available",
    "dateLabel": "长期供应 · 具体日期及房态请询"
  },
  {
    "id": "gz-indigo-heart-suite-long-supply",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "room": "心悦套房",
    "price": "2628",
    "priceUnit": "人民币 起 / 晚",
    "status": "available",
    "dateLabel": "长期供应 · 具体日期及房态请询"
  },
  {
    "id": "gz-indigo-two-bedroom-tower-long-supply",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "room": "双卧塔景套房 · 1张特大床＋1张小床",
    "breakfast": "含2份早餐，第3份加100元",
    "price": "2078",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "dateLabel": "长期供应 · 具体日期及房态请询"
  },
  {
    "id": "gz-baiyun-no-breakfast-dec31-2026",
    "hotel": "广州白云万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床或双床",
    "breakfast": "无早",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hb-ritz-king-dec25-2026",
    "hotel": "哈尔滨丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON HARBIN",
    "city": "哈尔滨",
    "cityEnglish": "HARBIN",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床房",
    "breakfast": "无早",
    "price": "3850",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hb-ritz-king-dec26-2026",
    "hotel": "哈尔滨丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON HARBIN",
    "city": "哈尔滨",
    "cityEnglish": "HARBIN",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "大床房",
    "breakfast": "无早",
    "price": "3300",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sy-atlantis-ambassador-dec17-21-2026",
    "hotel": "三亚亚特兰蒂斯酒店",
    "englishName": "ATLANTIS SANYA",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-18",
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "海景大使套房",
    "breakfast": "双早",
    "price": "2530",
    "priceUnit": "人民币 / 晚（2晚起）",
    "status": "available",
    "dateLabel": "12月18日或19日入住 · 至少连住2晚 · 两晚总价¥5,060"
  },
  {
    "id": "sy-mo-cuiyuan-dec19-2026",
    "hotel": "三亚文华东方酒店",
    "englishName": "MANDARIN ORIENTAL SANYA",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "翠园轩大床",
    "breakfast": "双早",
    "price": "6160",
    "priceUnit": "人民币 / 2晚总价",
    "status": "available",
    "checkIn": "2026-12-19",
    "checkOut": "2026-12-21",
    "dateLabel": "12月19日入住至21日退房 · 两晚打包"
  },
  {
    "id": "sy-rosewood-deluxe-twin-dec18-2026",
    "hotel": "三亚瑰丽酒店",
    "englishName": "ROSEWOOD SANYA",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-18"
    ],
    "expiresOn": "2026-12-18",
    "room": "豪华海景双床",
    "breakfast": "双早",
    "price": "6930",
    "priceUnit": "人民币 / 2晚总价",
    "status": "available",
    "checkIn": "2026-12-18",
    "checkOut": "2026-12-20",
    "dateLabel": "12月18日入住至20日退房 · 两晚打包"
  },
  {
    "id": "sy-rosewood-deluxe-dec19-2026",
    "hotel": "三亚瑰丽酒店",
    "englishName": "ROSEWOOD SANYA",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-19"
    ],
    "expiresOn": "2026-12-19",
    "room": "豪华海景双床或大床",
    "breakfast": "双早",
    "price": "6930",
    "priceUnit": "人民币 / 2晚总价",
    "status": "available",
    "checkIn": "2026-12-19",
    "checkOut": "2026-12-21",
    "dateLabel": "12月19日入住至21日退房 · 两晚打包"
  },
  {
    "id": "gz-china-hotel-cny-suite-202702",
    "hotel": "广州中国大酒店",
    "englishName": "CHINA HOTEL GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "expiresMonth": "2027-02",
    "dateLabel": "2027年2月春节档 · 具体可订日期请询",
    "room": "大套房",
    "breakfast": "含早餐",
    "price": "1528",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-grand-mercure-cny-twin-202702",
    "hotel": "广州白云里美爵酒店",
    "englishName": "GRAND MERCURE GUANGZHOU BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "expiresMonth": "2027-02",
    "dateLabel": "2027年2月春节档 · 具体可订日期请询",
    "room": "双床房 · 1.38米床",
    "breakfast": "无早",
    "price": "699",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-marriott-cny-202702",
    "hotel": "广州白云万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "expiresMonth": "2027-02",
    "dateLabel": "2027年2月春节档 · 具体可订日期请询",
    "room": "房型请询",
    "price": "1308",
    "priceUnit": "人民币封顶 · 具体档期及房型请询",
    "status": "available"
  },
  {
    "id": "hk-kimpton-festive-202612-24-1",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24"
    ],
    "expiresOn": "2026-12-24",
    "room": "海景房",
    "breakfast": "双早",
    "price": "4560",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-festive-202612-25-2",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "海景房",
    "breakfast": "双早",
    "price": "4800",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-festive-202612-31-3",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "尊享维港海景大床房（带浴缸）",
    "price": "17400",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-festive-202612-24-26-1",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "豪华客房",
    "breakfast": "双早",
    "price": "2760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-festive-202612-24-26-2",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "豪华海景房",
    "breakfast": "双早",
    "price": "3312",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-festive-202612-25-3",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "豪华客房",
    "breakfast": "双早",
    "price": "2990",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-festive-202612-25-4",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "超豪华房",
    "breakfast": "双早",
    "price": "3105",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-la-festive-202612-24-26-1",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "半海景房",
    "breakfast": "双早",
    "price": "3220",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-la-festive-202612-24-26-2",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "海景房",
    "breakfast": "双早",
    "price": "3600",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-la-festive-202612-25-3",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "半海景房",
    "breakfast": "双早",
    "price": "3335",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-la-festive-202612-25-4",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "海景房",
    "breakfast": "双早",
    "price": "3720",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-tsim-sha-tsui-hyatt-festive-202612-24-26-1",
    "hotel": "香港尖沙咀凯悦酒店",
    "englishName": "HYATT REGENCY HONG KONG, TSIM SHA TSUI",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "豪华大床房",
    "breakfast": "无早",
    "price": "2875",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-tsim-sha-tsui-hyatt-festive-202612-25-2",
    "hotel": "香港尖沙咀凯悦酒店",
    "englishName": "HYATT REGENCY HONG KONG, TSIM SHA TSUI",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "豪华大床房",
    "breakfast": "无早",
    "price": "2990",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-tsim-sha-tsui-hyatt-festive-202612-31-3",
    "hotel": "香港尖沙咀凯悦酒店",
    "englishName": "HYATT REGENCY HONG KONG, TSIM SHA TSUI",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房／双床房",
    "breakfast": "双早",
    "price": "6000",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "随机升级，具体房型以酒店确认为准"
  },
  {
    "id": "hk-murray-festive-202612-24-26-1",
    "hotel": "香港美利酒店（尼依格罗）",
    "englishName": "THE MURRAY, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "高级大床房",
    "breakfast": "双早",
    "price": "3312",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-murray-festive-202612-25-2",
    "hotel": "香港美利酒店（尼依格罗）",
    "englishName": "THE MURRAY, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "高级大床房",
    "breakfast": "双早",
    "price": "3600",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-jw-marriott-festive-202612-24-26-1",
    "hotel": "香港JW万豪酒店",
    "englishName": "JW MARRIOTT HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-24",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "豪华大床房",
    "breakfast": "双早",
    "price": "3312",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-jw-marriott-festive-202612-25-2",
    "hotel": "香港JW万豪酒店",
    "englishName": "JW MARRIOTT HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "豪华大床房",
    "breakfast": "双早",
    "price": "3600",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 晚",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "id": "hk-kimpton-select-nights-2026-12",
    "availableDates": [
      "2026-12-18",
      "2026-12-23",
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "房型及早餐请询",
    "price": "2530"
  },
  {
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 晚",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-01",
    "dateLabel": "12月31日入住 · 1月1日退房",
    "id": "hk-kimpton-ocean-king-2026-12-31",
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "6233"
  },
  {
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 晚",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-01",
    "dateLabel": "12月31日入住 · 1月1日退房",
    "id": "hk-kimpton-premium-harbour-king-2026-12-31",
    "room": "尊享维港大床房",
    "breakfast": "双早",
    "price": "15399"
  },
  {
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 晚",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "id": "hk-kerry-deluxe-sea-2026-12-25",
    "room": "豪华海景房",
    "price": "2420"
  },
  {
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-01",
    "dateLabel": "12月31日入住 · 1月1日退房",
    "priceUnit": "起 / 晚",
    "id": "hk-kimpton-nye-from-2026-12-31",
    "room": "跨年房 · 房型及早餐请询",
    "price": "5500"
  },
  {
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-01",
    "dateLabel": "12月31日入住 · 1月1日退房",
    "priceUnit": "起 / 晚",
    "id": "hk-kimpton-nye-fireworks-2026-12-31",
    "room": "烟花房 · 房型、观赏视线及早餐请询",
    "price": "14300"
  },
  {
    "id": "hk-regent-harbour-2026-12-31",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "room": "维港海景房 · 床型请询",
    "price": "7338",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-01",
    "dateLabel": "12月31日入住 · 1月1日退房",
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sanya-yalong-pullman-villa-dec30-2026",
    "hotel": "三亚亚龙湾铂尔曼别墅度假酒店",
    "englishName": "PULLMAN SANYA YALONG BAY VILLAS & RESORT",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "dateLabel": "有效期至12月30日 · 须提前预约，房态请询",
    "expiresOn": "2026-12-30",
    "room": "南洋泳池别墅 · 客名入住",
    "breakfast": "双早",
    "price": "950",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-dec31-2026",
    "hotel": "广州白云万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "房型请询",
    "breakfast": "双早",
    "price": "768",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-dec31-tower-king-2026",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "塔景大床房",
    "breakfast": "无早",
    "price": "3398",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-dec26-balcony-king-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "阳台大床房",
    "price": "1328",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-dec31-a-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "房型请询",
    "price": "2078",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-dec31-b-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "房型请询",
    "price": "2298",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-dec31-c-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "房型请询",
    "price": "2628",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    id: 'sanya-atlantis-ocean-202612',
    hotel: '三亚亚特兰蒂斯酒店',
    englishName: 'ATLANTIS SANYA',
    city: '三亚',
    cityEnglish: 'SANYA',
    region: '国内其他',
    homepage: true,
    dateLabel: '12月房期 · 具体入住日期请询',
    expiresOn: '2026-12-31',
    room: '海景房 · 升级至尊海景房或行政待遇以确认为准',
    price: '1800',
    priceUnit: '（计价待确认）',
    status: 'available',
  },
  {
    id: 'moganshan-naked-stables-earth-hut-20261125',
    hotel: '莫干山裸心谷',
    englishName: 'NAKED STABLES',
    city: '莫干山',
    cityEnglish: 'MOGANSHAN',
    region: '江浙沪',
    homepage: true,
    dateLabel: '房券 · 可用日期请询',
    room: '夯土小屋',
    breakfast: '双早',
    price: '1830',
    priceUnit: '（房券）',
    status: 'available',
  },
  {
    id: "shenzhen-xiangmihu-intercontinental-dec-jan-2026",
    hotel: "深圳国际交流中心洲际酒店（香蜜湖）",
    englishName: "INTERCONTINENTAL SHENZHEN ICSZ",
    city: "深圳",
    cityEnglish: "SHENZHEN",
    region: "粤港澳",
    dateLabel: "2026年12月至2027年1月 · 具体可住日期请询",
    expiresOn: "2027-01-31",
    room: "大床房、双床房同价",
    breakfast: "双早",
    price: "1400",
    priceUnit: "起 / 晚",
    homepage: true,
    status: "available",
  },
  {
    id: "zhuhai-mgm-reserve-lakeside-202710",
    hotel: "珠海美高梅华府",
    englishName: "MGM RESERVE ZHUHAI",
    city: "珠海",
    cityEnglish: "ZHUHAI",
    region: "粤港澳",
    dateLabel: "有效至2027年10月 · 周一至周日可用，法定节假日除外",
    expiresMonth: "2027-10",
    room: "249㎡ 湖隐池畔泳池套房别墅",
    breakfast: "双早",
    price: "4180",
    priceUnit: "（计价请询）",
    homepage: true,
    status: "available",
  },
  {
    id: "hk-harbourview-intercontinental-20261217",
    hotel: "香港海景嘉福洲际酒店",
    englishName: "INTERCONTINENTAL GRAND STANFORD HONG KONG",
    city: "香港",
    cityEnglish: "HONG KONG",
    region: "粤港澳",
    homepage: true,
    checkIn: "2026-12-18",
    checkOut: "2026-12-19",
    expiresOn: "2026-12-18",
    dateLabel: "12月18日入住 · 12月19日退房",
    room: "房型请询",
    breakfast: "双早",
    price: "1400",
    priceUnit: "人民币 / 晚",
    status: "available",
  },
  {
    id: "hk-kimpton-tsim-sha-tsui-20261217",
    hotel: "香港尖沙咀金普顿酒店",
    englishName: "KIMPTON TSIM SHA TSUI HONG KONG",
    city: "香港",
    cityEnglish: "HONG KONG",
    region: "粤港澳",
    homepage: true,
    checkIn: "2026-12-18",
    checkOut: "2026-12-19",
    expiresOn: "2026-12-18",
    dateLabel: "12月18日入住 · 1晚",
    room: "房型请询",
    breakfast: "双早",
    price: "2200",
    priceUnit: "人民币 / 晚",
    status: "available",
  },
];
