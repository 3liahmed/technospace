/* ============================================================
   TECHNO SPACE — طبقة البيانات والتخزين
   كل شيء هنا يُقرأ ويُكتب في localStorage الخاص بالمتصفح، فأي
   تعديل من لوحة التحكم (منتجات / إعدادات) ينعكس فورًا على المتجر.
   ============================================================ */

const ICONS = {
  case: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="3"/><path d="M9.5 2v1.2a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V2"/><circle cx="12" cy="17.3" r="1"/></svg>`,
  earbuds: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10V7a2 2 0 1 1 4 0v2.2"/><rect x="6" y="10" width="4.6" height="7.2" rx="2.3"/><path d="M17 10V7a2 2 0 1 0-4 0v2.2"/><rect x="13.4" y="10" width="4.6" height="7.2" rx="2.3"/><circle cx="8.3" cy="12.6" r=".6" fill="currentColor" stroke="none"/><circle cx="15.7" cy="12.6" r=".6" fill="currentColor" stroke="none"/></svg>`,
  charger: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="9" rx="2"/><path d="M9 12v2.2M15 12v2.2"/><path d="M12 15.4 9.4 19h2.4l-.6 2.6L14.6 17h-2.4l.6-2.6z" fill="currentColor" stroke="none"/></svg>`,
  cable: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4"/><rect x="7" y="7" width="10" height="6.4" rx="2"/><path d="M12 13.4V17a4 4 0 0 0 4 4h2"/></svg>`,
  powerbank: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="2.4"/><path d="M9.5 3V1.6h5V3"/><path d="M13 8.4 10 13h2.4l-.6 3.6L15.6 12h-2.4z" fill="currentColor" stroke="none"/></svg>`,
  screen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8.4 2h7.2a2.4 2.4 0 0 1 2.4 2.4v15.2a2.4 2.4 0 0 1-2.4 2.4H8.4A2.4 2.4 0 0 1 6 19.6V4.4A2.4 2.4 0 0 1 8.4 2z"/><path d="M9.5 3V1.6h5V3"/><circle cx="12" cy="17.3" r="1"/></svg>`,
  holder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"/><path d="M7 7h10l-1.4 4.4a2 2 0 0 1-1.9 1.4h-3.4a2 2 0 0 1-1.9-1.4L7 7z"/><rect x="8.4" y="12.8" width="7.2" height="9" rx="2"/></svg>`,
  smartwatch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="8" width="10" height="8" rx="2.4"/><path d="M9.5 8V5.4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V8"/><path d="M9.5 16v2.6a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V16"/><path d="M12 10.6v2l1.4 1"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L20.6 8H6.2"/><circle cx="9.5" cy="20.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="17" cy="20.2" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.4-4.4"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2.6l2.9 6 6.6.7-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.7z"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M13 2 4.2 13.4h5.6L10.4 22 19.8 10h-5.9z"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h10v9H3z"/><path d="M13 10h4l3 3v2h-7z"/><circle cx="7" cy="17.4" r="1.6"/><circle cx="17" cy="17.4" r="1.6"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 5 5.6v5.6c0 4.6 3 7.7 7 8.8 4-1.1 7-4.2 7-8.8V5.6z"/><path d="m9 12 2.2 2.2L15.5 10"/></svg>`,
  headset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3.4" y="13" width="4" height="6" rx="1.6"/><rect x="16.6" y="13" width="4" height="6" rx="1.6"/><path d="M20.6 19v.6a3 3 0 0 1-3 3h-3.4"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8"/><path d="M20 4v4h-4"/><path d="M20 12a8 8 0 0 1-13.7 5.7L4 16"/><path d="M4 20v-4h4"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4.6A1.6 1.6 0 0 1 10.6 3h2.8A1.6 1.6 0 0 1 15 4.6V7"/><path d="M6 7l1 13.4A2 2 0 0 0 9 22h6a2 2 0 0 0 2-1.6L18 7"/><path d="M10 11v6M14 11v6"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="m14 7 3 3"/></svg>`,
  image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><circle cx="8.5" cy="10" r="1.6"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="M13 8l4 4-4 4"/><path d="M17 12H8"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a8 8 0 0 0-6.9 12l-1 4 4.2-1A8 8 0 1 0 12 3z"/><path d="M9 10c.3 2 2 3.7 4 4"/></svg>`
};

