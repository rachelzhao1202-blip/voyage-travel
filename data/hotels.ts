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
    "id": "sz-shekou-hilton-nanhai-dec29-2026",
    "hotel": "深圳蛇口希尔顿南海酒店",
    "englishName": "HILTON SHENZHEN SHEKOU NANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "房型请询",
    "breakfast": "无早",
    "price": "699",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "今晚尾房 · 床型及房态请询"
  },
  {
    "id": "hk-sheraton-executive-city-king-dec29-2026",
    "hotel": "香港喜来登酒店",
    "englishName": "SHERATON HONG KONG HOTEL & TOWERS",
    "room": "行政城景大床房",
    "price": "1955",
    "highlight": "行政礼遇及具体入住方式请询",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-w-seaview-king-dec29-2026",
    "hotel": "香港W酒店",
    "englishName": "W HONG KONG",
    "room": "上佳海景大床房",
    "price": "2990",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sanya-haitang-bay-crowne-plaza-seaview-dec29-2026",
    "hotel": "三亚海棠湾仁恒皇冠假日度假酒店",
    "englishName": "CROWNE PLAZA SANYA HAITANG BAY RESORT",
    "city": "三亚",
    "cityEnglish": "SANYA",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "海景房",
    "breakfast": "双早",
    "price": "1988",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "今晚尾房 · 客人临时转让 · 床型及入住流程请询"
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
    "id": "sz-luohu-shangrila-deluxe-dec29-2026",
    "hotel": "深圳罗湖香格里拉酒店",
    "englishName": "SHANGRI-LA SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "豪华房",
    "breakfast": "双早",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-essential-dec30-2026",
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
    "room": "酷享房",
    "breakfast": "双早",
    "price": "3360",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "床型及景观请询"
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
    "id": "sz-huafa-jw-marriott-exec-king-dec29-2026",
    "hotel": "深圳华发JW万豪酒店",
    "englishName": "JW MARRIOTT HOTEL SHENZHEN SNOW WORLD",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "行政大床房",
    "breakfast": "双早",
    "price": "950",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "深圳前海冰雪世界 · 12月新开业酒店 · 行政礼遇及房态请询"
  },
  {
    "id": "hk-sheraton-king-dec29-2026",
    "hotel": "香港喜来登酒店",
    "englishName": "SHERATON HONG KONG HOTEL & TOWERS",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "大床房",
    "breakfast": "含早餐",
    "price": "2185",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐份数、房型及房态请询"
  },
  {
    "id": "hk-grand-hyatt-harbour-twin-dec30-jan01-2027",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2026-12-30",
    "room": "海景双床房",
    "breakfast": "双早",
    "price": "25800",
    "priceUnit": "人民币 / 两晚总价",
    "status": "limited",
    "stock": 1,
    "highlight": "供应方称最后一间跨年房 · 两晚连住 · 房内烟花视角请询",
    "checkIn": "2026-12-30",
    "checkOut": "2027-01-01",
    "dateLabel": "12月30日入住 · 1月1日退房"
  },
  {
    "id": "hk-renaissance-sea-dec30-2026",
    "hotel": "香港万丽海景酒店",
    "englishName": "RENAISSANCE HONG KONG HARBOUR VIEW HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-30"
    ],
    "expiresOn": "2026-12-30",
    "room": "海景房",
    "breakfast": "双早",
    "price": "2760",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-marco-polo-prince-superior-dec30-2026",
    "hotel": "香港马哥孛罗太子酒店",
    "englishName": "PRINCE HOTEL, MARCO POLO",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-30"
    ],
    "expiresOn": "2026-12-30",
    "room": "高级房",
    "breakfast": "无早",
    "price": "1610",
    "priceUnit": "人民币 / 晚",
    "status": "limited",
    "stock": 3,
    "highlight": "3间 · 房卡方式入住，具体流程请确认"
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
    "room": "双床房",
    "breakfast": "双早",
    "price": "1941",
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
    "price": "3308",
    "priceUnit": "人民币 / 晚",
    "status": "limited",
    "stock": 1,
    "highlight": "仅1间 · 早餐及房内烟花视角请询"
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
    "id": "sz-luohu-st-regis-skyline-dec29-2026",
    "hotel": "深圳瑞吉酒店（罗湖）",
    "englishName": "THE ST. REGIS SHENZHEN",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "天际大床",
    "breakfast": "双早",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "limited",
    "stock": 1,
    "highlight": "仅1间尾房 · 供应方称酒店已满房 · 同住人方式办理入住，具体流程请先确认"
  },
  {
    "id": "bj-sanlitun-intercontinental-exec-suite-dec29-2026",
    "hotel": "北京三里屯洲际酒店",
    "englishName": "INTERCONTINENTAL BEIJING SANLITUN",
    "city": "北京",
    "cityEnglish": "BEIJING",
    "region": "国内其他",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "90㎡行政套房",
    "breakfast": "含早餐",
    "price": "2528",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐份数及行政礼遇请询"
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
    "id": "fs-dongping-poly-intercontinental-dec29-2026",
    "hotel": "佛山东平保利洲际酒店",
    "englishName": "INTERCONTINENTAL FOSHAN DONGPING",
    "city": "佛山",
    "cityEnglish": "FOSHAN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "世纪莲景观房",
    "breakfast": "早餐请询",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "fs-marriott-terrace-king-dec29-2026",
    "hotel": "佛山万豪酒店",
    "englishName": "FOSHAN MARRIOTT HOTEL",
    "city": "佛山",
    "cityEnglish": "FOSHAN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "露台大床房",
    "breakfast": "双早",
    "price": "888",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "fs-nanhai-litai-crowne-plaza-dec29-2026",
    "hotel": "佛山南海利泰皇冠假日酒店",
    "englishName": "CROWNE PLAZA FOSHAN NANHAI",
    "city": "佛山",
    "cityEnglish": "FOSHAN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "湖景房",
    "breakfast": "早餐请询",
    "price": "500",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-window-crowne-plaza-river-king-dec29-2026",
    "hotel": "广州之窗皇冠假日酒店",
    "englishName": "CROWNE PLAZA GUANGZHOU WINDOW",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "江景大床房",
    "breakfast": "早餐请询",
    "price": "750",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baietan-four-points-city-king-dec29-2026",
    "hotel": "广州白鹅潭福朋喜来登酒店",
    "englishName": "FOUR POINTS BY SHERATON GUANGZHOU BAI’E TAN",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "尊享城景大床房",
    "breakfast": "早餐请询",
    "price": "650",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-canton-fair-courtyard-selected-king-dec29-2026",
    "hotel": "广州广交会万怡酒店",
    "englishName": "COURTYARD GUANGZHOU CANTON FAIR",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "精选大床房",
    "breakfast": "双早",
    "price": "768",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-indigo-balcony-garden-suite-dec29-2026",
    "hotel": "广州海心沙英迪格酒店",
    "englishName": "HOTEL INDIGO GUANGZHOU HAIXINSHA",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "阳台套房或花园套房",
    "breakfast": "双早",
    "price": "1099",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-sheraton-seaview-twin-suite-dec31-2026",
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
    "highlight": "含延迟退房（时间请询）"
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
    "id": "hk-holiday-inn-golden-mile-dec30-2026",
    "hotel": "香港金域假日酒店",
    "englishName": "HOLIDAY INN GOLDEN MILE HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 晚",
    "availableDates": [
      "2026-12-30"
    ],
    "expiresOn": "2026-12-30",
    "room": "房型请询",
    "price": "2160",
    "highlight": "早餐及房态请询"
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
    "id": "hk-conrad-king-twin-dec31-2026",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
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
    "room": "双床房 · 房型请询",
    "price": "2875",
    "highlight": "早餐及房态请询"
  },
  {
    "id": "hk-regent-harbour-two-nights-dec30-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 两晚总价",
    "checkIn": "2026-12-30",
    "checkOut": "2027-01-01",
    "expiresOn": "2026-12-30",
    "room": "维港海景房",
    "price": "45600",
    "dateLabel": "12月30日入住 · 1月1日退房",
    "highlight": "两晚连住 · 早餐及房态请询"
  },
  {
    "id": "hk-regent-harbour-suite-two-nights-dec30-2026",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "status": "available",
    "priceUnit": "人民币 / 两晚总价",
    "checkIn": "2026-12-30",
    "checkOut": "2027-01-01",
    "expiresOn": "2026-12-30",
    "room": "维港海景套房",
    "price": "60000",
    "dateLabel": "12月30日入住 · 1月1日退房",
    "highlight": "两晚连住 · 早餐及房态请询"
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
    "price": "1598",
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
    "id": "bangkok-w-suite-dec30-jan4-2027",
    "hotel": "曼谷W酒店",
    "englishName": "W BANGKOK",
    "city": "曼谷",
    "cityEnglish": "BANGKOK",
    "region": "海外",
    "homepage": true,
    "checkIn": "2026-12-30",
    "checkOut": "2027-01-04",
    "expiresOn": "2026-12-30",
    "room": "套房",
    "price": "2208",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "dateLabel": "12月30日入住 · 1月4日退房（5晚）",
    "highlight": "早餐及是否可拆请询"
  },
  {
    "id": "hk-conrad-seaview-king-dec31-2026",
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
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "8166",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "跨年海景房 · 烟花视角请询"
  },
  {
    "id": "sz-jen-qianhai-dec29-2026",
    "hotel": "深圳前海JEN酒店",
    "englishName": "JEN SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "breakfast": "双早",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "大床房",
    "price": "650"
  },
  {
    "id": "hk-ritz-harbour-suite-dec31-2026",
    "hotel": "香港丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "维港海景套房 · 双人行政酒廊",
    "breakfast": "双早",
    "price": "17866",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "跨年房 · 房内观赏视线请询"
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
    "highlight": "12月31日入住至1月2日退房 · 实名入住"
  },
  {
    "id": "hk-mandarin-harbour-nye-dec31-2026",
    "hotel": "香港文华东方酒店",
    "englishName": "MANDARIN ORIENTAL, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-31"
    ],
    "expiresOn": "2026-12-31",
    "room": "海景大床或双床",
    "breakfast": "双早",
    "price": "13800",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "跨年房 · 房内烟花视角请询"
  },
  {
    "id": "hk-kerry-seaview-dec27-30-2026",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29",
      "2026-12-30"
    ],
    "expiresOn": "2026-12-30",
    "room": "海景房（早餐请询）",
    "price": "2990",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "可按晚拆订"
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
    "price": "999",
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
    "status": "available"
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
    "room": "大床房",
    "breakfast": "双早",
    "price": "2638",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-centric-nye-dec31-jan2-no-breakfast",
    "hotel": "香港维港凯悦尚萃酒店",
    "englishName": "HYATT CENTRIC VICTORIA HARBOUR HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "checkIn": "2026-12-31",
    "checkOut": "2027-01-02",
    "expiresOn": "2026-12-31",
    "room": "房型请询",
    "breakfast": "无早",
    "price": "4899",
    "priceUnit": "人民币 / 两晚总价",
    "status": "available",
    "highlight": "12月31日入住至1月2日退房 · 可拆，单晚价格请询"
  },
  {
    "id": "hk-ritz-deluxe-harbour-dec27-30-2026",
    "hotel": "香港丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "豪华维港景房",
    "price": "4560",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐请询 · 可按晚拆订"
  },
  {
    "id": "gz-grand-hyatt-king-dec27-29-2026",
    "hotel": "广州富力君悦酒店",
    "englishName": "GRAND HYATT GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "大床房",
    "price": "788",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐请询 · 12月29日入住"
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
      "2026-12-29"
    ],
    "expiresOn": "2026-12-29",
    "room": "海景房（早餐请询）",
    "price": "3220",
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
    "price": "5519",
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
    "price": "2645"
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
    "priceUnit": "人民币 / 晚",
    "id": "hk-kimpton-nye-fireworks-2026-12-31",
    "room": "跨年房 · 房型、房内烟花视野及早餐待确认",
    "price": "15600"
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
