/* ============================================================
   TECHNO SPACE — منطق الصفحة الرئيسية
   ============================================================ */
(function () {
  "use strict";

  /* -------- إعدادات المتجر (اسم المتجر ورقم الهاتف يُقرآن من لوحة التحكم) -------- */
  let storeSettings = getStoreSettings();

  function applyStoreSettings() {
    storeSettings = getStoreSettings();
    const s = storeSettings;
    document.title = `${s.storeName} | ${s.storeTagline}`;
    document.querySelectorAll("#brandName, #mobileBrandName, #footerBrandName")
      .forEach(el => { el.textContent = s.storeName; });

    const tagline = document.getElementById("heroTagline");
    if (tagline) tagline.textContent = s.storeTagline;

    const footerCopy = document.getElementById("footerCopy");
    if (footerCopy) footerCopy.textContent = `© 2026 ${s.storeName}. جميع الحقوق محفوظة.`;

    const tel = phoneForTel(s.phone);
    const wa = phoneForWhatsapp(s.phone);

    const callLink = document.getElementById("footerCallLink");
    const callText = document.getElementById("footerCallText");
    if (callLink && tel) callLink.href = "tel:" + tel;
    if (callText) callText.textContent = s.phone;

    const waMsg = encodeURIComponent(`مرحبًا ${s.storeName}، حابب أستفسر عن منتج 🙌`);
    const waLink = document.getElementById("footerWaLink");
    if (waLink && wa) waLink.href = `https://wa.me/${wa}?text=${waMsg}`;

    const fab = document.getElementById("whatsappFab");
    if (fab && wa) fab.href = `https://wa.me/${wa}?text=${waMsg}`;

    const heroWa = document.getElementById("heroWhatsapp");
    if (heroWa && wa) { heroWa.href = `https://wa.me/${wa}?text=${waMsg}`; heroWa.target = "_blank"; heroWa.rel = "noopener"; }
  }

  /* -------- عرض الأيقونات كـ HTML -------- */
  function icon(name) { return ICONS[name] || ""; }

  function mediaContent(p) {
    return p.image ? `<img src="${p.image}" alt="${p.name}">` : icon(p.icon);
  }

  function starRow(rating) {
    const full = Math.round(rating);
    let html = "";
    for (let i = 0; i < 5; i++) {
      html += `<span style="opacity:${i < full ? 1 : .28}">${icon("star")}</span>`;
    }
    return html;
  }

  function priceFmt(n) { return Number(n).toLocaleString("ar-EG") + " ج.م"; }

  /* -------- التصنيفات -------- */
  let activeCategory = null;

  function renderCategories() {
    const grid = document.getElementById("categoryGrid");
    grid.innerHTML = CATEGORIES.map(cat => `
      <button class="category-card" data-cat="${cat.id}" type="button">
        <span class="category-card__icon">${icon(cat.icon)}</span>
        <span>${cat.name}</span>
      </button>
    `).join("");

    grid.querySelectorAll(".category-card").forEach(card => {
      card.addEventListener("click", () => {
        const cat = card.dataset.cat;
        activeCategory = activeCategory === cat ? null : cat;
        grid.querySelectorAll(".category-card").forEach(c =>
          c.classList.toggle("is-active", c.dataset.cat === activeCategory));
        renderProducts();
        document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* -------- الأكثر مبيعًا -------- */
  function productCard(p) {
    const badges = [];
    if (p.bestSeller) badges.push(`<span class="pill-badge pill-badge--spark">الأكثر مبيعًا</span>`);
    if (p.oldPrice) badges.push(`<span class="pill-badge pill-badge--danger">خصم ${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>`);
    const catName = (CATEGORIES.find(c => c.id === p.category) || {}).name || "";

    return `
      <article class="product-card">
        <div class="product-card__media">
          <div class="product-card__badges">${badges.join("")}</div>
          ${mediaContent(p)}
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${catName}</span>
          <h3 class="product-card__name">${p.name}</h3>
          <div class="product-card__rating">
            <span class="stars">${starRow(p.rating)}</span>
            <span>${p.rating} (${p.reviews})</span>
          </div>
          <div class="product-card__footer">
            <div class="price-block">
              <span class="price-now">${priceFmt(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${priceFmt(p.oldPrice)}</span>` : ""}
            </div>
            <button class="add-btn" data-add="${p.id}" aria-label="أضف للسلة">${icon("cart")}</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    const clearBtn = document.getElementById("clearFilter");
    let list = getProducts().filter(p => p.bestSeller);
    if (activeCategory) {
      list = list.filter(p => p.category === activeCategory);
      clearBtn.style.display = "inline-flex";
    } else {
      clearBtn.style.display = "none";
    }

    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<div class="grid-empty">لا توجد منتجات ضمن هذا التصنيف حاليًا ضمن الأكثر مبيعًا.</div>`;

    bindAddButtons(grid);
  }

  function initClearFilter() {
    document.getElementById("clearFilter").addEventListener("click", () => {
      activeCategory = null;
      document.querySelectorAll(".category-card").forEach(c => c.classList.remove("is-active"));
      renderProducts();
    });
  }

  /* -------- العروض -------- */
  function dealCard(p) {
    const off = Math.round((1 - p.price / p.oldPrice) * 100);
    const claimed = 40 + (hashNum(p.id) * 9) % 45; // نسبة عرضية لشريط "شبه نفدت الكمية"
    return `
      <article class="deal-card">
        <div class="deal-card__media">
          <span class="deal-card__off">-${off}%</span>
          ${mediaContent(p)}
        </div>
        <div class="deal-card__body">
          <h3 class="deal-card__name">${p.name}</h3>
          <div class="price-block">
            <span class="price-now">${priceFmt(p.price)}</span>
            <span class="price-old">${priceFmt(p.oldPrice)}</span>
          </div>
          <div class="deal-progress"><div class="deal-progress__bar" style="width:${claimed}%"></div></div>
          <span class="deal-progress__label">${claimed}% من الكمية اتحجزت</span>
          <button class="btn btn--primary btn--sm btn--block" data-add="${p.id}">
            أضف للسلة
          </button>
        </div>
      </article>
    `;
  }

  function hashNum(str) {
    let h = 0;
    for (let i = 0; i < String(str).length; i++) h = (h * 31 + String(str).charCodeAt(i)) >>> 0;
    return h % 100;
  }

  function renderDeals() {
    const grid = document.getElementById("dealGrid");
    const list = getProducts().filter(p => p.oldPrice);
    grid.innerHTML = list.length
      ? list.map(dealCard).join("")
      : `<div class="grid-empty">لا توجد عروض حاليًا، تابعنا فأي خصم جديد هيظهر هنا فورًا.</div>`;
    bindAddButtons(grid);
  }

  /* -------- السلة -------- */
  function bindAddButtons(scope) {
    scope.querySelectorAll("[data-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.add, 1);
        const p = getProducts().find(x => x.id === btn.dataset.add);
        showToast(`تمت إضافة "${p ? p.name : "المنتج"}" إلى السلة`);
        renderCartCount();
        if (document.getElementById("cartOverlay").classList.contains("is-open")) renderCartPanel();
      });
    });
  }

  function renderCartCount() {
    const count = cartCount();
    const badge = document.getElementById("cartCount");
    badge.textContent = count;
    badge.hidden = count === 0;
  }

  function cartLineHtml(line) {
    const p = line.product;
    return `
      <div class="cart-line" data-line="${p.id}">
        <div class="cart-line__media">${mediaContent(p)}</div>
        <div>
          <div class="cart-line__name">${p.name}</div>
          <div class="cart-line__price">${priceFmt(p.price)}</div>
          <div class="cart-line__qty">
            <button type="button" data-qty-down="${p.id}" aria-label="إنقاص الكمية">${icon("minus")}</button>
            <span>${line.qty}</span>
            <button type="button" data-qty-up="${p.id}" aria-label="زيادة الكمية">${icon("plus")}</button>
          </div>
        </div>
        <button class="cart-line__remove" type="button" data-remove="${p.id}" aria-label="إزالة">${icon("trash")}</button>
      </div>
    `;
  }

  function renderCartPanel() {
    const lines = cartLines();
    const body = document.getElementById("cartBody");
    body.innerHTML = lines.length
      ? lines.map(cartLineHtml).join("")
      : `<div class="cart-empty">${icon("cart")}<span>السلة فاضية حاليًا</span></div>`;

    document.getElementById("cartTotal").textContent = priceFmt(cartTotal());

    body.querySelectorAll("[data-qty-up]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.qtyUp;
      const line = getCart().find(c => c.id === id);
      setCartQty(id, (line ? line.qty : 0) + 1);
      renderCartPanel(); renderCartCount();
    }));
    body.querySelectorAll("[data-qty-down]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.qtyDown;
      const line = getCart().find(c => c.id === id);
      setCartQty(id, (line ? line.qty : 0) - 1);
      renderCartPanel(); renderCartCount();
    }));
    body.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => {
      removeFromCart(b.dataset.remove);
      renderCartPanel(); renderCartCount();
    }));
  }

  function initCart() {
    const overlay = document.getElementById("cartOverlay");
    const open = () => { renderCartPanel(); overlay.classList.add("is-open"); };
    const close = () => overlay.classList.remove("is-open");

    document.getElementById("cartBtn").addEventListener("click", open);
    document.getElementById("cartClose").addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

    document.getElementById("cartCheckout").addEventListener("click", () => {
      const lines = cartLines();
      if (!lines.length) { showToast("السلة فاضية، ضيف منتج الأول"); return; }
      const s = getStoreSettings();
      const wa = phoneForWhatsapp(s.phone);
      let msg = `مرحبًا ${s.storeName}، حابب أطلب:%0A`;
      lines.forEach(l => { msg += `- ${l.product.name} × ${l.qty} (${priceFmt(l.product.price)})%0A`; });
      msg += `الإجمالي: ${priceFmt(cartTotal())}`;
      window.open(`https://wa.me/${wa}?text=${msg}`, "_blank", "noopener");
    });

    renderCartCount();
  }

  /* -------- العدّاد التنازلي للعروض -------- */
  function startCountdown() {
    const key = "technoSpace.dealEndsAt";
    let endsAt = Number(localStorage.getItem(key));
    if (!endsAt || endsAt < Date.now()) {
      endsAt = Date.now() + 1000 * 60 * 60 * 26; // عرض جديد كل 26 ساعة تقريبًا
      localStorage.setItem(key, String(endsAt));
    }
    const h = document.getElementById("cdH");
    const m = document.getElementById("cdM");
    const s = document.getElementById("cdS");

    function tick() {
      let diff = Math.max(0, endsAt - Date.now());
      const hours = Math.floor(diff / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      h.textContent = String(hours).padStart(2, "0");
      m.textContent = String(mins).padStart(2, "0");
      s.textContent = String(secs).padStart(2, "0");
      if (diff <= 0) { localStorage.removeItem(key); }
    }
    tick();
    setInterval(tick, 1000);
  }

  /* -------- قائمة الموبايل -------- */
  function initMobileNav() {
    const nav = document.getElementById("mobileNav");
    const open = document.getElementById("navToggle");
    const close = document.getElementById("mobileNavClose");
    open.addEventListener("click", () => nav.classList.add("is-open"));
    close.addEventListener("click", () => nav.classList.remove("is-open"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("is-open")));
  }

  /* -------- البحث -------- */
  function initSearch() {
    const overlay = document.getElementById("searchOverlay");
    const input = document.getElementById("searchInput");
    const results = document.getElementById("searchResults");
    const open = () => { overlay.classList.add("is-open"); setTimeout(() => input.focus(), 150); };
    const close = () => { overlay.classList.remove("is-open"); input.value = ""; results.innerHTML = ""; };

    document.getElementById("searchToggle").addEventListener("click", open);
    document.getElementById("searchClose").addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

    input.addEventListener("input", () => {
      const q = input.value.trim();
      if (!q) { results.innerHTML = ""; return; }
      const matches = getProducts().filter(p => p.name.includes(q));
      results.innerHTML = matches.length
        ? matches.map(p => `
            <a href="#products" data-goto="${p.id}">
              <span class="sr-icon">${mediaContent(p)}</span>
              <span>${p.name} — ${priceFmt(p.price)}</span>
            </a>`).join("")
        : `<div class="search-empty">لا نتائج مطابقة لـ "${q}"</div>`;

      results.querySelectorAll("[data-goto]").forEach(a => a.addEventListener("click", close));
    });
  }

  /* -------- النشرة البريدية -------- */
  function initNewsletter() {
    const form = document.getElementById("newsletterForm");
    form.addEventListener("submit", e => {
      e.preventDefault();
      showToast("تم الاشتراك بنجاح، هنبعتلك كل جديد");
      form.reset();
    });
  }

  /* -------- توست الإشعارات -------- */
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMsg").textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* -------- ظهور تدريجي عند التمرير (تحسين اختياري فقط) -------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return; // المحتوى يبقى ظاهرًا بشكل طبيعي
    const items = document.querySelectorAll(".reveal");
    items.forEach(el => el.classList.add("pre-anim"));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.remove("pre-anim"); io.unobserve(e.target); }
      });
    }, { threshold: .15 });
    items.forEach(el => io.observe(el));
  }

  /* -------- تحديث حي عند تعديل لوحة التحكم في تبويب آخر -------- */
  function initLiveSync() {
    window.addEventListener("storage", e => {
      if ([STORE_SETTINGS_KEY, PRODUCTS_KEY].includes(e.key)) {
        safeRun(applyStoreSettings, "applyStoreSettings");
        safeRun(renderProducts, "renderProducts");
        safeRun(renderDeals, "renderDeals");
      }
    });
  }

  /* -------- تهيئة معزولة: فشل ميزة واحدة لا يوقف باقي الصفحة -------- */
  function safeRun(fn, label) {
    try { fn(); } catch (err) { console.error("[Techno Space] " + label + " failed:", err); }
  }

  document.addEventListener("DOMContentLoaded", () => {
    safeRun(applyStoreSettings, "applyStoreSettings");
    safeRun(renderCategories, "renderCategories");
    safeRun(renderProducts, "renderProducts");
    safeRun(initClearFilter, "initClearFilter");
    safeRun(renderDeals, "renderDeals");
    safeRun(startCountdown, "startCountdown");
    safeRun(initMobileNav, "initMobileNav");
    safeRun(initSearch, "initSearch");
    safeRun(initCart, "initCart");
    safeRun(initNewsletter, "initNewsletter");
    safeRun(initReveal, "initReveal");
    safeRun(initLiveSync, "initLiveSync");
  });
})();
