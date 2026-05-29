/* =====================================================
   SHAKARIM — Магазин премиум электроники
   Чистая архитектура для дипломной работы
   ===================================================== */

/* ===== КОНСТАНТЫ ===== */

const CITIES = ['Алматы', 'Астана', 'Шымкент', 'Семей', 'Караганда', 'Актобе'];

const CATEGORIES = [
  { id: 'phones',     name: 'Смартфоны',   icon: 'phone' },
  { id: 'iphone',     name: 'iPhone',      icon: 'apple' },
  { id: 'laptops',    name: 'Ноутбуки',    icon: 'laptop' },
  { id: 'macbook',    name: 'MacBook',     icon: 'macbook' },
  { id: 'headphones', name: 'Наушники',    icon: 'headphones' },
  { id: 'tv',         name: 'Телевизоры',  icon: 'tv' },
  { id: 'tablets',    name: 'Планшеты',    icon: 'tablet' }
];

const BRANDS = ['Samsung', 'Apple', 'Lenovo', 'ASUS', 'Acer', 'HP', 'Xiaomi', 'Huawei', 'Sony', 'LG'];

const CAT_ICONS = {
  phone:      '<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="2" width="12" height="20" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M10 19h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  apple:      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 12.5c0-2.5 2-3.5 2-3.5-1-1.5-2.5-2-3.5-2-1.5 0-2.5 1-3.5 1s-2-1-3.5-1c-2 0-4 1.5-4 4.5C4.5 16 7 21 9 21c1 0 1.5-.5 3-.5s2 .5 3 .5c2 0 4-4 4-5 0 0-2-1-2-3.5zM14 5c1-1 1.5-2 1.5-3-1 0-2 .5-2.5 1.5s-1 1.5-.5 2.5c1 0 1.5-.5 1.5-1z"/></svg>',
  laptop:     '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="11" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M2 20h20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  macbook:    '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="11" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M2 20h20M10 16h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  headphones: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="3" y="13" width="5" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="16" y="13" width="5" height="8" rx="2" stroke="currentColor" stroke-width="1.8"/></svg>',
  tv:         '<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 22h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  tablet:     '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M11 19h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
};

/* ===== Резервная картинка (SVG если фото не загрузится) ===== */
const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#A855F7"/><stop offset="1" stop-color="#E9D5FF"/>
  </linearGradient></defs>
  <rect width="300" height="300" rx="20" fill="#F5F0FF"/>
  <rect x="90" y="60" width="120" height="180" rx="20" fill="url(#g)"/>
  <text x="150" y="285" text-anchor="middle" font-family="Arial" font-size="12" fill="#7C3AED" font-weight="700">SHAKARIM</text>
