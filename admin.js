/* ============================================================
   TECHNO SPACE — لوحة تحكم المالك
   ============================================================ */
(function () {
  "use strict";

  /* ============================================================
     بوابة الدخول
     ============================================================ */
  const loginGate = document.getElementById("loginGate");
  const adminContent = document.getElementById("adminContent");

  function showLockedView() {
    document.getElementById("loginView").hidden = true;
    document.getElementById("lockedView").hidden = false;
  }

  function showGate() {
    loginGate.hidden = false;
    adminContent.hidden = true;
    if (isLoginLocked()) {
      showLockedView();
    } else {
      document.getElementById("loginView").hidden = false;
      document.getElementById("lockedView").hidden = true;
      document.getElementById("loginUser").focus();
    }
  }

  function unlock() {
    loginGate.hidden = true;
    adminContent.hidden = false;
    initAdminContent();
  }

  document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (isLoginLocked()) { showLockedView(); return; }

    const user = document.getElementById("loginUser").value.trim();
    const pw = document.getElementById("loginPw").value;
    const err = document.getElementById("loginError");
    const submitBtn = e.target.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    const ok = await checkAdminCredentials(user, pw);
    submitBtn.disabled = false;

    if (!ok) {
      const state = recordFailedLoginAttempt();
      if (state.locked) { showLockedView(); return; }
      const remaining = MAX_LOGIN_ATTEMPTS - state.attempts;
      err.textContent = `بيانات الدخول غير صحيحة — متبقي ${remaining} ${remaining === 1 ? "محاولة" : "محاولات"}`;
      err.classList.add("is-visible");
      return;
    }

    err.classList.remove("is-visible");
    resetLoginAttempts();
    setAdminSession(true);
    unlock();
  });

  document.addEventListener("DOMContentLoaded", () => {
    if (isAdminSession()) { unlock(); } else { showGate(); }
  });

  /* ============================================================
     محتوى اللوحة (يُهيَّأ مرة واحدة بعد فتح القفل)
     ============================================================ */
  let initialized = false;
  function initAdminContent() {
    if (initialized) return;
    initialized = true;

    document.getElementById("logoutBtn").addEventListener("click", () => {
      setAdminSession(false);
      location.reload();
    });

    initSettingsForm();
    initProductsAdmin();
  }

  /* -------- إعدادات المتجر -------- */
  function initSettingsForm() {
    const nameInput = document.getElementById("storeName");
    const taglineInput = document.getElementById("storeTagline");
    const phoneInput = document.getElementById("storePhone");
    const nameCount = document.getElementById("nameCount");
    const taglineCount = document.getElementById("taglineCount");
    const previewHeaderName = document.getElementById("previewHeaderName");
    const previewHeroName = document.getElementById("previewHeroName");
    const previewHeroTagline = document.getElementById("previewHeroTagline");
    const previewPhone = document.getElementById("previewPhone");
    const saveMsg = document.getElementById("saveMsg");
    const form = document.getElementById("settingsForm");
    const resetBtn = document.getElementById("resetBtn");

    function updatePreview() {
      const name = nameInput.value.trim() || DEFAULT_STORE_SETTINGS.storeName;
      const tagline = taglineInput.value.trim() || DEFAULT_STORE_SETTINGS.storeTagline;
      const phone = phoneInput.value.trim() || DEFAULT_STORE_SETTINGS.phone;
      previewHeaderName.textContent = name;
      previewHeroName.textContent = name;
      previewHeroTagline.textContent = tagline;
      previewPhone.textContent = "رقم التواصل: " + phone;
      nameCount.textContent = nameInput.value.length;
      taglineCount.textContent = taglineInput.value.length;
    }

    function loadForm() {
      const s = getStoreSettings();
      nameInput.value = s.storeName;
      taglineInput.value = s.storeTagline;
      phoneInput.value = s.phone;
      updatePreview();
    }

    function flashSaved() {
      saveMsg.classList.add("is-visible");
      clearTimeout(flashSaved._t);
      flashSaved._t = setTimeout(() => saveMsg.classList.remove("is-visible"), 2400);
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      saveStoreSettings({
        storeName: nameInput.value.trim() || DEFAULT_STORE_SETTINGS.storeName,
        storeTagline: taglineInput.value.trim() || DEFAULT_STORE_SETTINGS.storeTagline,
        phone: phoneInput.value.trim() || DEFAULT_STORE_SETTINGS.phone
      });
      flashSaved();
    });

    resetBtn.addEventListener("click", () => {
      saveStoreSettings({ ...DEFAULT_STORE_SETTINGS });
      loadForm();
      flashSaved();
    });

    [nameInput, taglineInput, phoneInput].forEach(el => el.addEventListener("input", updatePreview));

    loadForm();
  }

  /* -------- إدارة المنتجات -------- */
  function icon(name) { return ICONS[name] || ""; }
  function priceFmt(n) { return Number(n).toLocaleString("ar-EG") + " ج.م"; }

  function initProductsAdmin() {
    const categorySelect = document.getElementById("productCategory");
    categorySelect.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join("");

    const form = document.getElementById("productForm");
    const nameInput = document.getElementById("productName");
    const priceInput = document.getElementById("productPrice");
    const oldPriceInput = document.getElementById("productOldPrice");
    const reviewsInput = document.getElementById("productReviews");
    const ratingInput = document.getElementById("productRating");
    const bestSellerInput = document.getElementById("productBestSeller");
    const imageInput = document.getElementById("imageInput");
    const imagePreview = document.getElementById("imagePreview");
    const removeImageBtn = document.getElementById("removeImageBtn");
    const submitBtn = document.getElementById("productSubmitBtn");
    const cancelBtn = document.getElementById("cancelEditBtn");
    const formTitle = document.getElementById("formTitle");
    const editingTag = document.getElementById("editingTag");
    const saveMsg = document.getElementById("productSaveMsg");
    const list = document.getElementById("productsList");
    const countLabel = document.getElementById("productsCountLabel");

    let editingId = null;
    let currentImage = null;

    function flashSaved() {
      saveMsg.classList.add("is-visible");
      clearTimeout(flashSaved._t);
      flashSaved._t = setTimeout(() => saveMsg.classList.remove("is-visible"), 2400);
    }

    function renderImagePreview() {
      imagePreview.innerHTML = currentImage ? `<img src="${currentImage}" alt="">` : icon("image");
    }
    renderImagePreview();

    /* تصغير وضغط الصورة قبل التخزين حتى لا تمتلئ مساحة المتصفح بسرعة */
    function resizeImageFile(file, maxDim, quality) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("تعذّرت قراءة الملف"));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error("تعذّر تحميل الصورة"));
          img.onload = () => {
            let { width, height } = img;
            if (width > height && width > maxDim) { height = Math.round(height * (maxDim / width)); width = maxDim; }
            else if (height > maxDim) { width = Math.round(width * (maxDim / height)); height = maxDim; }
            const canvas = document.createElement("canvas");
            canvas.width = width; canvas.height = height;
            canvas.getContext("2d").drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", quality));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    imageInput.addEventListener("change", async () => {
      const file = imageInput.files[0];
      if (!file) return;
      try {
        currentImage = await resizeImageFile(file, 640, 0.82);
        renderImagePreview();
      } catch (err) {
        console.error(err);
        alert("تعذّر معالجة هذه الصورة، جرّب صورة تانية.");
      } finally {
        imageInput.value = "";
      }
    });

    removeImageBtn.addEventListener("click", () => {
      currentImage = null;
      renderImagePreview();
    });

    function resetForm() {
      editingId = null;
      currentImage = null;
      form.reset();
      renderImagePreview();
      formTitle.textContent = "إضافة منتج جديد";
      editingTag.classList.remove("is-visible");
      submitBtn.textContent = "إضافة المنتج";
      cancelBtn.hidden = true;
    }

    function startEdit(product) {
      editingId = product.id;
      currentImage = product.image || null;
      nameInput.value = product.name;
      categorySelect.value = product.category;
      priceInput.value = product.price;
      oldPriceInput.value = product.oldPrice || "";
      reviewsInput.value = product.reviews || 0;
      ratingInput.value = product.rating || "";
      bestSellerInput.checked = !!product.bestSeller;
      renderImagePreview();
      formTitle.textContent = "تعديل: " + product.name;
      editingTag.classList.add("is-visible");
      submitBtn.textContent = "حفظ التعديلات";
      cancelBtn.hidden = false;
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    cancelBtn.addEventListener("click", resetForm);

    form.addEventListener("submit", e => {
      e.preventDefault();
      const category = categorySelect.value;
      const categoryDef = CATEGORIES.find(c => c.id === category);
      const payload = {
        name: nameInput.value.trim(),
        category,
        icon: categoryDef ? categoryDef.icon : "case",
        image: currentImage,
        price: Number(priceInput.value) || 0,
        oldPrice: oldPriceInput.value ? Number(oldPriceInput.value) : null,
        rating: ratingInput.value ? Math.min(5, Math.max(0, Number(ratingInput.value))) : 0,
        reviews: reviewsInput.value ? Number(reviewsInput.value) : 0,
        bestSeller: bestSellerInput.checked
      };
      if (!payload.name) return;

      if (editingId) updateProduct(editingId, payload);
      else addProduct(payload);

      flashSaved();
      resetForm();
      renderList();
    });

    function productRow(p) {
      const catName = (CATEGORIES.find(c => c.id === p.category) || {}).name || "";
      const meta = [
        catName,
        priceFmt(p.price),
        p.oldPrice ? `(قبل الخصم ${priceFmt(p.oldPrice)})` : "",
        p.bestSeller ? "الأكثر مبيعًا" : ""
      ].filter(Boolean).join(" · ");

      return `
        <div class="product-row" data-id="${p.id}">
          <div class="product-row__media">${p.image ? `<img src="${p.image}" alt="">` : icon(p.icon)}</div>
          <div>
            <div class="product-row__name">${p.name}</div>
            <div class="product-row__meta">${meta}</div>
          </div>
          <div class="product-row__actions">
            <button type="button" class="edit-btn" data-edit="${p.id}" aria-label="تعديل">${icon("edit")}</button>
            <button type="button" class="delete-btn" data-delete="${p.id}" aria-label="حذف">${icon("trash")}</button>
          </div>
        </div>
      `;
    }

    function renderList() {
      const products = getProducts();
      countLabel.textContent = products.length;
      list.innerHTML = products.length
        ? products.map(productRow).join("")
        : `<div class="products-empty">لسه مفيش منتجات، ضيف أول منتج من النموذج جنب.</div>`;

      list.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => {
        const p = getProducts().find(x => x.id === b.dataset.edit);
        if (p) startEdit(p);
      }));
      list.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => {
        const p = getProducts().find(x => x.id === b.dataset.delete);
        if (!p) return;
        if (confirm(`متأكد إنك عايز تحذف "${p.name}"؟ الإجراء ده مش هينفع يتراجع عنه.`)) {
          deleteProduct(p.id);
          if (editingId === p.id) resetForm();
          renderList();
        }
      }));
    }

    renderList();
  }
})();
