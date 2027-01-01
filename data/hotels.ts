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
    "id": "sz-jinmao-jw-marriott-twin-jan01-2027",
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
    "room": "双床房",
    "breakfast": "双早",
    "price": "1598",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "sz-marriott-nanshan-king-jan01-2027",
    "hotel": "深圳中洲万豪酒店",
    "englishName": "SHENZHEN MARRIOTT HOTEL NANSHAN",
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
    "price": "1598",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-tianhe-hilton-jan01-2027",
    "hotel": "广州天河希尔顿酒店",
    "englishName": "HILTON GUANGZHOU TIANHE",
    "city": "广州",
    "cityEnglish": "GUANGZHOU",
    "region": "粤港澳",
    "homepage": true,
    "availableDates": [
      "2027-01-01"
    ],
    "expiresOn": "2027-01-01",
    "room": "大床或双床房（具体床型请询）",
    "breakfast": "双早",
    "price": "950",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
  {
    "id": "gz-baiyun-marriott-jan01-2027",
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
    "room": "大床或双床房（具体床型请询）",
    "breakfast": "双早",
    "price": "750",
    "priceUnit": "人民币 / 晚",
    "status": "available"
  },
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