</svg>`);

/* ===== ТОВАРЫ (с реальными фото через image URL) ===== */
/* Фото берём с Unsplash (стабильные публичные URL).
   Если фото не загрузится — сработает onerror и подставится резервная картинка. */

const PRODUCTS = [
  /* ========== НОВЫЕ ТОВАРЫ 2026 ========== */
  {
    id: 100, cat: 'iphone', brand: 'Apple', name: 'iPhone 17 Pro Max 512GB',
    price: 899990, rating: 5.0, badge: 'new',
    image: 'https://stevestore.ru/upload/iblock/d15/2bfwh12kgduycrd33viglfo860tez3aa.jpg',
    desc: 'Революционный флагман Apple с титаном 2-го поколения, чипом A19 Pro и AI-камерой 200 МП.',
    specs: { 'Экран': '6.9" Super Retina XDR', 'Чип': 'Apple A19 Pro', 'Память': '512 ГБ', 'Камера': '200 + 48 + 48 МП', 'Корпус': 'Титан Grade 5', 'ОС': 'iOS 19' }
  },
  {
    id: 101, cat: 'phones', brand: 'Samsung', name: 'Samsung Galaxy S26 Ultra 512GB',
    price: 749990, rating: 4.9, badge: 'new',
    image: 'https://ir.ozone.ru/s3/multimedia-1-x/9127918617.jpg',
    desc: 'Флагман Samsung с AI Galaxy Intelligence, камерой 250 МП и встроенным S Pen.',
    specs: { 'Экран': '6.9" Dynamic AMOLED 3X', 'Процессор': 'Snapdragon 8 Gen 4', 'Память': '16/512 ГБ', 'Камера': '250 + 50 + 50 МП', 'Батарея': '5500 мАч' }
  },
  {
    id: 102, cat: 'phones', brand: 'Xiaomi', name: 'Xiaomi 17 Ultra 1TB',
    price: 749990, rating: 4.8, badge: 'new',
    image: 'https://sc04.alicdn.com/kf/Heef0aaedefa440a28faa5a05c15d050cc/Latest-New-Original-xiaomi-17-Ultra-Leica-Edition-New-Deca-Core-CDMA-Phone-6.9inch-Screen-Snapdragon-8-Elite-Gen-5-HyperOS-3.png',
    desc: 'Профессиональный камерофон с оптикой Leica Summilux и 1-дюймовым сенсором.',
    specs: { 'Экран': '6.8" LTPO AMOLED 144Hz', 'Процессор': 'Snapdragon 8 Gen 4', 'Память': '16/1024 ГБ', 'Камера': '50+50+50+50 МП Leica', 'Зарядка': '120W' }
  },
  {
    id: 103, cat: 'macbook', brand: 'Apple', name: 'MacBook Pro 16" M6 Max 2TB',
    price: 2199990, rating: 5.0, badge: 'new',
    image: 'https://avatars.mds.yandex.net/get-mpic/16417422/2a00000196f2308f64cc5da353bcf5ad1cbe/orig',
    desc: 'Самый мощный MacBook Pro с чипом M6 Max — для профессионалов, требующих максимума.',
    specs: { 'Экран': '16.2" Liquid Retina XDR', 'Чип': 'Apple M6 Max', 'ОЗУ': '64 ГБ', 'SSD': '2 ТБ', 'Батарея': 'до 26 ч' }
  },
  {
    id: 104, cat: 'headphones', brand: 'Apple', name: 'AirPods Pro 3',
    price: 129990, rating: 4.9, badge: 'new',
    image: 'https://spb.wishmaster.me/upload/iblock/2e3/p3sf4yq19l09z3s83me207ferxavzv9f.jpg',
    desc: 'Новые AirPods Pro 3 с улучшенным ANC, измерением пульса и Lossless звуком.',
    specs: { 'Тип': 'TWS', 'Шумоподавление': 'Adaptive Audio 2.0', 'Время работы': 'до 36 ч', 'Зарядка': 'USB-C / Qi2', 'Защита': 'IP57', 'Чип': 'H3' }
  },

  /* ========== СМАРТФОНЫ ========== */
  {
    id: 1, cat: 'phones', brand: 'Samsung', name: 'Samsung Galaxy S24 Ultra 256GB',
    price: 599990, old: 679990, rating: 4.9, badge: 'hit',
    image: 'https://static01.galaxus.com/productimages/2/0/7/6/1/3/5/4/2/4/0/4/9/9/9/8/8/7/3/349a15a3-4c34-484e-abc9-e9b100826a30.jpg_sea.jpeg',
    desc: 'Флагман Samsung с титановым корпусом, Snapdragon 8 Gen 3 и революционным AI.',
    specs: { 'Экран': '6.8" Dynamic AMOLED', 'Память': '12/256 ГБ', 'Камера': '200+50+12 МП', 'Батарея': '5000 мАч' }
  },
  {
    id: 2, cat: 'phones', brand: 'Samsung', name: 'Samsung Galaxy S24 128GB',
    price: 399990, rating: 4.7,
    image: 'https://main-cdn.sbermegamarket.ru/big2/hlr-system/207/702/690/321/910/26/100066240536b0.jpg',
    desc: 'Компактный флагман с великолепным AMOLED-экраном и тройной камерой.',
    specs: { 'Экран': '6.2" Dynamic AMOLED', 'Память': '8/128 ГБ', 'Камера': '50 МП', 'Батарея': '4000 мАч' }
  },
  {
    id: 3, cat: 'phones', brand: 'Xiaomi', name: 'Xiaomi 14 Pro 512GB',
    price: 449990, old: 499990, rating: 4.6, badge: 'sale',
    image: 'https://avatars.mds.yandex.net/get-mpic/12409214/2a00000190309111596c918d7296bc357488/9hq',
    desc: 'Топовая модель с оптикой Leica и быстрой зарядкой 120W.',
    specs: { 'Экран': '6.73" AMOLED 120Hz', 'Память': '12/512 ГБ', 'Камера': '50+50+50 МП Leica', 'Зарядка': '120W' }
  },
  {
    id: 4, cat: 'phones', brand: 'Xiaomi', name: 'Xiaomi Redmi Note 13 Pro 256GB',
    price: 159990, rating: 4.5,
    image: 'https://i05.appmifile.com/997_item_uk/12/01/2024/f230bb1b4634168983eb59306b3de78b.png',
    desc: 'Лучший выбор в среднем сегменте: AMOLED, 200 МП и быстрая зарядка.',
    specs: { 'Экран': '6.67" AMOLED', 'Память': '8/256 ГБ', 'Камера': '200 МП', 'Батарея': '5100 мАч' }
  },
  {
    id: 5, cat: 'phones', brand: 'Huawei', name: 'Huawei Pura 70 Ultra 512GB',
    price: 529990, rating: 4.7,
    image: 'https://avatars.mds.yandex.net/get-mpic/15259477/2a00000196b4ce233b805da080c5bf431439/orig',
    desc: 'Премиальный смартфон с уникальной выдвижной камерой Ultra Lighting.',
    specs: { 'Экран': '6.8" LTPO OLED', 'Камера': '50+50+50 МП', 'Память': '16/512 ГБ' }
  },
  {
    id: 6, cat: 'phones', brand: 'Sony', name: 'Sony Xperia 1 VI 256GB',
    price: 649990, rating: 4.6,
    image: 'https://avatars.mds.yandex.net/get-mpic/4490717/2a000001952323a445780eeedfa9b8f0e3cf/orig',
    desc: 'Смартфон для творцов: 4K-дисплей, профессиональная камера ZEISS.',
    specs: { 'Экран': '6.5" 4K OLED', 'Камера': '48+12+12 МП', 'Память': '12/256 ГБ' }
  },

  /* ========== iPHONE ========== */
  {
    id: 11, cat: 'iphone', brand: 'Apple', name: 'iPhone 16 Pro Max 256GB',
    price: 799990, rating: 5.0, badge: 'hit',
    image: 'https://ir.ozone.ru/s3/multimedia-1-r/7258297455.jpg',
    desc: 'Самый продвинутый iPhone с титаном Grade 5, чипом A18 Pro и революционной камерой.',
    specs: { 'Экран': '6.9" Super Retina XDR', 'Чип': 'A18 Pro', 'Память': '256 ГБ', 'Камера': '48+48+12 МП', 'Корпус': 'Титан' }
  },
  {
    id: 12, cat: 'iphone', brand: 'Apple', name: 'iPhone 16 Pro 128GB',
    price: 649990, rating: 4.9,
    image: 'https://ir.ozone.ru/s3/multimedia-1-a/7151532526.jpg',
    desc: 'Профессиональный iPhone в компактном форм-факторе.',
    specs: { 'Экран': '6.3" Super Retina XDR', 'Чип': 'A18 Pro', 'Память': '128 ГБ', 'Камера': '48 МП' }
  },
  {
    id: 13, cat: 'iphone', brand: 'Apple', name: 'iPhone 16 256GB',
    price: 499990, rating: 4.8,
    image: 'https://avatars.mds.yandex.net/get-mpic/1865278/2a00000192f43a0ae6d8347411360ccd32bc/orig',
    desc: 'Идеальный iPhone для большинства пользователей с новым чипом и улучшенной камерой.',
    specs: { 'Экран': '6.1" Super Retina XDR', 'Чип': 'A18', 'Память': '256 ГБ', 'Камера': '48 МП' }
  },
  {
    id: 14, cat: 'iphone', brand: 'Apple', name: 'iPhone 15 Pro 256GB',
    price: 549990, old: 619990, rating: 4.9, badge: 'sale',
    image: 'https://ir.ozone.ru/s3/multimedia-w/6849223412.jpg',
    desc: 'iPhone 15 Pro с титановым корпусом и USB-C.',
    specs: { 'Экран': '6.1" ProMotion', 'Чип': 'A17 Pro', 'Память': '256 ГБ', 'Корпус': 'Титан' }
  },
  {
    id: 15, cat: 'iphone', brand: 'Apple', name: 'iPhone 15 128GB',
    price: 379990, rating: 4.7,
    image: 'https://apple-avenue.ru/upload/dev2fun.imagecompress/webp/iblock/5b1/2rw9t71qi0zd66npqvut6hcco4fjpuov.webp',
    desc: 'iPhone 15 с Dynamic Island и USB-C портом.',
    specs: { 'Экран': '6.1" Super Retina XDR', 'Чип': 'A16 Bionic', 'Память': '128 ГБ' }
  },

  /* ========== НОУТБУКИ ========== */
  {
    id: 21, cat: 'laptops', brand: 'ASUS', name: 'ASUS ROG Strix G16 RTX 4070',
    price: 699990, old: 799990, rating: 4.8, badge: 'sale',
    image: 'https://assets.nvidia.partners/images/png/34-236-492-10.png',
    desc: 'Игровой ноутбук с RTX 4070, экраном 240Hz и продвинутым охлаждением.',
    specs: { 'Экран': '16" QHD 240Hz', 'Процессор': 'Core i9-13980HX', 'Видео': 'RTX 4070', 'ОЗУ': '32 ГБ' }
  },
  {
    id: 22, cat: 'laptops', brand: 'Lenovo', name: 'Lenovo Legion Pro 7i',
    price: 849990, rating: 4.9, badge: 'hit',
    image: 'https://forcecom.kz/upload/iblock/2b0/0xh4cs88f13r8dkql3w8gfxpowbkh208.webp',
    desc: 'Топовый игровой ноутбук с RTX 4080 и интеллектуальной системой охлаждения.',
    specs: { 'Экран': '16" WQXGA 240Hz', 'Видео': 'RTX 4080', 'ОЗУ': '32 ГБ', 'SSD': '1 ТБ' }
  },
  {
    id: 23, cat: 'laptops', brand: 'Lenovo', name: 'Lenovo ThinkPad X1 Carbon',
    price: 529990, rating: 4.7,
    image: 'https://www.litera-l.ru/image/cache/catalog/notebook/lenovo/x1-carbon-g9/lenovo-thinkpad-x1-carbon-gen-9-litera-l-ru-900x700.jpg',
    desc: 'Бизнес-ноутбук премиум-класса с лёгким углеродным корпусом.',
    specs: { 'Экран': '14" 2.8K OLED', 'Процессор': 'Core Ultra 7', 'ОЗУ': '16 ГБ', 'Вес': '1.12 кг' }
  },
  {
    id: 24, cat: 'laptops', brand: 'Acer', name: 'Acer Predator Helios 18',
    price: 759990, rating: 4.7,
    image: 'https://static2-ecemea.acer.com/media/catalog/product/_/p/_predator-helios-neo-18-phn18-71-4zone-bl-on-black-main1000_nh.qnrek.001.png',
    desc: 'Большой игровой ноутбук с экраном 18" и охлаждением AeroBlade.',
    specs: { 'Экран': '18" WQXGA 240Hz', 'Процессор': 'Core i9-14900HX', 'Видео': 'RTX 4080' }
  },
  {
    id: 25, cat: 'laptops', brand: 'HP', name: 'HP Omen 16',
    price: 589990, rating: 4.6,
    image: 'https://cdn1.ozone.ru/s3/multimedia-o/6676588752.jpg',
    desc: 'Стильный игровой ноутбук с агрессивным дизайном и мощной начинкой.',
    specs: { 'Экран': '16" QHD 165Hz', 'Видео': 'RTX 4070', 'ОЗУ': '32 ГБ' }
  },
  {
    id: 26, cat: 'laptops', brand: 'ASUS', name: 'ASUS Zenbook 14 OLED',
    price: 449990, rating: 4.7,
    image: 'https://avatars.mds.yandex.net/get-mpic/17878411/2a000001992fa68fe0f2bffce02854e13ede/orig',
    desc: 'Премиальный ультрабук с великолепным OLED-экраном.',
    specs: { 'Экран': '14" 2.8K OLED', 'Процессор': 'Core Ultra 7', 'Вес': '1.2 кг' }
  },

  /* ========== MACBOOK ========== */
  {
    id: 31, cat: 'macbook', brand: 'Apple', name: 'MacBook Pro 16" M4 Max 1TB',
    price: 1799990, rating: 5.0, badge: 'hit',
    image: 'https://playgame34.ru/wp-content/uploads/2026/02/147.jpg',
    desc: 'Самый мощный MacBook Pro с чипом M4 Max для профессиональных задач.',
    specs: { 'Экран': '16.2" Liquid Retina XDR', 'Чип': 'M4 Max', 'ОЗУ': '36 ГБ', 'SSD': '1 ТБ' }
  },
  {
    id: 32, cat: 'macbook', brand: 'Apple', name: 'MacBook Pro 14" M4 Pro 512GB',
    price: 1099990, rating: 4.9,
    image: 'https://media.ixbt.site/1600x900/smart/https://www.ixbt.com/img/n1/news/2024/7/0/M4-Mac-e1724512320401_large.jpg',
    desc: 'Компактный профессиональный MacBook с впечатляющей производительностью.',
    specs: { 'Экран': '14.2" Liquid Retina XDR', 'Чип': 'M4 Pro', 'ОЗУ': '24 ГБ', 'SSD': '512 ГБ' }
  },
  {
    id: 33, cat: 'macbook', brand: 'Apple', name: 'MacBook Air 15" M3 256GB',
    price: 759990, rating: 4.8,
    image: 'https://avatars.mds.yandex.net/get-mpic/1923211/2a0000019413c7196447590a188864e2ef2e/orig',
    desc: 'Тонкий и лёгкий MacBook Air с большим 15-дюймовым экраном.',
    specs: { 'Экран': '15.3" Liquid Retina', 'Чип': 'M3', 'ОЗУ': '8 ГБ', 'Вес': '1.51 кг' }
  },
  {
    id: 34, cat: 'macbook', brand: 'Apple', name: 'MacBook Air 13" M3 256GB',
    price: 599990, old: 649990, rating: 4.8, badge: 'sale',
    image: 'https://basket-16.wbbasket.ru/vol2425/part242519/242519367/images/big/1.webp',
    desc: 'Классический MacBook Air теперь с чипом M3.',
    specs: { 'Экран': '13.6" Liquid Retina', 'Чип': 'M3', 'ОЗУ': '8 ГБ', 'SSD': '256 ГБ' }
  },

  /* ========== НАУШНИКИ ========== */
  {
    id: 41, cat: 'headphones', brand: 'Apple', name: 'AirPods Pro 2 USB-C',
    price: 99990, rating: 4.9, badge: 'hit',
    image: 'https://images.biggeek.ru/1/870/a242/22739-99718518-503Airpodspro2@2x.png',
    desc: 'Беспроводные наушники с активным шумоподавлением и пространственным аудио.',
    specs: { 'Тип': 'TWS', 'ANC': 'Активное', 'Время работы': 'до 30 ч', 'Защита': 'IPX4' }
  },
  {
    id: 42, cat: 'headphones', brand: 'Apple', name: 'AirPods Max',
    price: 269990, rating: 4.7,
    image: 'https://fumiko.ru/upload/iblock/27d/zh8xzfjcgp3eji1ienbvznesw81krhjb.jpg',
    desc: 'Премиальные накладные наушники Apple с алюминиевым корпусом.',
    specs: { 'Тип': 'Накладные', 'Драйверы': '40 мм', 'ANC': 'Да', 'Вес': '384 г' }
  },
  {
    id: 43, cat: 'headphones', brand: 'Sony', name: 'Sony WH-1000XM5',
    price: 159990, old: 189990, rating: 4.9, badge: 'sale',
    image: 'https://cdn.mtscdn.ru/upload/iblock/2b0/3.jpg',
    desc: 'Эталон шумоподавления среди беспроводных наушников.',
    specs: { 'Драйверы': '30 мм', 'ANC': 'Передовое', 'Время работы': 'до 30 ч', 'Bluetooth': '5.2' }
  },
  {
    id: 44, cat: 'headphones', brand: 'Sony', name: 'Sony WF-1000XM5',
    price: 119990, rating: 4.8,
    image: 'https://cdn.iport.ru/iblock/72f/72f5a29c3897b1ab69e02343068238ec/e9ebc11678084d2f9964979d23195a81.jpg',
    desc: 'Топовые TWS-наушники Sony с великолепным звуком и ANC.',
    specs: { 'Тип': 'TWS', 'ANC': 'Да', 'Время работы': 'до 24 ч', 'Защита': 'IPX4' }
  },
  {
    id: 45, cat: 'headphones', brand: 'Samsung', name: 'Samsung Galaxy Buds3 Pro',
    price: 79990, rating: 4.6,
    image: 'https://i.ebayimg.com/images/g/4SIAAOSw-d9nIlo5/s-l1600.jpg',
    desc: 'Стильные TWS-наушники с пространственным аудио и AI-функциями.',
    specs: { 'Тип': 'TWS', 'ANC': 'Да', 'Время работы': 'до 26 ч' }
  },
  {
    id: 46, cat: 'headphones', brand: 'Xiaomi', name: 'Xiaomi Redmi Buds 5 Pro',
    price: 24990, rating: 4.4,
    image: 'https://avatars.mds.yandex.net/get-mpic/17990065/2a0000019a22be34a87bfc45491ecf30c70b/orig',
    desc: 'Бюджетные TWS-наушники с отличным соотношением цена/качество.',
    specs: { 'ANC': '52 дБ', 'Время работы': 'до 38 ч' }
  },

  /* ========== ТЕЛЕВИЗОРЫ ========== */
  {
    id: 51, cat: 'tv', brand: 'Samsung', name: 'Samsung Neo QLED 65" QN90D',
    price: 899990, old: 999990, rating: 4.9, badge: 'sale',
    image: 'https://object.pscloud.io/cms/cms/Photo/img_0_95_3015_0_1_cqXOgm.jpg',
    desc: 'Премиальный Mini LED телевизор с потрясающей яркостью и контрастом.',
    specs: { 'Диагональ': '65"', 'Разрешение': '4K UHD', 'Технология': 'Neo QLED', 'Частота': '120 Гц' }
  },
  {
    id: 52, cat: 'tv', brand: 'Samsung', name: 'Samsung Crystal UHD 55" CU8000',
    price: 299990, rating: 4.6,
    image: 'https://images.samsung.com/is/image/samsung/p6pim/kz_kz/ue65u8000fuxkz/gallery/kz-kz-uhd-u8000-573155-ue65u8000fuxkz-550366515?$Q90_1368_1094_F_JPG$',
    desc: 'Доступный 4K-телевизор с отличным изображением.',
    specs: { 'Диагональ': '55"', 'Разрешение': '4K UHD', 'Smart TV': 'Tizen' }
  },
  {
    id: 53, cat: 'tv', brand: 'LG', name: 'LG OLED evo 55" C4',
    price: 849990, rating: 5.0, badge: 'hit',
    image: 'https://www.lg.com/content/dam/channel/wcms/au/images/tvs/oled42c3psa_aau_ehap_au_c/gallery/DZ2.jpg',
    desc: 'OLED-телевизор с идеальным чёрным цветом и кинематографическим качеством.',
    specs: { 'Диагональ': '55"', 'Технология': 'OLED evo', 'Разрешение': '4K', 'Частота': '120 Гц' }
  },
  {
    id: 54, cat: 'tv', brand: 'LG', name: 'LG QNED 65" 80T',
    price: 599990, rating: 4.7,
    image: 'https://avatars.mds.yandex.net/get-mpic/5220188/2a0000018faea3e8b97ec413135164a55c8f/orig',
    desc: 'Большой QNED-телевизор с квантовыми точками.',
    specs: { 'Диагональ': '65"', 'Технология': 'QNED', 'Разрешение': '4K' }
  },
  {
    id: 55, cat: 'tv', brand: 'Sony', name: 'Sony BRAVIA 9 65" K-65XR90',
    price: 1199990, rating: 4.9,
    image: 'https://pic.clubic.com/v1/images/2213478/raw',
    desc: 'Флагманский Mini LED от Sony с процессором XR Cognitive.',
    specs: { 'Диагональ': '65"', 'Тип': 'Mini LED', 'OC': 'Google TV' }
  },
  {
    id: 56, cat: 'tv', brand: 'Xiaomi', name: 'Xiaomi TV A2 55"',
    price: 189990, rating: 4.4,
    image: 'https://ogo1.ru/upload/iblock/a5d/f4tfhcoa60gckml1a5jyyoxgk4kxhecu.jpeg',
    desc: 'Доступный 4K Smart TV с поддержкой современных стандартов HDR.',
    specs: { 'Диагональ': '55"', 'Разрешение': '4K', 'OC': 'Android TV' }
  },

  /* ========== ПЛАНШЕТЫ ========== */
  {
    id: 61, cat: 'tablets', brand: 'Apple', name: 'iPad Pro 13" M4 256GB',
    price: 799990, rating: 4.9,
    image: 'https://img-new.cgtrader.com/items/5286597/bf06e18f9c/large/apple-ipad-pro-m4-13-inch-black-3d-model-bf06e18f9c.jpg',
    desc: 'Самый тонкий iPad с экраном Ultra Retina XDR Tandem OLED и чипом M4.',
    specs: { 'Экран': '13" Tandem OLED 120Hz', 'Чип': 'M4', 'Память': '256 ГБ' }
  },
  {
    id: 62, cat: 'tablets', brand: 'Apple', name: 'iPad Air 11" M2 128GB',
    price: 399990, rating: 4.8,
    image: 'https://avatars.mds.yandex.net/get-mpic/14353726/2a000001979b36329735cf21d9b4677004e3/orig',
    desc: 'Универсальный iPad Air с чипом M2 и поддержкой Apple Pencil Pro.',
    specs: { 'Экран': '11" Liquid Retina', 'Чип': 'M2', 'Память': '128 ГБ' }
  },
  {
    id: 63, cat: 'tablets', brand: 'Samsung', name: 'Samsung Galaxy Tab S10 Ultra',
    price: 649990, rating: 4.7, badge: 'hit',
    image: 'https://ir.ozone.ru/s3/multimedia-1-w/c1000/7877806052.jpg',
    desc: 'Огромный Android-планшет с AMOLED-экраном и поддержкой S Pen.',
    specs: { 'Экран': '14.6" AMOLED 2X', 'ОЗУ': '12 ГБ', 'Память': '256 ГБ' }
  },
  {
    id: 64, cat: 'tablets', brand: 'Samsung', name: 'Samsung Galaxy Tab S9 FE',
    price: 229990, rating: 4.5,
    image: 'https://avatars.mds.yandex.net/get-mpic/5191276/2a000001948ecf55122cd0016996ed6db2a6/orig',
    desc: 'Доступный планшет Samsung с большим экраном и защитой IP68.',
    specs: { 'Экран': '10.9" LCD 90Hz', 'Защита': 'IP68' }
  },
  {
    id: 65, cat: 'tablets', brand: 'Xiaomi', name: 'Xiaomi Pad 6 Pro',
    price: 199990, rating: 4.6,
    image: 'https://images.satu.kz/232811335_w640_h640_xiaomi-pad-6.jpg',
    desc: 'Производительный планшет на чипе Snapdragon 8+ Gen 1.',
    specs: { 'Экран': '11" 2.8K 144Hz', 'ОЗУ': '8 ГБ' }
  },
  {
    id: 66, cat: 'tablets', brand: 'Huawei', name: 'Huawei MatePad Pro 13.2',
    price: 439990, rating: 4.6,
    image: 'https://ir.ozone.ru/s3/multimedia-1-b/7327028747.jpg',
    desc: 'Тонкий и лёгкий планшет с великолепным OLED-экраном.',
    specs: { 'Экран': '13.2" OLED 144Hz', 'ОЗУ': '12 ГБ' }
  }
];

/* ===== STATE ===== */

const STATE = {
  cart: JSON.parse(localStorage.getItem('sk_cart') || '[]'),
  favs: JSON.parse(localStorage.getItem('sk_favs') || '[]'),
  reviews: JSON.parse(localStorage.getItem('sk_reviews') || '{}'),
  orders: JSON.parse(localStorage.getItem('sk_orders') || '[]'),
  user: JSON.parse(localStorage.getItem('sk_user') || 'null'),
  users: JSON.parse(localStorage.getItem('sk_users') || '[]'),
  city: localStorage.getItem('sk_city') || 'Алматы',
  currentProduct: null,
  authMode: 'login',
  reviewRating: 5,
  filter: 'all',
  buyNowId: null
};

function save() {
  localStorage.setItem('sk_cart', JSON.stringify(STATE.cart));
  localStorage.setItem('sk_favs', JSON.stringify(STATE.favs));
  localStorage.setItem('sk_reviews', JSON.stringify(STATE.reviews));
  localStorage.setItem('sk_orders', JSON.stringify(STATE.orders));
  localStorage.setItem('sk_users', JSON.stringify(STATE.users));
  localStorage.setItem('sk_city', STATE.city);
  if (STATE.user) localStorage.setItem('sk_user', JSON.stringify(STATE.user));
  else localStorage.removeItem('sk_user');
}

/* ===== УТИЛИТЫ ===== */

const $ = sel => document.querySelector(sel);
const fmt = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const getProduct = id => PRODUCTS.find(p => p.id === id);
const imgWithFallback = url => `${url}" onerror="this.src='${FALLBACK_IMG}';this.onerror=null;`;

function toast(text, type = 'success') {
  const icons = { success: '✓', error: '✕', warning: '!', info: 'i' };
  const el = document.createElement('div');
  el.className = 'toast ' + (type === 'success' ? '' : type);
  el.innerHTML = `<div class="toast-icon">${icons[type]}</div><div class="toast-text">${text}</div>`;
  $('#toastContainer').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2800);
}

function starsHTML(rating, size = 14) {
  const full = Math.floor(rating);
  let html = '';
  for (let i = 0; i < 5; i++) {
    html += `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${i < full ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5"><path d="m12 2 3 7 7 .8-5.3 4.7L18 22l-6-3.5L6 22l1.3-7.5L2 9.8 9 9l3-7z"/></svg>`;
  }
  return html;
}

