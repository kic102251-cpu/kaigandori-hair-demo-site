export const store = {
  name: "海岸通り美容室",
  shortName: "海岸通り",
  address: "三重県南牟婁郡御浜町下市木4649-26",
  phone: "05979-2-0477",
  tel: "0597920477",
  freeDial: "0120-204-774",
  freeDialTel: "0120204774",
  area: "三重県御浜町 下市木",
  hours: "8:30〜18:00",
  closed: "毎週月曜・第2第3火曜",
  parking: "駐車場あり",
  accessibility: "バリアフリー対応",
  instagramId: "@kaigan_hair",
  instagramUrl: "https://www.instagram.com/kaigan_hair/",
  referenceUrl: "https://kaigandori1987.amebaownd.com/",
} as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  store.address,
)}&output=embed`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${store.name} ${store.address}`,
)}`;

export const photos = {
  hero: "/images/kaigan-hero-salon.png",
  interior: "/images/kaigan-salon-interior.png",
  ceremony: "/images/kaigan-kitsuke-seijinshiki.png",
  tools: "/images/kaigan-hair-menu-tools.png",
} as const;
