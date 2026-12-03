// Facts of the client: veon/client.json (C-002, C-004, C-006, C-008, C-009, C-010) and design/concept.md 8.1.
// Nothing here is invented: prices, addresses, hours and channels come from the client's own pages.

export const phone = {
  display: "(093) 177-1643",
  href: "tel:+380931771643",
};

export const telegram = { label: "Telegram", href: "https://t.me/LazerhouseRegion1Bot" };
export const viber = { label: "Viber", href: "viber://pa?chatURI=lazerhouse_region" };

export const hours = { from: 9, to: 21, text: "Щодня 9:00–21:00", long: "без перерв і вихідних" };

export const licence = "Ліцензія МОЗ України АЕ #459488 від 4.09.2014";

export interface Branch { street: string; }
export const branches: Branch[] = [
  { street: "вул. Під Дубом, 26а" },
  { street: "вул. Угорська, 12е" },
  { street: "вул. В. Великого, 61" },
];

export const mapHref = (street: string): string =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`Львів, ${street}`);

export interface Zone { name: string; price: number; vip: number; }
/** Laser hair removal, women, UAH: price / VIP price (C-008). Sorted by price for the scale. */
export const zones: Zone[] = [
  { name: "Верхня губа", price: 250, vip: 280 },
  { name: "Пахви", price: 430, vip: 500 },
  { name: "Бікіні неглибоке", price: 770, vip: 850 },
  { name: "Гомілки", price: 890, vip: 1000 },
  { name: "Бікіні глибоке", price: 1120, vip: 1250 },
  { name: "Ноги повністю", price: 2050, vip: 2250 },
];
export const scaleMax = 2250;

export interface Offer { value: string; text: string; }
/** Promotions valid 01.12.2026–31.12.2026, not combined (C-009, concept 8.1). */
export const offers: Offer[] = [
  { value: "−40%", text: "на лазерну епіляцію новим пацієнтам" },
  { value: "−25%", text: "військовим і ветеранам" },
  { value: "−20%", text: "на курс із 4 процедур" },
  { value: "від 5\u00a0000\u00a0грн", text: "розстрочка на послуги" },
  { value: "5, 10, 15%", text: "дисконтна картка" },
];

export interface Direction { name: string; detail?: string; }
export const directions: Direction[] = [
  { name: "Лазерна косметологія", detail: "CO2-шліфування, PicoSure Focus, Morpheus; видалення тату, рубців, розтяжок, пігментації" },
  { name: "Лазерна терапія для дітей", detail: "родимки, невус Ота і Беккера, гемангіоми, «винні плями»" },
  { name: "Ін'єкційна косметологія" },
  { name: "Косметологія обличчя й тіла", detail: "HydraFacial, INDIBA, Coolsculpting, Endosphere, LPG" },
  { name: "Трихологія" },
  { name: "Подологія" },
];

export const partnership = {
  phone: { display: "+380 93 177 16 11", href: "tel:+380931771611" },
  email: "info@lazerhouse.com.ua",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/lazerhouseukraine/" },
  { label: "Facebook", href: "https://www.facebook.com/lazerhouseukraine/" },
  { label: "Telegram-канал", href: "https://t.me/lazerhouse_ukraine" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCOwEhF7hB8mKewYgrieLmfw" },
  { label: "TikTok", href: "https://www.tiktok.com/@lazerhouseukraine" },
];

export const nav = [
  { label: "Ціни", href: "#prices" },
  { label: "Філії", href: "#branches" },
  { label: "Як проходить", href: "#process" },
  { label: "Послуги", href: "#directions" },
  { label: "Акції", href: "#aktsii" },
];

export const futureNote = "Розділ у розробці";

/** "2050" -> "2 050" with a no-break space (Ukrainian digit grouping). */
export const uah = (n: number): string =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