/* ===== РЕНДЕР ОБЩИХ ЭЛЕМЕНТОВ ===== */

function renderNav() {
  $('#navMenu').innerHTML = `
    <a class="nav-link active" data-cat="all" onclick="navigateTo('home')">Главная</a>
    ${CATEGORIES.map(c => `<a class="nav-link" data-cat="${c.id}" onclick="openCategory('${c.id}')">${c.name}</a>`).join('')}
    <a class="nav-link" onclick="scrollToId('brandsSection')">Бренды</a>
    <a class="nav-link" onclick="scrollToId('promoSection')">Акции</a>`;
}

function renderCategories() {
  $('#categoriesGrid').innerHTML = CATEGORIES.map(c => `
    <div class="category-card" onclick="openCategory('${c.id}')">
      <div class="category-icon">${CAT_ICONS[c.icon]}</div>
      <div class="category-name">${c.name}</div>
    </div>`).join('');
}

function renderBrands() {
  $('#brandsGrid').innerHTML = BRANDS.map(b =>
    `<div class="brand-card" onclick="filterByBrand('${b}')">${b}</div>`
  ).join('');
}

function renderFooterCatalog() {
  $('#footerCatalog').innerHTML = CATEGORIES.map(c =>
    `<li><a onclick="openCategory('${c.id}')">${c.name}</a></li>`
  ).join('');
}

