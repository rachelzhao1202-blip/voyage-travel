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
    "id": "sz-langham-dec26-2026",
    "hotel": "深圳东海朗廷",
    "englishName": "THE LANGHAM, SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "房型请询",
    "price": "988",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "房型及早餐请询"
  },
  {
    "id": "sh-portman-ritz-skyline-dec25-2026",
    "hotel": "上海波特曼丽思卡尔顿酒店",
    "englishName": "THE PORTMAN RITZ-CARLTON SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "天际景观大床",
    "breakfast": "双早",
    "price": "1788",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-w-spectacular-dec25-2026",
    "hotel": "广州W酒店",
    "englishName": "W GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "壮美房",
    "price": "1868"
  },
  {
    "id": "gz-grand-hyatt-dec26-2026",
    "hotel": "广州富力君悦酒店",
    "englishName": "GRAND HYATT GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "availableDates": [
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "大床房",
    "price": "1528"
  },
  {
    "id": "hk-regent-harbour-dec25-26-2026",
    "hotel": "香港丽晶",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "维港海景房",
    "breakfast": "双早",
    "price": "6600",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-deluxe-dec25-2026",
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
    "room": "豪华房",
    "breakfast": "双早",
    "price": "2760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-deluxe-dec26-2026",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "豪华房",
    "breakfast": "无早",
    "price": "2645",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-renaissance-harbour-dec25-26-2026",
    "hotel": "香港万丽海景酒店",
    "englishName": "RENAISSANCE HONG KONG HARBOUR VIEW HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "大床或双床 · 随机升级",
    "breakfast": "双早",
    "price": "2760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-vignette-shell-dec25-27-2026",
    "hotel": "香港洲至奢选夏利酒店",
    "englishName": "香港洲至奢选夏利酒店",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25",
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "大床或双床",
    "breakfast": "双早",
    "price": "2530",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "12月25–27日期间 · 可拆订 · 具体房态请询"
  },
  {
    "id": "hk-lan-kwai-fong-dec25-2026",
    "hotel": "香港兰桂坊公馆（希尔顿启缤精选）",
    "englishName": "香港兰桂坊公馆（希尔顿启缤精选）",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床",
    "breakfast": "双早",
    "price": "1149",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-harbour-dec27-30-2026",
    "hotel": "香港丽晶",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-27",
      "2026-12-28",
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "维港海景房（早餐请询）",
    "price": "5519",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-seaview-dec27-30-2026",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-27",
      "2026-12-28",
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "海景房（早餐请询）",
    "price": "2874",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-premium-harbour-dec30-2026",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-30"
    ],
    "expiresOn": "2026-12-30",
    "room": "尊享维港房（早餐请询）",
    "price": "5159",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-jw-marriott-city-dec31-2026",
    "hotel": "香港JW万豪酒店",
    "englishName": "JW MARRIOTT HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "城景房（早餐请询）",
    "price": "4999",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "zh-ic-deluxe-dec27-29-2026",
    "hotel": "珠海仁恒洲际酒店",
    "englishName": "INTERCONTINENTAL ZHUHAI",
    "city": "珠海",
    "cityEnglish": "ZHUHAI",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-27",
      "2026-12-28",
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "豪华房 · 任选一晚",
    "breakfast": "双早",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-galaxy-jin-dec27-31-2026",
    "hotel": "深圳星河吉臻品之选酒店",
    "englishName": "深圳星河吉臻品之选酒店",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-27",
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "臻选客房",
    "breakfast": "双早",
    "price": "550",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "cq-lisirui-dec28-30-2026",
    "hotel": "重庆丽思瑞酒店",
    "englishName": "重庆丽思瑞酒店",
    "city": "重庆",
    "cityEnglish": "CHONGQING",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-28",
      "2026-12-29",
      "2026-12-30"
    ],
    "expiresOn": "2026-12-30",
    "room": "江景大床",
    "breakfast": "双早",
    "price": "700",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-city-dec25-2026",
    "hotel": "广州丽思卡尔顿",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "尊贵城景大床",
    "breakfast": "双早",
    "price": "1988",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-tower-dec25-2026",
    "hotel": "广州丽思卡尔顿",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "塔景房",
    "breakfast": "双早",
    "price": "2298",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-grandview-marriott-suite-dec25-27-2026",
    "hotel": "广州正佳广场万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL TIANHE",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "room": "尊贵套房",
    "breakfast": "双早",
    "price": "2068",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "checkIn": "2026-12-25",
    "checkOut": "2026-12-27",
    "expiresOn": "2026-12-25",
    "dateLabel": "12月25日入住 · 12月27日退房 · 连住两晚"
  },
  {
    "id": "sh-ic-pudong-king-dec25-2026",
    "hotel": "上海锦江汤臣洲际酒店",
    "englishName": "INTERCONTINENTAL SHANGHAI PUDONG",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床",
    "breakfast": "双早",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "stock": 20,
    "highlight": "客名入住 · 房态请询"
  },
  {
    "id": "sh-mo-river-king-dec25-2026",
    "hotel": "上海浦东文华东方酒店",
    "englishName": "MANDARIN ORIENTAL PUDONG SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "文华江景大床",
    "breakfast": "双早",
    "price": "2868",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "stock": 5
  },
  {
    "id": "sh-mo-club-river-king-dec25-2026",
    "hotel": "上海浦东文华东方酒店",
    "englishName": "MANDARIN ORIENTAL PUDONG SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "行政江景大床 · 含双人行政礼遇",
    "breakfast": "双早",
    "price": "3528",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "stock": 5
  },
  {
    "id": "th-phuket-hyatt-nye-dec31-jan03-2027",
    "hotel": "普吉岛凯悦",
    "englishName": "HYATT PHUKET",
    "city": "普吉岛",
    "cityEnglish": "PHUKET",
    "region": "海外",
    "homepage": true,
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-03",
    "expiresOn": "2026-12-31",
    "dateLabel": "12月31日入住 · 1月3日退房 · 三晚打包",
    "room": "大床房（早餐请询）",
    "price": "8888",
    "priceUnit": "人民币 / 三晚总价",
    "highlight": "跨年少量房源 · 房态请询",
    "status": "limited"
  },
  {
    "id": "sz-ritz-deluxe-voucher-mar2027",
    "hotel": "深圳丽思卡尔顿",
    "englishName": "THE RITZ-CARLTON, SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "expiresMonth": "2027-03",
    "dateLabel": "房券有效期至2027年3月底 · 入住日期须视酒店房态预约",
    "room": "豪华房",
    "breakfast": "双早",
    "price": "1299",
    "priceUnit": "人民币 / 张（1晚）",
    "status": "available"
  },
  {
    "id": "sz-venice-indigo-dec25-2026",
    "hotel": "深圳威尼斯英迪格",
    "englishName": "HOTEL INDIGO SHENZHEN VENICE",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床",
    "breakfast": "双早",
    "price": "1488",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-lemeridien-dec25-2026",
    "hotel": "深圳前海华侨城艾美",
    "englishName": "LE MERIDIEN SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床或双床",
    "breakfast": "双早",
    "price": "1000",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-airport-hyatt-dec25-2026",
    "hotel": "深圳机场凯悦",
    "englishName": "HYATT REGENCY SHENZHEN AIRPORT",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "房型及早餐请询",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-grand-hyatt-dec25-2026",
    "hotel": "深圳君悦",
    "englishName": "GRAND HYATT SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床（早餐请询）",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-superior-dec24-25-2026",
    "hotel": "香港丽晶",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "高级客房",
    "breakfast": "双早",
    "price": "5760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-seaview-dec24-25-2026",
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
    "room": "海景大床或双床（早餐请询）",
    "price": "3220",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-seaview-no-breakfast-dec25-2026",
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
    "breakfast": "无早",
    "price": "4560",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-seaview-suite-dec27-30-2026",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "checkIn": "2026-12-27",
    "checkOut": "2026-12-30",
    "filterDates": [
      "2026-12-27",
      "2026-12-28"
    ],
    "expiresOn": "2026-12-28",
    "dateLabel": "12月27日至30日期间 · 两晚起订 · 具体房期请询",
    "room": "海景套房",
    "breakfast": "双早",
    "price": "4800",
    "priceUnit": "人民币 / 晚（两晚起）",
    "status": "available"
  },
  {
    "id": "sz-ritz-executive-dec27-28-2026",
    "hotel": "深圳丽思卡尔顿",
    "englishName": "THE RITZ-CARLTON, SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-27",
      "2026-12-28"
    ],
    "expiresOn": "2026-12-28",
    "room": "行政豪华大床或双床（任选一晚）",
    "breakfast": "双早",
    "price": "1520",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "jp-risonare-atami-two-night-offer",
    "hotel": "星野集团 RISONARE 热海",
    "englishName": "HOSHINO RESORTS RISONARE ATAMI",
    "city": "热海",
    "cityEnglish": "ATAMI",
    "region": "海外",
    "homepage": true,
    "dateLabel": "须连住两晚 · 至少提前一周预订 · 具体房期请询",
    "room": "高级日西式客房",
    "breakfast": "双人早餐＋双人晚餐",
    "price": "2000",
    "priceUnit": "人民币 / 晚（两晚起）",
    "status": "available"
  },
  {
    "id": "sanya-shangri-la-voucher-apr30-2027",
    "hotel": "三亚香格里拉",
    "englishName": "SHANGRI-LA SANYA",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "expiresOn": "2027-04-30",
    "dateLabel": "两晚房券 · 周末可用 · 有效期至2027年4月30日 · 入住日期请先确认",
    "room": "豪华房",
    "breakfast": "双早",
    "price": "1999",
    "priceUnit": "人民币 / 两晚总价",
    "status": "available"
  },
  {
    "id": "kr-hotel-pj-myeongdong-dec25-27-2026",
    "hotel": "首尔明洞PJ酒店",
    "englishName": "HOTEL PJ MYEONGDONG",
    "city": "首尔",
    "cityEnglish": "SEOUL",
    "region": "海外",
    "homepage": true,
    "checkIn": "2026-12-25",
    "checkOut": "2026-12-27",
    "expiresOn": "2026-12-25",
    "dateLabel": "12月25日入住 · 12月27日退房 · 两晚打包",
    "room": "尊贵三人房",
    "price": "4300",
    "priceUnit": "人民币 / 两晚总价",
    "status": "available"
  },
  {
    "id": "jp-sapporo-hyatt-centric-feb04-11-2027",
    "hotel": "札幌凯悦尚萃酒店",
    "englishName": "HYATT CENTRIC SAPPORO",
    "city": "札幌",
    "cityEnglish": "SAPPORO",
    "region": "海外",
    "homepage": true,
    "availableDates": [
      "2027-02-04",
      "2027-02-05",
      "2027-02-06",
      "2027-02-07",
      "2027-02-08",
      "2027-02-09",
      "2027-02-10",
      "2027-02-11"
    ],
    "expiresOn": "2027-02-11",
    "room": "大床或双床",
    "breakfast": "无早",
    "price": "1648",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
 {
    "id": "sz-conrad-voucher-dec31-2026",
    "hotel": "深圳康莱德",
    "englishName": "CONRAD SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2026-12-31",
    "dateLabel": "房券12/31到期 · 可用日期请先确认",
    "room": "豪华客房",
    "breakfast": "双早",
    "price": "1299",
    "priceUnit": "人民币 / 张（1晚）",
    "status": "available",
    "featured": true,
    "recommendation": 118
  },
  {
    "id": "jiande-pusu-voucher-dec29-2026",
    "hotel": "朴宿·所在（新安江店）",
    "englishName": "",
    "city": "杭州",
    "cityEnglish": "HANGZHOU",
    "region": "江浙沪",
    "homepage": true,
    "expiresOn": "2026-12-29",
    "dateLabel": "杭州建德 · 12/30前使用 · 周六不可用 · 入住日期请询",
    "room": "经典庭院大床",
    "breakfast": "双早",
    "price": "488",
    "priceUnit": "人民币 / 张（1晚）",
    "status": "available",
    "featured": true,
    "recommendation": 119
  },
  {
    "id": "sz-baoan-st-regis-dec25-2026",
    "hotel": "深圳前海华侨城瑞吉",
    "englishName": "THE ST. REGIS SHENZHEN BAO’AN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "豪华摩天轮湾景大床",
    "breakfast": "双早",
    "price": "2748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-langham-dec25-2026",
    "hotel": "深圳东海朗廷",
    "englishName": "THE LANGHAM, SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "豪华大床",
    "breakfast": "双早",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-dameisha-ic-dec25-2026",
    "hotel": "深圳大梅沙京基洲际",
    "englishName": "INTERCONTINENTAL SHENZHEN DAMEISHA RESORT",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "豪华海景大床",
    "breakfast": "双早",
    "price": "1648",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-four-seasons-dec25-2026",
    "hotel": "广州四季",
    "englishName": "FOUR SEASONS HOTEL GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "塔景大床",
    "breakfast": "双早",
    "price": "4278",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-tianhe-hilton-dec25-2026",
    "hotel": "广州天河希尔顿",
    "englishName": "HILTON GUANGZHOU TIANHE",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床",
    "breakfast": "双早",
    "price": "1198",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-window-crowne-dec25-2026",
    "hotel": "广州之窗皇冠假日",
    "englishName": "CROWNE PLAZA GUANGZHOU WINDOW",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "大床",
    "breakfast": "双早",
    "price": "988",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "fs-marriott-dec25-2026",
    "hotel": "佛山万豪",
    "englishName": "FOSHAN MARRIOTT",
    "city": "佛山",
    "cityEnglish": "FOSHAN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-25"
    ],
    "expiresOn": "2026-12-25",
    "room": "露台大床",
    "breakfast": "双早",
    "price": "988",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-island-shangri-la-dec31-2026",
    "hotel": "港岛香格里拉",
    "englishName": "ISLAND SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华维港景｜大床、双床各一间",
    "breakfast": "双早",
    "price": "7800",
    "priceUnit": "人民币 / 晚",
    "status": "limited",
    "highlight": "客名入住，不保证房内烟花视角",
    "stock": 2
  },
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
      "2026-12-26"
    ],
    "expiresOn": "2026-12-26",
    "room": "海景房 · 大床或双床",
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
    "room": "海景房 · 大床或双床",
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
    "status": "soldout"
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
];
