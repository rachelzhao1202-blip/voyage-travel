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
      "id": "sh-kimpton-qiantan-cool-king-20261218",
      "hotel": "上海金普顿前滩酒店",
      "englishName": "KIMPTON QIANTAN SHANGHAI",
      "city": "上海",
      "cityEnglish": "SHANGHAI",
      "region": "江浙沪",
      "homepage": true,
      "checkIn": "2026-12-18",
      "checkOut": "2026-12-19",
      "dateLabel": "12月18日入住 · 1晚",
      "room": "酷享大床",
      "breakfast": "双早",
      "price": "1378",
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
    "price": "788",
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
    checkIn: "2026-12-17",
    checkOut: "2026-12-19",
    expiresOn: "2026-12-18",
    dateLabel: "12月17日入住至12月19日退房 · 可按晚拆订",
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
    checkIn: "2026-12-17",
    checkOut: "2026-12-19",
    expiresOn: "2026-12-18",
    dateLabel: "12月17日入住至12月19日退房 · 可按晚拆订",
    room: "房型请询",
    breakfast: "双早",
    price: "2200",
    priceUnit: "人民币 / 晚",
    status: "available",
  },
  {
    id: "hk-the-hari-20261214",
    hotel: "香港夏利酒店",
    englishName: "THE HARI HONG KONG",
    city: "香港",
    cityEnglish: "HONG KONG",
    region: "粤港澳",
    homepage: true,
    checkIn: "2026-12-17",
    checkOut: "2026-12-18",
    expiresOn: "2026-12-17",
    dateLabel: "12月17日入住至12月18日退房 · 可按晚拆订",
    room: "房型请询",
    breakfast: "双早",
    price: "1400",
    priceUnit: "人民币 / 晚",
    status: "available",
  },
];