function renderCities() {
  $('#cityDropdown').innerHTML = CITIES.map(c =>
    `<div class="city-option" onclick="selectCity('${c}')">${c}</div>`
  ).join('');
  $('#orderCity').innerHTML = CITIES.map(c => `<option>${c}</option>`).join('');
}

/* ===== КАРТОЧКА ТОВАРА ===== */

function productCard(p) {
  const inFav = STATE.favs.includes(p.id);
  const badgeText = p.badge === 'hit' ? 'хит' : p.badge === 'new' ? 'new' : p.old ? '-' + Math.round((1 - p.price / p.old) * 100) + '%' : '';
  const badge = p.badge ? `<span class="product-badge ${p.badge}">${badgeText}</span>` : '';
  const old = p.old ? `<div class="product-old-price">${fmt(p.old)}</div>` : '';

  return `
    <div class="product-card fade-in">
      <div class="product-img-wrap" onclick="openProduct(${p.id})">
        ${badge}
        <button class="product-fav ${inFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFav(${p.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9C.8 8.7 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 3.5 0 5.7 3.7 4 7-2.5 4.5-9.5 9-9.5 9z"/></svg>
        </button>
        <img src="${imgWithFallback(p.image)}" alt="${p.name}" loading="lazy"/>
      </div>
      <div class="product-rating">${starsHTML(p.rating, 12)}<span>${p.rating}</span></div>
      <div class="product-name" onclick="openProduct(${p.id})">${p.name}</div>
      <div class="product-brand">${p.brand}</div>
      <div class="product-price-row">
        <div class="product-price">${fmt(p.price)}</div>
        ${old}
      </div>
      <div class="product-actions">
        <button class="btn-buy-now" onclick="buyNow(${p.id})">Купить сейчас</button>
        <button class="btn-buy" onclick="addToCart(${p.id})">В корзину</button>
      </div>
    </div>`;
}