/* -------- التصنيفات (ثابتة) -------- */
const CATEGORIES = [
  { id: "cases",      name: "كفرات وحافظات",     icon: "case" },
  { id: "earbuds",     name: "سماعات لاسلكية",     icon: "earbuds" },
  { id: "chargers",    name: "شواحن سريعة",        icon: "charger" },
  { id: "cables",      name: "كابلات شحن",         icon: "cable" },
  { id: "powerbank",   name: "باور بانك",           icon: "powerbank" },
  { id: "screen",      name: "واقيات شاشة",        icon: "screen" },
  { id: "holders",     name: "حاملات وماونتات",     icon: "holder" },
  { id: "smartwatch",  name: "إكسسوارات الساعات",  icon: "smartwatch" }
];

/* -------- المنتجات الافتراضية -------- */
/* السعر بالجنيه المصري (ج.م). oldPrice يظهر المنتج ضمن قسم العروض.
   image: رابط base64 اختياري يُضاف من لوحة التحكم؛ لو فارغ يُستخدم أيقونة التصنيف. */
const DEFAULT_PRODUCTS = [
  { id: "p1", name: "كفر حماية شفاف مقاوم للصدمات", category: "cases", icon: "case", image: null,
    price: 249, oldPrice: 349, rating: 4.6, reviews: 312, bestSeller: true },
  { id: "p2", name: "سماعات بلوتوث لاسلكية X20", category: "earbuds", icon: "earbuds", image: null,
    price: 899, oldPrice: 1199, rating: 4.8, reviews: 540, bestSeller: true },
  { id: "p3", name: "شاحن سريع GaN بقوة 65 وات", category: "chargers", icon: "charger", image: null,
    price: 699, oldPrice: null, rating: 4.7, reviews: 208, bestSeller: true },
  { id: "p4", name: "كابل Type-C مضفر 1.2 متر", category: "cables", icon: "cable", image: null,
    price: 149, oldPrice: null, rating: 4.5, reviews: 421, bestSeller: true },
  { id: "p5", name: "باور بانك 20000 مللي أمبير", category: "powerbank", icon: "powerbank", image: null,
    price: 999, oldPrice: 1299, rating: 4.9, reviews: 177, bestSeller: false },
  { id: "p6", name: "واقي شاشة زجاجي مقوى 9H", category: "screen", icon: "screen", image: null,
    price: 99, oldPrice: null, rating: 4.4, reviews: 633, bestSeller: true },
  { id: "p7", name: "حامل جوال مغناطيسي للسيارة", category: "holders", icon: "holder", image: null,
    price: 199, oldPrice: 259, rating: 4.6, reviews: 150, bestSeller: false },
  { id: "p8", name: "سوار سيليكون لساعة ذكية", category: "smartwatch", icon: "smartwatch", image: null,
    price: 129, oldPrice: null, rating: 4.3, reviews: 98, bestSeller: true }
];

/* -------- إعدادات المتجر الافتراضية -------- */
const DEFAULT_STORE_SETTINGS = {
  storeName: "Techno Space",
  storeTagline: "كل إكسسوارات موبايلك في مكان واحد",
  phone: "015 58420517"
};

/* -------- مفاتيح التخزين -------- */
const STORE_SETTINGS_KEY = "technoSpace.storeSettings";
const PRODUCTS_KEY       = "technoSpace.products";
const CART_KEY            = "technoSpace.cart";
const ADMIN_SESSION_KEY   = "technoSpace.adminSession"; // sessionStorage
const ADMIN_LOCKOUT_KEY    = "technoSpace.adminLockout";
const MAX_LOGIN_ATTEMPTS   = 3;

