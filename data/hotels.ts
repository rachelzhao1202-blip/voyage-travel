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
    "id": "hk-kimpton-seaview-jan01-2027",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "海景房",
    "breakfast": "双早",
    "price": "6959",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "实际床型及景观以确认单为准"
  },
  {
    "id": "hk-kimpton-central-harbour-king-jan01-2027",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "中央维港大床房",
    "breakfast": "双早",
    "price": "8159",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "实际景观以确认单为准"
  },
  {
    "id": "hk-conrad-seaview-twin-jan01-2027",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "海景双床房",
    "breakfast": "双早",
    "price": "3449",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "1月1日单晚可订，与跨年续住附加价不同"
  },
  {
    "id": "hk-hari-deluxe-no-breakfast-jan01-2027",
    "hotel": "洲至奢选香港夏利酒店",
    "englishName": "THE HARI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "豪华房",
    "breakfast": "无早",
    "price": "3449",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "实际床型请询"
  },
  {
    "id": "hk-grand-hyatt-seaview-king-jan01-2027",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "4079",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-grand-stanford-harbour-king-jan01-2027",
    "hotel": "香港嘉福洲际酒店",
    "englishName": "INTERCONTINENTAL GRAND STANFORD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "海港景观大床房",
    "breakfast": "早餐请询",
    "price": "4800",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-regent-harbour-king-jan01-03-2027",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2027-01-01",
    "room": "维港海景大床房",
    "breakfast": "双早",
    "price": "",
    "priceUnit": "",
    "status": "available",
    "checkIn": "2027-01-01",
    "checkOut": "2027-01-03",
    "dateLabel": "1月1日–3日 · 是否须连住及计价请询",
    "highlight": "每晚或连住总价尚待确认，请先询价"
  },
  {
    "id": "hk-kowloon-shangri-deluxe-jan01-03-2027",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2027-01-01",
    "room": "豪华房",
    "breakfast": "双早",
    "price": "",
    "priceUnit": "",
    "status": "available",
    "checkIn": "2027-01-01",
    "checkOut": "2027-01-03",
    "dateLabel": "1月1日–3日 · 是否须连住及计价请询",
    "highlight": "每晚或连住总价尚待确认，请先询价"
  },
  {
    "id": "hk-kowloon-shangri-seaview-jan01-03-2027",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2027-01-01",
    "room": "海景房",
    "breakfast": "双早",
    "price": "",
    "priceUnit": "",
    "status": "available",
    "checkIn": "2027-01-01",
    "checkOut": "2027-01-03",
    "dateLabel": "1月1日–3日 · 是否须连住及计价请询",
    "highlight": "每晚或连住总价尚待确认，请先询价"
  },
  {
    "id": "sz-conrad-bay-king-dec31-2026",
    "hotel": "深圳康莱德",
    "englishName": "CONRAD SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "湾景大床房",
    "breakfast": "双早",
    "price": "3038",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-st-regis-jacob-suite-dec31-2026",
    "hotel": "深圳前海华侨城瑞吉酒店",
    "englishName": "THE ST. REGIS SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "雅各布套房",
    "breakfast": "双早",
    "price": "7038",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-huafa-jw-marriott-king-dec31-2026",
    "hotel": "深圳华发JW万豪酒店",
    "englishName": "JW MARRIOTT HOTEL SHENZHEN SNOW WORLD",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "1249",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体门店及房态请询"
  },
  {
    "id": "hk-rosewood-seaview-twin-dec31-jan03-2027",
    "hotel": "香港瑰丽酒店",
    "englishName": "ROSEWOOD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2026-12-31",
    "room": "海景双床房 · 三晚连住 · 100美元礼遇以确认单为准",
    "breakfast": "双早",
    "price": "33599",
    "priceUnit": "人民币 / 三晚总价",
    "status": "available",
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-03",
    "dateLabel": "12月31日入住，1月3日退房 · 三晚连住",
    "highlight": "三晚连住，100美元礼遇及房内景观以确认单为准"
  },
  {
    "id": "hk-centric-king-no-breakfast-dec31-2026",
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
    "room": "大床房",
    "breakfast": "无早",
    "price": "2128",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-holiday-inn-golden-mile-king-dec31-2026",
    "hotel": "香港金域假日酒店",
    "englishName": "HOLIDAY INN GOLDEN MILE HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "无早",
    "price": "2760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-renaissance-harbour-dec31-2026",
    "hotel": "香港万丽海景酒店",
    "englishName": "RENAISSANCE HONG KONG HARBOUR VIEW HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "维港景房 · 具体房型及视角请询",
    "breakfast": "双早",
    "price": "13199",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体房型及房内观赏视角以确认单为准"
  },
  {
    "id": "sz-marriott-nanshan-bay-king-dec31-2026",
    "hotel": "深圳中洲万豪酒店",
    "englishName": "SHENZHEN MARRIOTT HOTEL NANSHAN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "湾景大床",
    "breakfast": "双早",
    "price": "2038",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-jw-light-wing-wheel-suite-dec31-2026",
    "hotel": "深圳前海华侨城JW万豪酒店（光之翼）",
    "englishName": "JW MARRIOTT HOTEL SHENZHEN BAO'AN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "90㎡摩天轮套房",
    "breakfast": "早餐请询",
    "price": "2250",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体面积及景观以确认单为准"
  },
  {
    "id": "sz-nanshan-shangri-la-deluxe-city-jan01-2027",
    "hotel": "深圳南山香格里拉酒店",
    "englishName": "SHANGRI-LA SHENZHEN NANSHAN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "豪华城景房",
    "breakfast": "双早",
    "price": "2418",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-ritz-elegant-king-jan01-03-2027",
    "hotel": "深圳丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2027-01-01",
    "room": "雅致大床",
    "breakfast": "双早",
    "price": "4398",
    "priceUnit": "人民币 / 两晚总价",
    "status": "available",
    "highlight": "两晚连住 · 房态请询",
    "checkIn": "2027-01-01",
    "checkOut": "2027-01-03",
    "dateLabel": "1月1日入住 · 1月3日退房 · 两晚连住"
  },
  {
    "id": "hk-kerry-sea-king-dec31-2026",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "海景大床",
    "breakfast": "双早",
    "price": "5400",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-sheraton-large-sea-twin-suite-dec31-2026",
    "hotel": "香港喜来登酒店",
    "englishName": "SHERATON HONG KONG HOTEL & TOWERS",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "73㎡大型海景双床套房（非正维港景）",
    "breakfast": "双早",
    "price": "7888",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "延迟退房及具体海景、面积以确认单为准"
  },
  {
    "id": "hk-hari-basic-king-dec31-2026",
    "hotel": "洲至奢选香港夏利酒店",
    "englishName": "THE HARI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "基础大床",
    "breakfast": "早餐请询",
    "price": "3321",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-four-seasons-panoramic-tower-king-dec31-2026",
    "hotel": "广州四季酒店",
    "englishName": "FOUR SEASONS HOTEL GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "广州塔全景大床",
    "breakfast": "双早",
    "price": "5330",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "实际景观及房态请询"
  },
  {
    "id": "hk-kimpton-central-harbour-dec31-2026",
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
    "room": "中央维港景观房",
    "breakfast": "早餐请询",
    "price": "32400",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体房型、床型及景观请询"
  },
  {
    "id": "hk-tung-chung-four-points-dec31-2026",
    "hotel": "香港东涌福朋喜来登酒店",
    "englishName": "FOUR POINTS BY SHERATON HONG KONG TUNG CHUNG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "房型请询",
    "breakfast": "含早",
    "price": "1208",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐份数及床型请询"
  },
  {
    "id": "hk-renaissance-superior-harbour-suite-dec31-2026",
    "hotel": "香港万丽海景酒店",
    "englishName": "RENAISSANCE HONG KONG HARBOUR VIEW HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "高级维港景套房（41楼）",
    "breakfast": "早餐请询",
    "price": "29866",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "实际楼层、房型及景观以确认单为准"
  },
  {
    "id": "hk-tsim-sha-tsui-hyatt-king-no-breakfast-dec31-2026",
    "hotel": "香港尖沙咀凯悦酒店",
    "englishName": "HYATT REGENCY HONG KONG TSIM SHA TSUI",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "无早",
    "price": "3840",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "客名入住"
  },
  {
    "id": "hk-renaissance-executive-king-dec31-2026",
    "hotel": "香港万丽海景酒店",
    "englishName": "RENAISSANCE HONG KONG HARBOUR VIEW HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "行政大床",
    "breakfast": "双早",
    "price": "4786",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "酒廊资格、开放安排及观景视角请确认"
  },
  {
    "id": "hk-tsim-sha-tsui-hyatt-executive-king-dec31-2026",
    "hotel": "香港尖沙咀凯悦酒店",
    "englishName": "HYATT REGENCY HONG KONG TSIM SHA TSUI",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "行政大床",
    "breakfast": "双早",
    "price": "4066",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-harbour-dec31-2026-fresh",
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
    "room": "维港景观房",
    "breakfast": "早餐请询",
    "price": "35999",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "新报价 · 具体房型、床型及景观请询"
  },
  {
    "id": "hk-kerry-harbour-king-jan01-03-2027",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2027-01-01",
    "room": "海景大床",
    "breakfast": "早餐请询",
    "price": "",
    "priceUnit": "计价请询",
    "status": "available",
    "highlight": "连住价格、准确房期、计价单位、早餐及是否可拆请询",
    "checkIn": "2027-01-01",
    "checkOut": "2027-01-03",
    "dateLabel": "1月1日至3日 · 具体入住、退房及是否可拆请询"
  },
  {
    "id": "sz-jinmao-jw-marriott-king-jan01-2027",
    "hotel": "深圳金茂JW万豪酒店",
    "englishName": "JW MARRIOTT HOTEL SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "大床房",
    "breakfast": "双早",
    "price": "1528",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-jw-light-wing-wheel-balcony-dec31-2026",
    "hotel": "深圳前海华侨城JW万豪酒店（光之翼）",
    "englishName": "JW MARRIOTT SHENZHEN BAO'AN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "摩天轮阳台房",
    "breakfast": "早餐请询",
    "price": "2000",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体床型、房态请询"
  },
  {
    "id": "sz-qianhai-jw-main-twin-dec31-2026",
    "hotel": "深圳前海华侨城JW万豪酒店（主楼）",
    "englishName": "JW MARRIOTT SHENZHEN BAO'AN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "主楼双床",
    "breakfast": "早餐请询",
    "price": "1515",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-pengnian-renaissance-suite-dec31-2026",
    "hotel": "深圳彭年万丽酒店",
    "englishName": "RENAISSANCE SHENZHEN LUOHU HOTEL",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "套房",
    "breakfast": "早餐请询",
    "price": "1400",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-park-hyatt-intercity-king-dec31-2026",
    "hotel": "深圳柏悦酒店",
    "englishName": "PARK HYATT SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "城际美景大床",
    "breakfast": "双早",
    "price": "3216",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-luohu-st-regis-city-king-jan01-2027",
    "hotel": "深圳罗湖瑞吉酒店",
    "englishName": "THE ST. REGIS SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "城景大床",
    "breakfast": "双早",
    "price": "2078",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-luohu-st-regis-city-twin-jan01-2027",
    "hotel": "深圳罗湖瑞吉酒店",
    "englishName": "THE ST. REGIS SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "城景双床",
    "breakfast": "双早",
    "price": "2199",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-grand-hyatt-deluxe-sea-dec31-2026",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "room": "豪华海景房",
    "price": "19200",
    "highlight": "实际床型、房态请询"
  },
  {
    "id": "hk-courtyard-harbour-king-dec31-2026",
    "hotel": "香港万怡酒店（西营盘）",
    "englishName": "COURTYARD BY MARRIOTT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "港景大床",
    "breakfast": "双早",
    "price": "2184",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体门店及房内景观请询"
  },
  {
    "id": "sz-bay-renaissance-bay-dec31-2026",
    "hotel": "深圳湾万丽酒店",
    "englishName": "RENAISSANCE SHENZHEN BAY HOTEL",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "湾景房",
    "price": "1750",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及床型请询"
  },
  {
    "id": "sz-grand-hyatt-jan01-02-2027",
    "hotel": "深圳君悦酒店",
    "englishName": "GRAND HYATT SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01",
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "房型请询",
    "price": "1430",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及床型请询"
  },
  {
    "id": "sz-bay-renaissance-jan01-2027",
    "hotel": "深圳湾万丽酒店",
    "englishName": "RENAISSANCE SHENZHEN BAY HOTEL",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "房型请询",
    "price": "1430",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及床型请询"
  },
  {
    "id": "hk-tsim-sha-tsui-hyatt-king-dec31-2026",
    "hotel": "香港尖沙咀凯悦酒店",
    "englishName": "HYATT REGENCY HONG KONG TSIM SHA TSUI",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "3840",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-deluxe-sea-dec31-2026",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华海景房",
    "breakfast": "双早",
    "price": "6000",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "代客转让 · 床型及房态请询"
  },
  {
    "id": "sz-qianhai-le-meridien-king-dec31-2026",
    "hotel": "深圳前海华侨城艾美酒店",
    "englishName": "LE MERIDIEN SHENZHEN BAO'AN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "1100",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-oct-jw-marriott-twin-dec31-2026",
    "hotel": "深圳前海华侨城JW万豪酒店",
    "englishName": "JW MARRIOTT SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "双床房",
    "breakfast": "双早",
    "price": "1510",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体门店及房态请询"
  },
  {
    "id": "hk-jw-marriott-partial-harbour-twin-dec31-2026",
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
    "room": "局部港景双床房",
    "breakfast": "早餐请询",
    "price": "6360",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-marriott-executive-suite-jan01-2027",
    "hotel": "广州白云万豪酒店",
    "englishName": "GUANGZHOU MARRIOTT HOTEL BAIYUN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "行政套房",
    "breakfast": "双早",
    "price": "1308",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-le-meridien-cyberport-nye-dec31-2026",
    "hotel": "香港数码港艾美酒店",
    "englishName": "LE MERIDIEN HONG KONG, CYBERPORT",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床或双床 · 随机升级",
    "breakfast": "含早餐",
    "price": "2989",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "12月31日入住 · 1月1日退房 · 升级房型及早餐份数请询"
  },
  {
    "id": "hk-conrad-seaview-twin-dec31-2026",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "海景双床房",
    "breakfast": "双早",
    "price": "6600",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "房内观赏视角以确认结果为准"
  },
  {
    "id": "hk-conrad-deluxe-twin-dec31-2026",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华双床房",
    "breakfast": "无早",
    "price": "4320",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-conrad-extend-jan01-2027",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2026-12-31",
    "room": "1/1续住附加价 · 仅搭配12/31跨年房 · 房型请询",
    "breakfast": "早餐请询",
    "price": "3600",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "checkIn": "2027-01-01",
    "checkOut": "2027-01-02",
    "dateLabel": "1月1日续住（仅限搭配12月31日跨年房）"
  },
  {
    "id": "hk-mandarin-seaview-twin-dec31-2026",
    "hotel": "香港文华东方酒店",
    "englishName": "MANDARIN ORIENTAL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "海景双床房",
    "breakfast": "双早",
    "price": "13199",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "房内观赏视角以确认结果为准"
  },
  {
    "id": "hk-hari-deluxe-dec31-2026",
    "hotel": "洲至奢选香港夏利酒店",
    "englishName": "THE HARI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华大床或双床房 · 提前入住或续住请询",
    "breakfast": "双早",
    "price": "4200",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-grand-hyatt-king-dec31-2026",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "5400",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-island-shangri-deluxe-seaview-king-dec31-2026",
    "hotel": "港岛香格里拉",
    "englishName": "ISLAND SHANGRI-LA HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华海景大床房",
    "breakfast": "早餐请询",
    "price": "6826",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-island-shangri-deluxe-seaview-twin-dec31-2026",
    "hotel": "港岛香格里拉",
    "englishName": "ISLAND SHANGRI-LA HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华海景双床房",
    "breakfast": "早餐请询",
    "price": "5160",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-island-shangri-premier-seaview-king-dec31-2026",
    "hotel": "港岛香格里拉",
    "englishName": "ISLAND SHANGRI-LA HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "尊荣海景大床房",
    "breakfast": "早餐请询",
    "price": "6360",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-st-regis-grand-deluxe-city-king-dec31-2026",
    "hotel": "深圳前海华侨城瑞吉酒店",
    "englishName": "THE ST. REGIS SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "尊优豪华城景大床房",
    "breakfast": "双早",
    "price": "2850",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-st-regis-caroline-suite-dec31-2026",
    "hotel": "深圳前海华侨城瑞吉酒店",
    "englishName": "THE ST. REGIS SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "卡洛琳套房",
    "breakfast": "双早",
    "price": "6150",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-bay-wanxiang-urcove-exec-king-dec31-2026",
    "hotel": "深圳湾万象城逸扉酒店",
    "englishName": "URCOVE SHENZHEN BAY WANXIANG",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "行政全景大床房",
    "breakfast": "双早",
    "price": "1098",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "房型及实际景观请询"
  },
  {
    "id": "sh-xintiandi-ascott-exec-suite-dec31-2026",
    "hotel": "上海新天地雅诗阁",
    "englishName": "ASCOTT SHANGHAI XINTIANDI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "一房豪华行政套房（约108㎡）",
    "breakfast": "双早",
    "price": "1100",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "referencePrice": "2000+",
    "featured": true,
    "highlight": "跨年推荐 · 平台参考价及实际门店、房型面积以确认单为准"
  },
  {
    "id": "sh-swissotel-grand-king-dec31-2026",
    "hotel": "上海宏安瑞士大酒店",
    "englishName": "SWISSOTEL GRAND SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "无早",
    "price": "1300",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sh-portman-ritz-king-dec31-2026",
    "hotel": "上海波特曼丽思卡尔顿酒店",
    "englishName": "THE PORTMAN RITZ-CARLTON SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "无早",
    "price": "1650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sh-ruijin-intercontinental-king-dec31-2026",
    "hotel": "上海瑞金洲际酒店",
    "englishName": "INTERCONTINENTAL SHANGHAI RUIJIN",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "1750",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sh-sofitel-king-single-breakfast-dec31-2026",
    "hotel": "上海索菲特酒店",
    "englishName": "SOFITEL SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "单早",
    "price": "1350",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体门店及房态请询"
  },
  {
    "id": "gz-tianhe-hilton-deluxe-king-dec31-2026",
    "hotel": "广州天河希尔顿酒店",
    "englishName": "HILTON GUANGZHOU TIANHE",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华大床房",
    "breakfast": "双早",
    "price": "1010",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-conrad-king-dec31-2026",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房 · 房型请询",
    "price": "3000",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及房态请询"
  },
  {
    "id": "hk-park-lane-king-dec31-2026",
    "hotel": "香港柏宁酒店，傲途格精选",
    "englishName": "THE PARK LANE HONG KONG, AUTOGRAPH COLLECTION",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "3335",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "供应方称酒廊可观赏烟花，酒廊资格与视角请确认"
  },
  {
    "id": "hk-park-lane-executive-twin-dec31-2026",
    "hotel": "香港柏宁酒店，傲途格精选",
    "englishName": "THE PARK LANE HONG KONG, AUTOGRAPH COLLECTION",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "行政双床房",
    "breakfast": "双早",
    "price": "3720",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "供应方称酒廊可观赏烟花，酒廊资格与视角请确认"
  },
  {
    "id": "hk-courtyard-shatin-twin-dec31-2026",
    "hotel": "香港沙田万怡酒店",
    "englishName": "COURTYARD BY MARRIOTT HONG KONG SHA TIN",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "城景双床房",
    "breakfast": "双早",
    "price": "2056",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-st-regis-king-dec31-2026",
    "hotel": "香港瑞吉酒店",
    "englishName": "THE ST. REGIS HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "7500",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-centric-twin-dec31-2026",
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
    "room": "双床房",
    "price": "3091",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及房态请询"
  },
  {
    "id": "hk-island-shangri-city-king-dec31-2026",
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
    "room": "豪华城景大床",
    "price": "5026",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及房态请询"
  },
  {
    "id": "hk-jw-marriott-partial-harbour-king-dec31-2026",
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
    "room": "局部港景大床",
    "price": "6826",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及房态请询"
  },
  {
    "id": "hk-sheraton-harbour-king-dec31-2026",
    "hotel": "香港喜来登酒店",
    "englishName": "SHERATON HONG KONG HOTEL & TOWERS",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "海景大床",
    "price": "13066",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "跨年房 · 房内烟花视角、早餐及房态请询"
  },
  {
    "id": "hk-mira-inner-garden-king-dec31-2026",
    "hotel": "香港美丽华酒店",
    "englishName": "THE MIRA HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "内园景大床",
    "breakfast": "双早",
    "price": "4426",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-mira-studio-dec31-2026",
    "hotel": "香港美丽华酒店",
    "englishName": "THE MIRA HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "开放式客房",
    "breakfast": "双早",
    "price": "4306",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-motto-soho-king-dec31-2026",
    "hotel": "香港苏豪希尔顿摩庭酒店",
    "englishName": "MOTTO BY HILTON HONG KONG SOHO",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房",
    "breakfast": "双早",
    "price": "2760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "mo-parisian-tower-king-dec31-2026",
    "hotel": "澳门巴黎人酒店",
    "englishName": "THE PARISIAN MACAO",
    "city": "澳门",
    "cityEnglish": "MACAO",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "塔景大床房",
    "price": "3350",
    "priceUnit": "人民币 / 晚",
    "status": "limited",
    "stock": 2,
    "highlight": "仅2间 · 早餐及房内烟花视角请询"
  },
  {
    "id": "hk-grand-hyatt-king-jan01-2027",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "大床房",
    "breakfast": "双早",
    "price": "3706",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-sheraton-city-king-jan01-2027",
    "hotel": "香港喜来登酒店",
    "englishName": "SHERATON HONG KONG HOTEL & TOWERS",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "城景大床",
    "breakfast": "双早",
    "price": "4186",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-centric-jan01-2027-no-bf",
    "hotel": "香港维港凯悦尚萃酒店",
    "englishName": "HYATT CENTRIC VICTORIA HARBOUR HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "房型请询",
    "breakfast": "无早",
    "price": "2070",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "fs-shunde-hilton-jundahai-dec31-2026",
    "hotel": "佛山顺德海骏达希尔顿酒店",
    "englishName": "HILTON FOSHAN SHUNDE",
    "city": "佛山",
    "cityEnglish": "FOSHAN",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "双床房",
    "breakfast": "双早",
    "price": "499",
    "priceUnit": "人民币 / 晚"
  },
  {
    "id": "hk-centric-king-twin-dec31-2026",
    "hotel": "香港维港凯悦尚萃酒店",
    "englishName": "HYATT CENTRIC VICTORIA HARBOUR HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 晚",
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "大床房 · 房型请询",
    "price": "3000",
    "highlight": "早餐及房态请询"
  },
  {
    "id": "sh-westin-king-dec31-2026",
    "hotel": "上海威斯汀酒店",
    "englishName": "WESTIN SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "room": "大床房",
    "breakfast": "无早",
    "price": "1600",
    "highlight": "具体门店及房态请询"
  },
  {
    "id": "sh-sofitel-opera-suite-dec31-2026",
    "hotel": "上海索菲特酒店",
    "englishName": "SOFITEL SHANGHAI",
    "city": "上海",
    "cityEnglish": "SHANGHAI",
    "region": "江浙沪",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "room": "歌剧套房",
    "breakfast": "双早",
    "price": "2408",
    "highlight": "具体门店及房态请询"
  },
  {
    "id": "sz-marriott-nanshan-open-suite-dec31-2026",
    "hotel": "深圳中洲万豪酒店",
    "englishName": "SHENZHEN MARRIOTT HOTEL NANSHAN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "开放套房",
    "breakfast": "双早",
    "price": "1878",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-nye-dec31-jan2-2027",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2026-12-31",
    "room": "豪华海景房",
    "breakfast": "双早",
    "price": "18000",
    "priceUnit": "人民币 / 两晚总价",
    "status": "available",
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-02",
    "highlight": "12月31日入住至1月2日退房 · 实名入住 · 含100美元礼遇（具体用途及房内景观请询）"
  },
  {
    "id": "sz-four-seasons-deluxe-dec31-2026",
    "hotel": "深圳四季酒店",
    "englishName": "FOUR SEASONS HOTEL SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华房",
    "breakfast": "双早",
    "price": "2318",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-mgm-taiziwan-deluxe-sea-dec31-2026",
    "hotel": "深圳南山太子湾美高梅酒店",
    "englishName": "MGM SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "太子湾豪华大床",
    "breakfast": "双早",
    "price": "2748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-sentosa-taoyuan-suite-dec31-2026",
    "hotel": "深圳圣淘沙酒店（桃园店）",
    "englishName": "SENTOSA HOTEL TAOYUAN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "雅致套房",
    "breakfast": "双早",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-langham-deluxe-twin-dec31-2026",
    "hotel": "深圳东海朗廷",
    "englishName": "THE LANGHAM SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华双床房",
    "breakfast": "双早",
    "price": "1838",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-dameisha-ic-deluxe-twin-dec31-2026",
    "hotel": "深圳大梅沙京基洲际度假酒店",
    "englishName": "INTERCONTINENTAL SHENZHEN DAMEISHA RESORT",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华海景双床",
    "breakfast": "双早",
    "price": "1758",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-yantian-hyatt-king-dec31-2026",
    "hotel": "深圳盐田凯悦酒店",
    "englishName": "HYATT REGENCY SHENZHEN YANTIAN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "标准大床",
    "breakfast": "双早",
    "price": "1049",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-nanshan-fraser-mountain-dec31-2026",
    "hotel": "深圳南山富瑞斯公寓",
    "englishName": "FRASER RESIDENCE SHENZHEN NANSHAN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "山景行政一房一厅",
    "breakfast": "单早",
    "price": "850",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-qianhai-st-regis-wheel-bay-dec31-2026",
    "hotel": "深圳前海华侨城瑞吉酒店",
    "englishName": "THE ST. REGIS SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华摩天轮湾景大床",
    "breakfast": "双早",
    "price": "3298",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体房型及景观以确认单为准"
  },
  {
    "id": "sz-xiangmihu-ic-king-dec31-2026",
    "hotel": "深圳国际交流中心洲际酒店（香蜜湖）",
    "englishName": "INTERCONTINENTAL SHENZHEN ICSZ",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "豪华大床房",
    "breakfast": "双早",
    "price": "2638",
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