/* ===== СТРАНИЦЫ ===== */

function renderHome() {
  const popular = PRODUCTS.filter(p => p.badge === 'hit' || p.rating >= 4.8).slice(0, 8);
  const newest = PRODUCTS.filter(p => p.badge === 'new').concat(PRODUCTS.filter(p => !p.badge)).slice(0, 10);
  const recommended = [...PRODUCTS].sort(() => Math.random() - .5).slice(0, 10);

  $('#popularGrid').innerHTML = popular.map(productCard).join('');
  $('#newSlider').innerHTML = newest.map(productCard).join('');
  $('#recSlider').innerHTML = recommended.map(productCard).join('');
}

function renderCatalog(catId, brandFilter) {
  let list = PRODUCTS;
  let title = 'Каталог товаров';
  let crumb = 'Каталог';

  if (catId && catId !== 'all') {
    list = list.filter(p => p.cat === catId);
    const c = CATEGORIES.find(c => c.id === catId);
    if (c) { title = c.name; crumb = c.name; }
  }
  if (brandFilter) {
    list = list.filter(p => p.brand === brandFilter);
    title += ` — ${brandFilter}`;
  }
  if (STATE.filter === 'discount') list = list.filter(p => p.old);
  if (STATE.filter === 'new') list = list.filter(p => p.badge === 'new');
  if (STATE.filter === 'hit') list = list.filter(p => p.badge === 'hit');

  $('#catalogTitle').textContent = title;
  $('#crumbCat').textContent = crumb;
  $('#catalogMeta').textContent = `Всего товаров: ${list.length}`;

  const filters = [
    { id: 'all', label: 'Все' },
    { id: 'discount', label: 'Со скидкой' },
    { id: 'new', label: 'Новинки' },
    { id: 'hit', label: 'Хиты продаж' }
  ];
  const catBrands = [...new Set((catId && catId !== 'all' ? PRODUCTS.filter(p => p.cat === catId) : PRODUCTS).map(p => p.brand))];

  $('#filtersBar').innerHTML =
    filters.map(f => `<div class="filter-chip ${STATE.filter === f.id ? 'active' : ''}" onclick="setFilter('${f.id}','${catId || 'all'}')">${f.label}</div>`).join('') +
    catBrands.map(b => `<div class="filter-chip" onclick="filterByBrand('${b}')">${b}</div>`).join('');

  $('#catalogGrid').innerHTML = list.length
    ? list.map(productCard).join('')
    : `<div class="empty-state" style="grid-column:1/-1;"><div class="empty-state-icon">🔍</div><h3>Товары не найдены</h3><p>Попробуйте изменить фильтры</p></div>`;

  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.cat === (catId || 'all')));
}

function setFilter(id, cat) {
  STATE.filter = id;
  renderCatalog(cat === 'all' ? null : cat);
}

function filterByBrand(b) {
  navigateTo('catalog');
  renderCatalog(null, b);
}

/* ===== НАВИГАЦИЯ ===== */