/* -------- أدوات مساعدة -------- */
function uid(prefix) {
  return (prefix || "p") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function safeParse(raw, fallback) {
  try {
    const v = JSON.parse(raw);
    return v == null ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

/* رقم الهاتف: يخزَّن بأي تنسيق، ويُحوَّل تلقائيًا لصيغة دولية لروابط
   الاتصال وواتساب (مصر +20). */
function digitsOnly(str) { return String(str || "").replace(/\D/g, ""); }

function phoneForTel(phone) {
  const d = digitsOnly(phone);
  if (!d) return "";
  if (d.startsWith("20")) return "+" + d;
  if (d.startsWith("0")) return "+20" + d.slice(1);
  return "+20" + d;
}

function phoneForWhatsapp(phone) { return phoneForTel(phone).replace("+", ""); }

/* -------- إعدادات المتجر -------- */
function getStoreSettings() {
  const stored = safeParse(localStorage.getItem(STORE_SETTINGS_KEY), null);
  return { ...DEFAULT_STORE_SETTINGS, ...(stored || {}) };
}

function saveStoreSettings(settings) {
  localStorage.setItem(STORE_SETTINGS_KEY, JSON.stringify(settings));
}

/* -------- المنتجات -------- */
function getProducts() {
  let list = safeParse(localStorage.getItem(PRODUCTS_KEY), null);
  if (!Array.isArray(list)) {
    list = DEFAULT_PRODUCTS.map(p => ({ ...p }));
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
  }
  return list;
}

function saveProducts(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

function addProduct(product) {
  const list = getProducts();
  const toSave = { ...product, id: uid("p") };
  list.unshift(toSave);
  saveProducts(list);
  return toSave;
}

function updateProduct(id, patch) {
  const list = getProducts();
  const idx = list.findIndex(p => p.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch, id };
  saveProducts(list);
  return list[idx];
}

function deleteProduct(id) {
  const list = getProducts().filter(p => p.id !== id);
  saveProducts(list);
  // نظّف أي عنصر من السلة يشير لهذا المنتج
  saveCart(getCart().filter(c => c.id !== id));
}

function resetProductsToDefault() {
  saveProducts(DEFAULT_PRODUCTS.map(p => ({ ...p })));
}

/* -------- السلة -------- */
function getCart() {
  return safeParse(localStorage.getItem(CART_KEY), []);
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId, qty) {
  qty = qty || 1;
  const cart = getCart();
  const line = cart.find(c => c.id === productId);
  if (line) line.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  return cart;
}

function setCartQty(productId, qty) {
  let cart = getCart();
  if (qty <= 0) {
    cart = cart.filter(c => c.id !== productId);
  } else {
    const line = cart.find(c => c.id === productId);
    if (line) line.qty = qty;
  }
  saveCart(cart);
  return cart;
}

function removeFromCart(productId) {
  saveCart(getCart().filter(c => c.id !== productId));
}

function clearCart() { saveCart([]); }

function cartCount() {
  return getCart().reduce((sum, c) => sum + c.qty, 0);
}

function cartLines() {
  const products = getProducts();
  return getCart()
    .map(c => {
      const product = products.find(p => p.id === c.id);
      return product ? { product, qty: c.qty } : null;
    })
    .filter(Boolean);
}

function cartTotal() {
  return cartLines().reduce((sum, l) => sum + l.product.price * l.qty, 0);
}

/* -------- دخول لوحة التحكم -------- */
/* بيانات دخول ثابتة: يوزر وباسورد واحدين فقط، مكتوبين هنا في الكود.
   تنبيه مهم: الموقع ده بدون سيرفر (static)، فأي حد يفتح "عرض المصدر"
   أو يحمّل ملف js/data.js هيقدر يوصل لهاش الباسورد. خزّنّاه كهاش
   SHA-256 مش نص صريح عشان الأقل ميبقاش مكتوب واضح للعين المجردة،
   لكن ده مش حماية حقيقية — أي حد فاهم يقدر يفكّه أو يجرّب كل الاحتمالات.
   لو محتاج حماية فعلية لازم سيرفر خلفي بنظام دخول حقيقي. */
const ADMIN_USERNAME = "medoziper";
const ADMIN_PASSWORD_HASH = "a3a6eefe8f35a29c7c6eb6c60482b24acc5287dd9f096ea6fff0c638149fc585"; // SHA-256

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function checkAdminCredentials(username, password) {
  if (username !== ADMIN_USERNAME) return false;
  const hash = await sha256Hex(password);
  return hash === ADMIN_PASSWORD_HASH;
}

/* -------- تقييد محاولات الدخول -------- */
/* بعد 3 محاولات خاطئة يتوقف تسجيل الدخول نهائيًا على هذا المتصفح
   (القفل مخزّن في localStorage فيفضل موجود حتى لو قفلت المتصفح وفتحته
   تاني). مفيش زر لإعادة الضبط من الواجهة عن قصد. */
function getAdminLockoutState() {
  return safeParse(localStorage.getItem(ADMIN_LOCKOUT_KEY), { attempts: 0, locked: false });
}

function saveAdminLockoutState(state) {
  localStorage.setItem(ADMIN_LOCKOUT_KEY, JSON.stringify(state));
}

function isLoginLocked() {
  return getAdminLockoutState().locked;
}

function recordFailedLoginAttempt() {
  const state = getAdminLockoutState();
  state.attempts += 1;
  if (state.attempts >= MAX_LOGIN_ATTEMPTS) state.locked = true;
  saveAdminLockoutState(state);
  return state;
}

function resetLoginAttempts() {
  saveAdminLockoutState({ attempts: 0, locked: false });
}

function isAdminSession() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
}

function setAdminSession(on) {
  if (on) sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
  else sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
