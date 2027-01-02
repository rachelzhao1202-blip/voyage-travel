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
    "id": "hk-w-upper-harbour-jan02-breakfast-2027",
    "hotel": "香港W酒店",
    "englishName": "W HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "上滨海景房",
    "breakfast": "双早",
    "price": "2528",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体床型请询"
  },
  {
    "id": "hk-w-upper-harbour-jan02-ro-2027",
    "hotel": "香港W酒店",
    "englishName": "W HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "上滨海景房",
    "breakfast": "无早",
    "price": "2198",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体床型请询"
  },
  {
    "id": "hk-sheraton-jan03-2027",
    "hotel": "香港喜来登酒店",
    "englishName": "SHERATON HONG KONG HOTEL & TOWERS",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-03"
    ],
    "expiresOn": "2027-01-03",
    "room": "房型请询",
    "breakfast": "早餐请询",
    "price": "1978",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-murray-n3-jan03-2027",
    "hotel": "香港美利酒店（尼依格罗）",
    "englishName": "THE MURRAY, HONG KONG, A NICCOLO HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-03"
    ],
    "expiresOn": "2027-01-03",
    "room": "N3客房",
    "breakfast": "双早",
    "price": "2748",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "1月3日入住、4日退房，床型请询"
  },
  {
    "id": "hk-conrad-seaview-king-jan02-2027",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "2958",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-conrad-deluxe-seaview-king-jan02-2027",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "豪华海景大床房",
    "breakfast": "双早",
    "price": "1858",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "expiresAt": "2027-01-02T21:00:00+08:00",
    "highlight": "今晚21:00前有效，房态实时确认"
  },
  {
    "id": "gz-park-hyatt-king-jan02-2027",
    "hotel": "广州柏悦酒店",
    "englishName": "PARK HYATT GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "大床房",
    "breakfast": "无早",
    "price": "1528",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-park-hyatt-city-feb18-21-2027",
    "hotel": "广州柏悦酒店",
    "englishName": "PARK HYATT GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-02-18",
      "2027-02-19",
      "2027-02-20"
    ],
    "expiresOn": "2027-02-20",
    "room": "城景大床或双床",
    "breakfast": "无早",
    "price": "1538",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "2月18日至21日房期，每晚价格；可拆及具体入住日期请询"
  },
  {
    "id": "hk-ritz-jan03-2027",
    "hotel": "香港丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-03"
    ],
    "expiresOn": "2027-01-03",
    "room": "房型请询",
    "breakfast": "早餐请询",
    "price": "4178",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-intercontinental-grand-stanford-city-king-jan02-2027",
    "hotel": "香港海景嘉福洲际酒店",
    "englishName": "INTERCONTINENTAL GRAND STANFORD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "城景大床房",
    "breakfast": "早餐请询",
    "price": "1648",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-grand-hyatt-deluxe-king-jan02-2027",
    "hotel": "香港君悦酒店",
    "englishName": "GRAND HYATT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "豪华大床房",
    "breakfast": "无早",
    "price": "1748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-maxx-mixc-executive-seaview-king-jan02-2027",
    "hotel": "深圳湾万象城美仑美奂酒店",
    "englishName": "MAXX HOTEL SHENZHEN BAY MIXC",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "行政海景大床房 · 下午茶＋迷你吧",
    "breakfast": "双早",
    "price": "1488",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "下午茶、迷你吧的份数及具体礼遇以确认单为准"
  },
  {
    "id": "sz-qianhai-jw-marriott-suite-jan02-2027",
    "hotel": "深圳前海JW万豪酒店",
    "englishName": "JW MARRIOTT SHENZHEN QIANHAI",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "套房",
    "breakfast": "早餐请询",
    "price": "1648",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体门店、套房房型及权益请询"
  },
  {
    "id": "gz-w-wonderful-king-jan02-2027",
    "hotel": "广州W酒店",
    "englishName": "W GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "壮美大床房",
    "breakfast": "双早",
    "price": "1528",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-premium-city-king-jan02-2027",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "尊贵城景大床房",
    "breakfast": "双早",
    "price": "1748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-ritz-canton-tower-river-jan02-2027",
    "hotel": "广州丽思卡尔顿酒店",
    "englishName": "THE RITZ-CARLTON GUANGZHOU",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "广州塔江景房",
    "breakfast": "双早",
    "price": "2078",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体床型和景观请询"
  },
  {
    "id": "hk-regent-harbour-jan02-2027",
    "hotel": "香港丽晶酒店",
    "englishName": "REGENT HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "维港海景房",
    "breakfast": "双早",
    "price": "8248",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体床型、景观及房态请询"
  },
  {
    "id": "hk-kimpton-seaview-jan02-2027",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景房",
    "breakfast": "双早",
    "price": "3298",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kimpton-central-harbour-jan02-2027",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "中央维港海景房",
    "breakfast": "双早",
    "price": "4068",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "具体床型及景观请询"
  },
  {
    "id": "hk-kimpton-seaview-breakfast-pending-jan02-2027",
    "hotel": "香港尖沙咀金普顿酒店",
    "englishName": "KIMPTON TSIM SHA TSUI HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景房",
    "breakfast": "早餐请询",
    "price": "2748",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "早餐及床型待确认"
  },
  {
    "id": "hk-conrad-seaview-twin-jan02-2027",
    "hotel": "香港港丽康莱德酒店",
    "englishName": "CONRAD HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景双床房",
    "breakfast": "双早",
    "price": "3298",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-deluxe-jan02-2027",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "豪华房",
    "breakfast": "双早",
    "price": "2308",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kowloon-shangri-seaview-king-jan02-2027",
    "hotel": "九龙香格里拉酒店",
    "englishName": "KOWLOON SHANGRI-LA, HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景大床房",
    "breakfast": "双早",
    "price": "3188",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-renaissance-seaview-jan02-2027",
    "hotel": "香港万丽海景酒店",
    "englishName": "RENAISSANCE HONG KONG HARBOUR VIEW HOTEL",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景房",
    "breakfast": "双早",
    "price": "2748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "hk-kerry-seaview-jan02-2027",
    "hotel": "香港嘉里酒店",
    "englishName": "KERRY HOTEL HONG KONG",
    "city": "香港",
    "cityEnglish": "HONG KONG",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-02"
    ],
    "expiresOn": "2027-01-02",
    "room": "海景房",
    "breakfast": "早餐请询",
    "price": "2748",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-andaz-premium-seaview-suite-jan07-08-2027",
    "hotel": "深圳湾安达仕酒店",
    "englishName": "ANDAZ SHENZHEN BAY",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-07",
      "2027-01-08"
    ],
    "expiresOn": "2027-01-08",
    "room": "尊贵海景套房",
    "breakfast": "双早",
    "price": "3948",
    "priceUnit": "人民币 / 晚",
    "status": "available",
    "highlight": "1月7日或8日入住，单晚价格"
  },
  {
    "id": "sz-andaz-premium-seaview-suite-jan07-09-package-2027",
    "hotel": "深圳湾安达仕酒店",
    "englishName": "ANDAZ SHENZHEN BAY",
    "city": "深圳",
    "cityEnglish": "SHENZHEN",
    "region": "粤港澳",
    "homepage": true,
    "expiresOn": "2027-01-07",
    "room": "尊贵海景套房 · 两晚连住",
    "breakfast": "双早",
    "price": "7578",
    "priceUnit": "人民币 / 两晚总价",
    "status": "available",
    "checkIn": "2027-01-07",
    "checkOut": "2027-01-09",
    "dateLabel": "1月7日入住 · 1月9日退房 · 两晚连住（房期请询）"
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