function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $('#page-' + page)?.classList.add('active');
  if (page === 'catalog') { STATE.filter = 'all'; renderCatalog(); }
  if (page === 'profile') { renderProfile(); switchProfileTab('info'); }
  if (page === 'home') document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.cat === 'all'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCategory(cat) {
  navigateTo('catalog');
  STATE.filter = 'all';
  renderCatalog(cat);
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

/* ===== КОРЗИНА ===== */

function addToCart(id) {
  const item = STATE.cart.find(c => c.id === id);
  if (item) item.qty++;
  else STATE.cart.push({ id, qty: 1 });
  save(); updateBadges();
  toast('Товар добавлен в корзину');
}

function removeFromCart(id) {
  STATE.cart = STATE.cart.filter(c => c.id !== id);
  save(); updateBadges(); renderCart();
  toast('Удалено из корзины', 'warning');
}

function updateQty(id, delta) {
  const item = STATE.cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(id);
  save(); updateBadges(); renderCart();
}

function cartTotal() {
  return STATE.cart.reduce((sum, i) => {
    const p = getProduct(i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);
}

function renderCart() {
  const body = $('#cartBody'), foot = $('#cartFoot');
  if (!STATE.cart.length) {
    body.innerHTML = `<div class="sp-empty"><div class="sp-empty-icon">🛒</div><h3>Корзина пуста</h3><p>Добавьте товары из каталога</p></div>`;
    foot.innerHTML = '';
    return;
  }
  body.innerHTML = STATE.cart.map(i => {
    const p = getProduct(i.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${imgWithFallback(p.image)}"/></div>
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <div class="price">${fmt(p.price * i.qty)}</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="updateQty(${p.id},-1)">−</button>
            <span class="qty-val">${i.qty}</span>
            <button class="qty-btn" onclick="updateQty(${p.id},1)">+</button>
          </div>
        </div>
        <button class="cart-remove" onclick="removeFromCart(${p.id})">✕</button>
      </div>`;
  }).join('');

  const total = cartTotal();
  foot.innerHTML = `
    <div class="sp-total-row"><span>Товаров:</span><span>${STATE.cart.reduce((s, i) => s + i.qty, 0)} шт.</span></div>
    <div class="sp-total-row"><span>Доставка:</span><span>Бесплатно</span></div>
    <div class="sp-total-row final"><span>Итого:</span><span>${fmt(total)}</span></div>
    <button class="form-submit" onclick="checkout()">Оформить заказ</button>`;
}

/* ===== ОФОРМЛЕНИЕ ЗАКАЗА ===== */

function checkout() {
  if (!STATE.cart.length) { toast('Корзина пуста', 'warning'); return; }
  STATE.buyNowId = null;
  closeAll();
  $('#checkoutTotal').textContent = fmt(cartTotal());
  $('#orderCity').value = STATE.city;
  if (STATE.user) $('#orderName').value = STATE.user.name || '';
  openModal('checkoutModal');
}

function buyNow(id) {
  const p = getProduct(id);
  if (!p) return;
  STATE.buyNowId = id;
  $('#checkoutTotal').textContent = fmt(p.price);
  $('#orderCity').value = STATE.city;
  if (STATE.user) $('#orderName').value = STATE.user.name || '';
  closeAll();
  closeModal('productModal');
  openModal('checkoutModal');
  toast(`«Купить сейчас»: ${p.name}`, 'info');
}

function submitOrder(e) {
  e.preventDefault();
  let items, total;

  if (STATE.buyNowId) {
    const p = getProduct(STATE.buyNowId);
    items = [{ id: p.id, name: p.name, price: p.price, qty: 1 }];
    total = p.price;
  } else {
    items = STATE.cart.map(i => {
      const p = getProduct(i.id);
      return { id: i.id, name: p.name, price: p.price, qty: i.qty };
    });
    total = cartTotal();
  }

  const order = {
    id: 'SK-' + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString('ru-RU'),
    items, total,
    name: $('#orderName').value,
    phone: $('#orderPhone').value,
    city: $('#orderCity').value,
    address: $('#orderAddr').value,
    delivery: $('#orderDelivery').value,
    payment: $('#orderPayment').value,
    status: 'В обработке'
  };

  STATE.orders.unshift(order);
  if (!STATE.buyNowId) STATE.cart = [];
  STATE.buyNowId = null;
  save(); updateBadges();
  closeModal('checkoutModal');
  toast('Заказ ' + order.id + ' успешно оформлен!');
  if (STATE.user) setTimeout(() => { navigateTo('profile'); switchProfileTab('orders'); }, 500);
}

/* ===== ИЗБРАННОЕ ===== */

function toggleFav(id) {
  const idx = STATE.favs.indexOf(id);
  if (idx >= 0) {
    STATE.favs.splice(idx, 1);
    toast('Удалено из избранного', 'warning');
  } else {
    STATE.favs.push(id);
    toast('Добавлено в избранное');
  }
  save(); updateBadges(); renderFavs();
  // Перерисовать активную страницу
  if ($('#page-home').classList.contains('active')) renderHome();
  if ($('#page-catalog').classList.contains('active')) {
    const cat = CATEGORIES.find(c => $('#catalogTitle').textContent.startsWith(c.name));
    renderCatalog(cat ? cat.id : null);
  }
}

function renderFavs() {
  const body = $('#favBody');
  if (!STATE.favs.length) {
    body.innerHTML = `<div class="sp-empty"><div class="sp-empty-icon">♡</div><h3>Список пуст</h3><p>Добавляйте товары, нажимая ♡</p></div>`;
    return;
  }
  body.innerHTML = STATE.favs.map(id => {
    const p = getProduct(id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${imgWithFallback(p.image)}"/></div>
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <div class="price">${fmt(p.price)}</div>
          <button class="btn-buy" style="margin-top:8px;padding:7px 14px;font-size:12.5px;" onclick="addToCart(${p.id})">В корзину</button>
        </div>
        <button class="cart-remove" onclick="toggleFav(${p.id})">✕</button>
      </div>`;
  }).join('');
}

/* ===== САЙДПАНЕЛИ ===== */

function openCart() { renderCart(); $('#overlay').classList.add('active'); $('#cartPanel').classList.add('active'); }
function openFavorites() { renderFavs(); $('#overlay').classList.add('active'); $('#favPanel').classList.add('active'); }
function openOrders() {
  if (!STATE.user) { openAuth('login'); toast('Войдите, чтобы посмотреть заказы', 'info'); return; }
  navigateTo('profile'); switchProfileTab('orders');
}
function closeAll() {
  $('#overlay').classList.remove('active');
  document.querySelectorAll('.sidepanel').forEach(s => s.classList.remove('active'));
}

/* ===== МОДАЛКИ ===== */

function openModal(id) { $('#' + id).classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeModal(id) { $('#' + id).classList.remove('active'); document.body.style.overflow = ''; }

/* ===== СТРАНИЦА ТОВАРА ===== */

function openProduct(id) {
  const p = getProduct(id);
  if (!p) return;
  STATE.currentProduct = p;
  renderProductModal();
  openModal('productModal');
}

function renderProductModal() {
  const p = STATE.currentProduct;
  if (!p) return;
  const inFav = STATE.favs.includes(p.id);
  const reviews = STATE.reviews[p.id] || [];
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : p.rating;

  $('#productModalBody').innerHTML = `
    <div class="pm-main-img">
      <img src="${imgWithFallback(p.image)}" alt="${p.name}"/>
    </div>
    <div>
      <div class="pm-brand">${p.brand}</div>
      <h1 class="pm-name">${p.name}</h1>
      <div class="pm-rating-row">
        <div class="stars">${starsHTML(avg, 16)}</div>
        <span><strong>${avg}</strong> · ${reviews.length} отзыв(ов)</span>
        <span class="pm-stock">В наличии</span>
      </div>
      <div class="pm-price-block">
        <div>
          <div class="pm-price">${fmt(p.price)}</div>
          ${p.old ? `<div class="pm-old">${fmt(p.old)}</div>` : ''}
        </div>
        <div style="text-align:right;font-size:12.5px;color:var(--text-soft);line-height:1.5;">
          Рассрочка<br/><strong style="color:var(--text);font-size:14px;">${fmt(Math.round(p.price / 24))}/мес</strong>
        </div>
      </div>
      <p class="pm-desc">${p.desc}</p>
      <div class="pm-specs">
        <h4>Характеристики</h4>
        ${Object.entries(p.specs).map(([k, v]) => `<div class="pm-spec-row"><span>${k}</span><span>${v}</span></div>`).join('')}
      </div>
      <div class="pm-actions">
        <button class="pm-add-cart" onclick="addToCart(${p.id})">В корзину</button>
        <button class="pm-buy-now" onclick="buyNow(${p.id})">Купить сейчас</button>
        <button class="pm-add-fav ${inFav ? 'active' : ''}" onclick="toggleFav(${p.id});renderProductModal();">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="${inFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.5-9.5-9C.8 8.7 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 3.5 0 5.7 3.7 4 7-2.5 4.5-9.5 9-9.5 9z"/></svg>
        </button>
      </div>
    </div>
    <div style="grid-column:1/-1;border-top:1px solid var(--border);padding-top:24px;">
      <h3 style="font-family:'Space Grotesk',sans-serif;font-size:20px;margin-bottom:16px;">Отзывы (${reviews.length})</h3>
      ${reviews.length ? reviews.map(r => `
        <div style="background:var(--surface-2);border-radius:12px;padding:14px 18px;margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <strong>${r.name}</strong><span style="font-size:12px;color:var(--muted);">${r.date}</span>
          </div>
          <div style="color:var(--warning);display:flex;gap:2px;margin-bottom:6px;">${starsHTML(r.rating, 13)}</div>
          <div style="font-size:13.5px;color:var(--text-soft);">${r.text}</div>
        </div>`).join('') : '<p style="color:var(--text-soft);font-size:14px;">Отзывов пока нет. Будьте первым!</p>'}
      <div style="background:var(--surface-2);border-radius:14px;padding:20px;margin-top:14px;">
        <h4 style="font-size:15px;font-weight:700;margin-bottom:14px;">Оставить отзыв</h4>
        <div class="form-group">
          <label>Оценка</label>
          <div style="display:flex;gap:4px;">
            ${[1, 2, 3, 4, 5].map(i => `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" style="cursor:pointer;color:${i <= STATE.reviewRating ? 'var(--warning)' : 'var(--border)'};" onclick="setReviewRating(${i})"><path d="m12 2 3 7 7 .8-5.3 4.7L18 22l-6-3.5L6 22l1.3-7.5L2 9.8 9 9l3-7z"/></svg>`).join('')}
          </div>
        </div>
        <div class="form-group"><label>Имя</label><input class="form-input" id="reviewName" value="${STATE.user?.name || ''}" placeholder="Ваше имя"/></div>
        <div class="form-group"><label>Текст</label><textarea class="form-textarea" id="reviewText" placeholder="Расскажите о товаре..."></textarea></div>
        <button class="form-submit" onclick="submitReview(${p.id})">Опубликовать</button>
      </div>
    </div>`;
}

function setReviewRating(n) { STATE.reviewRating = n; renderProductModal(); }

function submitReview(id) {
  const name = $('#reviewName').value.trim();
  const text = $('#reviewText').value.trim();
  if (!name || !text) { toast('Заполните имя и текст отзыва', 'error'); return; }
  if (!STATE.reviews[id]) STATE.reviews[id] = [];
  STATE.reviews[id].unshift({
    name, text,
    rating: STATE.reviewRating,
    date: new Date().toLocaleDateString('ru-RU')
  });
  save();
  toast('Отзыв опубликован');
  renderProductModal();
}

/* ===== АВТОРИЗАЦИЯ ===== */

function openProfile() {
  if (!STATE.user) { openAuth('login'); return; }
  navigateTo('profile');
}

function openAuth(mode) {
  STATE.authMode = mode;
  $('#nameField').style.display = mode === 'register' ? 'block' : 'none';
  $('#authTitle').textContent = mode === 'login' ? 'Вход в аккаунт' : 'Регистрация';
  $('#authSub').textContent = mode === 'login' ? 'Введите данные для входа' : 'Создайте новый аккаунт';
  $('#authSubmit').textContent = mode === 'login' ? 'Войти' : 'Создать аккаунт';
  $('#authToggle').innerHTML = mode === 'login'
    ? 'Нет аккаунта? <a onclick="toggleAuthMode()">Зарегистрироваться</a>'
    : 'Уже есть аккаунт? <a onclick="toggleAuthMode()">Войти</a>';
  openModal('authModal');
}

function toggleAuthMode() { openAuth(STATE.authMode === 'login' ? 'register' : 'login'); }

function submitAuth(e) {
  e.preventDefault();
  const email = $('#authEmail').value.trim().toLowerCase();
  const pass = $('#authPass').value;

  if (STATE.authMode === 'register') {
    const name = $('#authName').value.trim();
    if (!name) { toast('Введите имя', 'error'); return; }
    if (STATE.users.find(u => u.email === email)) { toast('Email уже зарегистрирован', 'error'); return; }
    STATE.users.push({ name, email, pass });
    STATE.user = { name, email };
    save();
    closeModal('authModal');
    toast('Регистрация успешна! Добро пожаловать, ' + name);
    navigateTo('profile');
  } else {
    const u = STATE.users.find(u => u.email === email && u.pass === pass);
    if (!u) { toast('Неверный email или пароль', 'error'); return; }
    STATE.user = { name: u.name, email: u.email };
    save();
    closeModal('authModal');
    toast('С возвращением, ' + u.name);
    navigateTo('profile');
  }
}

function logout() {
  STATE.user = null;
  save();
  toast('Вы вышли из аккаунта', 'info');
  navigateTo('home');
}

/* ===== ПРОФИЛЬ ===== */

function renderProfile() {
  if (!STATE.user) {
    $('#profAvatar').textContent = '?';
    $('#profName').textContent = 'Гость';
    $('#profEmail').textContent = 'не авторизован';
    return;
  }
  $('#profAvatar').textContent = STATE.user.name.charAt(0).toUpperCase();
  $('#profName').textContent = STATE.user.name;
  $('#profEmail').textContent = STATE.user.email;
}

function switchProfileTab(tab) {
  document.querySelectorAll('.profile-menu-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  const c = $('#profileContent');

  if (!STATE.user) {
    c.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">👤</div>
      <h3>Войдите в аккаунт</h3>
      <p>Чтобы просматривать историю заказов и сохранённые товары</p>
      <button class="form-submit" style="max-width:280px;margin:0 auto;" onclick="openAuth('login')">Войти / Зарегистрироваться</button>
    </div>`;
    return;
  }

  if (tab === 'info') {
    c.innerHTML = `
      <h2>Личные данные</h2>
      <div class="form-row">
        <div class="form-group"><label>Имя</label><input class="form-input" value="${STATE.user.name}" id="userName"/></div>
        <div class="form-group"><label>Email</label><input class="form-input" value="${STATE.user.email}" disabled/></div>
        <div class="form-group"><label>Телефон</label><input class="form-input" placeholder="+7" value="${STATE.user.phone || ''}" id="userPhone"/></div>
        <div class="form-group"><label>Город</label><input class="form-input" value="${STATE.city}" disabled/></div>
      </div>
      <button class="form-submit" style="max-width:300px;" onclick="saveProfile()">Сохранить изменения</button>
      <div class="profile-stats">
        <div class="profile-stat"><div class="profile-stat-label">Заказов</div><div class="profile-stat-value">${STATE.orders.length}</div></div>
        <div class="profile-stat"><div class="profile-stat-label">В избранном</div><div class="profile-stat-value">${STATE.favs.length}</div></div>
        <div class="profile-stat"><div class="profile-stat-label">Бонусов</div><div class="profile-stat-value">${Math.floor(STATE.orders.reduce((s, o) => s + o.total, 0) / 100)}</div></div>
      </div>`;
  }

  if (tab === 'orders') {
    c.innerHTML = `<h2>История заказов</h2>` + (STATE.orders.length ? STATE.orders.map(o => `
      <div class="order-card">
        <div class="order-head">
          <div>
            <div class="order-id">Заказ №${o.id}</div>
            <div class="order-meta">${o.date} · ${o.items.length} товар(ов) · ${o.city}, ${o.delivery}</div>
          </div>
          <div style="text-align:right;">
            <div class="order-status">${o.status}</div>
            <div class="order-total">${fmt(o.total)}</div>
          </div>
        </div>
        <div class="order-items">
          ${o.items.map(i => {
            const p = getProduct(i.id);
            return p ? `<div class="order-item-mini"><img src="${imgWithFallback(p.image)}"/><span>${p.name.substring(0, 28)}${p.name.length > 28 ? '…' : ''} × ${i.qty}</span></div>` : '';
          }).join('')}
        </div>
      </div>`).join('') : `<div class="empty-state">
        <div class="empty-state-icon">📦</div>
        <h3>Заказов пока нет</h3>
        <p>Самое время сделать первую покупку!</p>
        <button class="form-submit" style="max-width:240px;margin:0 auto;" onclick="navigateTo('catalog')">Перейти в каталог</button>
      </div>`);
  }

  if (tab === 'favs') {
    c.innerHTML = `<h2>Избранные товары</h2>` + (STATE.favs.length
      ? `<div class="products-grid">${STATE.favs.map(id => { const p = getProduct(id); return p ? productCard(p) : ''; }).join('')}</div>`
      : `<div class="empty-state"><div class="empty-state-icon">♡</div><h3>Список пуст</h3><p>Добавляйте товары в избранное, чтобы не потерять</p></div>`);
  }

  if (tab === 'settings') {
    c.innerHTML = `<h2>Настройки</h2>
      <div class="settings-list">
        <label class="settings-item"><span>Email-рассылка о скидках</span><input type="checkbox" checked/></label>
        <label class="settings-item"><span>SMS о статусе заказа</span><input type="checkbox" checked/></label>
        <label class="settings-item"><span>Push-уведомления</span><input type="checkbox"/></label>
        <button class="form-submit" style="background:transparent;color:var(--danger);border:1.5px solid var(--danger);margin-top:8px;" onclick="clearData()">Очистить все данные сайта</button>
      </div>`;
  }
}

function saveProfile() {
  STATE.user.name = $('#userName').value.trim();
  STATE.user.phone = $('#userPhone').value;
  save();
  renderProfile();
  toast('Профиль обновлён');
}

function clearData() {
  if (!confirm('Точно очистить все данные?')) return;
  localStorage.clear();
  Object.assign(STATE, { cart: [], favs: [], reviews: {}, orders: [], user: null, city: 'Алматы' });
  updateBadges();
  $('#cityCurrent').textContent = 'Алматы';
  toast('Данные очищены', 'warning');
  navigateTo('home');
}

/* ===== ПОИСК ===== */

function searchProducts(q) {
  q = q.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q)
  ).slice(0, 6);
}

function searchSubmit() {
  const q = $('#searchInput').value.trim();
  if (!q) return;
  navigateTo('catalog');
  STATE.filter = 'all';
  const filtered = searchProducts(q);
  $('#catalogTitle').textContent = `Поиск: "${q}"`;
  $('#crumbCat').textContent = 'Поиск';
  $('#catalogMeta').textContent = `Найдено: ${filtered.length}`;
  $('#filtersBar').innerHTML = '<div class="filter-chip active">Результаты поиска</div>';
  $('#catalogGrid').innerHTML = filtered.length
    ? filtered.map(productCard).join('')
    : `<div class="empty-state" style="grid-column:1/-1;"><div class="empty-state-icon">🔍</div><h3>Ничего не найдено</h3><p>Попробуйте изменить запрос</p></div>`;
  $('#searchSuggest').classList.remove('active');
}

function initSearch() {
  const input = $('#searchInput');
  const box = $('#searchSuggest');

  input.addEventListener('input', e => {
    const list = searchProducts(e.target.value);
    if (!list.length) { box.classList.remove('active'); return; }
    box.innerHTML = list.map(p => `
      <div class="suggest-item" onclick="openProduct(${p.id});document.getElementById('searchSuggest').classList.remove('active');document.getElementById('searchInput').value='';">
        <img src="${imgWithFallback(p.image)}"/>
        <div style="flex:1;">
          <div class="suggest-name">${p.name}</div>
          <div class="suggest-price">${fmt(p.price)}</div>
        </div>
      </div>`).join('');
    box.classList.add('active');
  });

  input.addEventListener('keypress', e => { if (e.key === 'Enter') searchSubmit(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) box.classList.remove('active');
  });
}

/* ===== СЛАЙДЕР ===== */

function slideMove(id, dir) {
  const el = document.getElementById(id);
  const card = el.querySelector('.product-card');
  if (!card) return;
  el.scrollBy({ left: dir * (card.offsetWidth + 22) * 2, behavior: 'smooth' });
}

/* ===== БЕЙДЖИ ===== */

function updateBadges() {
  const c = STATE.cart.reduce((s, i) => s + i.qty, 0);
  const f = STATE.favs.length;
  const cb = $('#cartBadge'), fb = $('#favBadge');
  cb.textContent = c; cb.classList.toggle('hidden', !c);
  fb.textContent = f; fb.classList.toggle('hidden', !f);
}

/* ===== ГОРОДА ===== */

function selectCity(city) {
  STATE.city = city;
  save();
  $('#cityCurrent').textContent = city;
  $('#cityDropdown').classList.remove('active');
  toast('Город выбран: ' + city, 'info');
}

function initCityPicker() {
  $('#cityCurrent').textContent = STATE.city;
  $('#cityBtn').addEventListener('click', e => {
    e.stopPropagation();
    $('#cityDropdown').classList.toggle('active');
  });
  document.addEventListener('click', () => $('#cityDropdown').classList.remove('active'));
}

/* ===== МОДАЛКИ: закрытие по клику на фон и Esc ===== */

function initModals() {
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) closeModal(o.id); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
      closeAll();
      document.body.style.overflow = '';
    }
  });
}

/* ===== ИНИЦИАЛИЗАЦИЯ ===== */

function init() {
  renderNav();
  renderCategories();
  renderBrands();
  renderFooterCatalog();
  renderCities();
  renderHome();
  updateBadges();
  initCityPicker();
  initSearch();
  initModals();

  setTimeout(() => $('#loader').classList.add('hidden'), 600);

  if (STATE.user) {
    setTimeout(() => toast('С возвращением, ' + STATE.user.name + '!', 'info'), 1000);
  }
}

window.addEventListener('load', init);
