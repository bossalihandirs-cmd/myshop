/* =========================================================
   BARAKA MARKET — script.js
   Vanilla JS. Handles: i18n, products render, cart, checkout,
   contact form, entrance animation. Data lives in localStorage
   so admin.html changes reflect here instantly.
   ========================================================= */
(function(){
  "use strict";

  /* ---------------------------------------------------------
     STORAGE KEYS
  --------------------------------------------------------- */
  const KEY_PRODUCTS  = "baraka_products";
  const KEY_CART      = "baraka_cart";
  const KEY_ORDERS    = "baraka_orders";
  const KEY_CUSTOMERS = "baraka_customers";
  const KEY_LANG      = "baraka_lang";

  /* ---------------------------------------------------------
     DEFAULT PRODUCT SEED
     category keys: bakery, dairy, meat, fruits, vegetables, drinks, sweets, grocery
  --------------------------------------------------------- */
  const DEFAULT_PRODUCTS = [
    { id:1,  nameUz:"Non (kulcha)",        nameEn:"Traditional bread",   category:"bakery",     price:4000,  unit:"dona",  emoji:"🍞", rating:4.8, stock:40, status:"active" },
    { id:2,  nameUz:"Somsa",                nameEn:"Somsa pastry",        category:"bakery",     price:6000,  unit:"dona",  emoji:"🥟", rating:4.7, stock:25, status:"active" },
    { id:3,  nameUz:"Baget non",            nameEn:"Baguette",            category:"bakery",     price:5000,  unit:"dona",  emoji:"🥖", rating:4.5, stock:18, status:"active" },
    { id:4,  nameUz:"Sut",                  nameEn:"Milk",                 category:"dairy",      price:12000, unit:"litr",  emoji:"🥛", rating:4.6, stock:32, status:"active" },
    { id:5,  nameUz:"Qatiq",                nameEn:"Qatiq (yogurt)",       category:"dairy",      price:8000,  unit:"litr",  emoji:"🍶", rating:4.7, stock:22, status:"active" },
    { id:6,  nameUz:"Pishloq",              nameEn:"Cheese",               category:"dairy",      price:45000, unit:"kg",    emoji:"🧀", rating:4.9, stock:14, status:"active" },
    { id:7,  nameUz:"Tuxum (10 dona)",      nameEn:"Eggs (10 pcs)",        category:"dairy",      price:18000, unit:"qadoq", emoji:"🥚", rating:4.6, stock:30, status:"active" },
    { id:8,  nameUz:"Mol go‘shti",          nameEn:"Beef",                 category:"meat",       price:95000, unit:"kg",    emoji:"🥩", rating:4.8, stock:12, status:"active" },
    { id:9,  nameUz:"Tovuq go‘shti",        nameEn:"Chicken",              category:"meat",       price:42000, unit:"kg",    emoji:"🍗", rating:4.7, stock:20, status:"active" },
    { id:10, nameUz:"Qo‘y go‘shti",         nameEn:"Lamb",                 category:"meat",       price:110000,unit:"kg",    emoji:"🍖", rating:4.9, stock:0,  status:"out" },
    { id:11, nameUz:"Olma",                 nameEn:"Apples",               category:"fruits",     price:12000, unit:"kg",    emoji:"🍎", rating:4.6, stock:50, status:"active" },
    { id:12, nameUz:"Banan",                nameEn:"Bananas",              category:"fruits",     price:18000, unit:"kg",    emoji:"🍌", rating:4.5, stock:44, status:"active" },
    { id:13, nameUz:"Uzum",                 nameEn:"Grapes",               category:"fruits",     price:22000, unit:"kg",    emoji:"🍇", rating:4.8, stock:26, status:"active" },
    { id:14, nameUz:"Pomidor",              nameEn:"Tomatoes",             category:"vegetables", price:8000,  unit:"kg",    emoji:"🍅", rating:4.5, stock:38, status:"active" },
    { id:15, nameUz:"Bodring",              nameEn:"Cucumbers",            category:"vegetables", price:7000,  unit:"kg",    emoji:"🥒", rating:4.4, stock:34, status:"active" },
    { id:16, nameUz:"Kartoshka",            nameEn:"Potatoes",             category:"vegetables", price:4000,  unit:"kg",    emoji:"🥔", rating:4.5, stock:60, status:"active" },
    { id:17, nameUz:"Kola",                 nameEn:"Cola",                 category:"drinks",     price:9000,  unit:"dona",  emoji:"🥤", rating:4.3, stock:48, status:"active" },
    { id:18, nameUz:"Mineral suv",          nameEn:"Mineral water",        category:"drinks",     price:4000,  unit:"dona",  emoji:"💧", rating:4.6, stock:80, status:"active" },
    { id:19, nameUz:"Shokolad",             nameEn:"Chocolate",            category:"sweets",     price:25000, unit:"dona",  emoji:"🍫", rating:4.9, stock:0,  status:"out" },
    { id:20, nameUz:"Guruch",               nameEn:"Rice",                 category:"grocery",    price:14000, unit:"kg",    emoji:"🍚", rating:4.7, stock:55, status:"active" },
    { id:21, nameUz:"Makaron",              nameEn:"Pasta",                category:"grocery",    price:9000,  unit:"qadoq", emoji:"🍝", rating:4.4, stock:42, status:"active" },
    { id:22, nameUz:"Yog‘ (o‘simlik)",      nameEn:"Cooking oil",          category:"grocery",    price:16000, unit:"litr",  emoji:"🫗", rating:4.5, stock:28, status:"active" },
    { id:23, nameUz:"Shakar",               nameEn:"Sugar",                category:"grocery",    price:10000, unit:"kg",    emoji:"🧂", rating:4.6, stock:37, status:"active" },
  ];

  const CATEGORIES = [
    { key:"all",        uz:"Barchasi",           en:"All" },
    { key:"bakery",      uz:"Non mahsulotlari",   en:"Bakery" },
    { key:"dairy",       uz:"Sut mahsulotlari",   en:"Dairy" },
    { key:"meat",        uz:"Go‘sht",             en:"Meat" },
    { key:"fruits",      uz:"Meva",               en:"Fruits" },
    { key:"vegetables",  uz:"Sabzavot",           en:"Vegetables" },
    { key:"drinks",      uz:"Ichimliklar",        en:"Drinks" },
    { key:"sweets",      uz:"Shirinliklar",       en:"Sweets" },
    { key:"grocery",     uz:"Bakalaviya",         en:"Grocery" },
  ];

  /* ---------------------------------------------------------
     TRANSLATIONS
  --------------------------------------------------------- */
  const I18N = {
    uz:{
      nav_home:"Bosh sahifa", nav_products:"Mahsulotlar", nav_about:"Biz haqimizda", nav_contact:"Aloqa",
      search_placeholder:"Qidirish...",
      hero_eyebrow:"Mahalliy do‘kon · Har kuni yangi",
      hero_title_1:"BARAKA", hero_title_2:"MARKET",
      hero_sub:"Har kuni yangi va sifatli mahsulotlar",
      hero_btn:"Xarid qilish", hero_btn_secondary:"Batafsil",
      stat_products:"mahsulot", stat_delivery:"yetkazib berish", stat_rating:"mijozlar bahosi",
      products_eyebrow:"Do‘kon rastasi", products_title:"Mahsulotlar",
      sort_label:"Narx bo‘yicha:", sort_default:"Standart", sort_asc:"Arzon → Qimmat", sort_desc:"Qimmat → Arzon", sort_rating:"Reyting bo‘yicha",
      empty_products:"Hech narsa topilmadi. Boshqa so‘z bilan qidiring.",
      add_to_cart:"Savatga qo‘shildi",
      out_of_stock:"Tugadi",
      about_eyebrow:"Bizning tariximiz", about_title:"Biz haqimizda", about_tag:"tabiiy",
      about_text_1:"BARAKA MARKET — bu mahalliy fermerlar va ishonchli yetkazib beruvchilardan har kuni yangi mahsulotlar taqdim etadigan oilaviy do‘kon. Biz sifat va halollikni birinchi o‘ringa qo‘yamiz.",
      about_text_2:"Har bir mahsulot diqqat bilan tanlanadi, shu sababli siz doim yangi va mazali taomlarni stolingizga qo‘yishingiz mumkin.",
      about_f1_title:"Tez yetkazib berish", about_f1_text:"Shahar bo‘ylab 60 daqiqada",
      about_f2_title:"Yangi mahsulotlar", about_f2_text:"Har kuni yangilanadigan rasta",
      about_f3_title:"Qulay to‘lov", about_f3_text:"Naqd yoki karta orqali to‘lov",
      contact_eyebrow:"Bog‘lanish", contact_title:"Aloqa",
      contact_text:"Savollaringiz bormi? Bizga xabar qoldiring — tez orada javob beramiz.",
      contact_address:"Toshkent, Chilonzor tumani, 19-uy", contact_hours:"Har kuni 08:00 — 23:00",
      form_name:"Ism", form_phone:"Telefon", form_email:"Email", form_message:"Xabar", form_send:"Yuborish",
      form_error_name:"Iltimos, ismingizni kiriting", form_error_phone:"To‘g‘ri telefon raqam kiriting",
      form_error_email:"To‘g‘ri email kiriting", form_error_message:"Xabar matnini kiriting",
      form_sent:"Xabaringiz yuborildi. Rahmat!",
      footer_tagline:"Har kuni yangi va sifatli mahsulotlar sizning stolingizda.",
      footer_links:"Tezkor havolalar", footer_contact:"Aloqa", footer_lang:"Til", footer_admin:"Admin panel",
      footer_rights:"Barcha huquqlar himoyalangan.",
      cart_title:"Savat", cart_empty:"Savatingiz bo‘sh", cart_total:"Jami", cart_checkout:"Buyurtma berish",
      checkout_title:"Buyurtmani rasmiylashtirish", checkout_address:"Manzil", checkout_confirm:"Buyurtmani tasdiqlash",
      checkout_success:"Buyurtmangiz qabul qilindi!", checkout_subtotal:"Mahsulotlar", checkout_total:"Jami to‘lov",
      cart_add_first:"Avval savatga mahsulot qo‘shing",
    },
    en:{
      nav_home:"Home", nav_products:"Products", nav_about:"About", nav_contact:"Contact",
      search_placeholder:"Search...",
      hero_eyebrow:"Neighborhood store · Fresh every day",
      hero_title_1:"BARAKA", hero_title_2:"MARKET",
      hero_sub:"Fresh and quality products every day",
      hero_btn:"Shop Now", hero_btn_secondary:"Learn more",
      stat_products:"products", stat_delivery:"delivery", stat_rating:"customer rating",
      products_eyebrow:"The market shelf", products_title:"Products",
      sort_label:"Sort by price:", sort_default:"Default", sort_asc:"Low → High", sort_desc:"High → Low", sort_rating:"By rating",
      empty_products:"Nothing found. Try a different search.",
      add_to_cart:"Added to cart",
      out_of_stock:"Sold out",
      about_eyebrow:"Our story", about_title:"About us", about_tag:"natural",
      about_text_1:"BARAKA MARKET is a family-run store bringing fresh products every day from local farmers and trusted suppliers. Quality and honesty come first.",
      about_text_2:"Every product is carefully selected, so you can always put fresh, delicious food on your table.",
      about_f1_title:"Fast delivery", about_f1_text:"Across the city in 60 minutes",
      about_f2_title:"Fresh products", about_f2_text:"Shelves refreshed every day",
      about_f3_title:"Easy payment", about_f3_text:"Pay by cash or card",
      contact_eyebrow:"Get in touch", contact_title:"Contact",
      contact_text:"Have questions? Leave us a message — we'll get back to you soon.",
      contact_address:"19 Chilonzor District, Tashkent", contact_hours:"Daily 08:00 — 23:00",
      form_name:"Name", form_phone:"Phone", form_email:"Email", form_message:"Message", form_send:"Send",
      form_error_name:"Please enter your name", form_error_phone:"Enter a valid phone number",
      form_error_email:"Enter a valid email", form_error_message:"Please enter a message",
      form_sent:"Your message has been sent. Thank you!",
      footer_tagline:"Fresh and quality products on your table every day.",
      footer_links:"Quick links", footer_contact:"Contact", footer_lang:"Language", footer_admin:"Admin panel",
      footer_rights:"All rights reserved.",
      cart_title:"Cart", cart_empty:"Your cart is empty", cart_total:"Total", cart_checkout:"Checkout",
      checkout_title:"Complete your order", checkout_address:"Address", checkout_confirm:"Confirm order",
      checkout_success:"Your order has been placed!", checkout_subtotal:"Items", checkout_total:"Total due",
      cart_add_first:"Add products to your cart first",
    }
  };

  /* ---------------------------------------------------------
     STATE
  --------------------------------------------------------- */
  let lang = localStorage.getItem(KEY_LANG) || "uz";
  let products = loadProducts();
  let cart = loadCart();
  let activeCategory = "all";
  let searchQuery = "";
  let sortMode = "default";

  /* ---------------------------------------------------------
     STORAGE HELPERS
  --------------------------------------------------------- */
  function loadProducts(){
    try{
      const raw = localStorage.getItem(KEY_PRODUCTS);
      if(raw){ return JSON.parse(raw); }
    }catch(e){}
    localStorage.setItem(KEY_PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS.slice();
  }
  function loadCart(){
    try{
      const raw = localStorage.getItem(KEY_CART);
      if(raw) return JSON.parse(raw);
    }catch(e){}
    return [];
  }
  function saveCart(){ localStorage.setItem(KEY_CART, JSON.stringify(cart)); }
  function loadOrders(){
    try{ return JSON.parse(localStorage.getItem(KEY_ORDERS)) || []; }catch(e){ return []; }
  }
  function saveOrders(orders){ localStorage.setItem(KEY_ORDERS, JSON.stringify(orders)); }
  function loadCustomers(){
    try{ return JSON.parse(localStorage.getItem(KEY_CUSTOMERS)) || []; }catch(e){ return []; }
  }
  function saveCustomers(customers){ localStorage.setItem(KEY_CUSTOMERS, JSON.stringify(customers)); }

  function t(key){ return (I18N[lang] && I18N[lang][key]) || key; }
  function fmtPrice(n){ return n.toLocaleString("fr-FR").replace(/,/g," ") + " so‘m"; }

  /* ---------------------------------------------------------
     ENTRANCE ANIMATION
  --------------------------------------------------------- */
  document.body.style.overflow = "hidden";
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loadingScreen").classList.add("hide");
      document.body.style.overflow = "";
    }, 1700);
  });

  /* ---------------------------------------------------------
     LANGUAGE
  --------------------------------------------------------- */
  function applyLanguage(){
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    renderCategoryTabs();
    renderProducts();
    renderCart();
  }
  function setLanguage(newLang){
    lang = newLang;
    localStorage.setItem(KEY_LANG, lang);
    applyLanguage();
  }
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  /* ---------------------------------------------------------
     HEADER SCROLL + MOBILE NAV
  --------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });
  const mainNav = document.getElementById("mainNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  hamburgerBtn.addEventListener("click", () => mainNav.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  /* ---------------------------------------------------------
     CATEGORY TABS
  --------------------------------------------------------- */
  const categoryTabsEl = document.getElementById("categoryTabs");
  function renderCategoryTabs(){
    categoryTabsEl.innerHTML = "";
    CATEGORIES.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "cat-tab" + (cat.key === activeCategory ? " active" : "");
      btn.textContent = lang === "uz" ? cat.uz : cat.en;
      btn.addEventListener("click", () => {
        activeCategory = cat.key;
        renderCategoryTabs();
        renderProducts();
      });
      categoryTabsEl.appendChild(btn);
    });
  }

  /* ---------------------------------------------------------
     PRODUCTS RENDER
  --------------------------------------------------------- */
  const productsGrid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");

  function getFilteredProducts(){
    let list = products.slice();
    if(activeCategory !== "all"){
      list = list.filter(p => p.category === activeCategory);
    }
    if(searchQuery.trim()){
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(p =>
        p.nameUz.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q)
      );
    }
    if(sortMode === "asc") list.sort((a,b) => a.price - b.price);
    else if(sortMode === "desc") list.sort((a,b) => b.price - a.price);
    else if(sortMode === "rating") list.sort((a,b) => b.rating - a.rating);
    return list;
  }

  function renderProducts(){
    const list = getFilteredProducts();
    productsGrid.innerHTML = "";
    emptyState.hidden = list.length !== 0;

    list.forEach((p, i) => {
      const card = document.createElement("div");
      card.className = "product-card" + (p.status === "out" || p.stock <= 0 ? " out-of-stock" : "");
      card.style.animationDelay = (i * 0.04) + "s";
      const name = lang === "uz" ? p.nameUz : p.nameEn;
      const catObj = CATEGORIES.find(c => c.key === p.category);
      const catLabel = catObj ? (lang === "uz" ? catObj.uz : catObj.en) : p.category;
      const isOut = p.status === "out" || p.stock <= 0;
      const stars = "★".repeat(Math.round(p.rating)) + "☆".repeat(5 - Math.round(p.rating));

      card.innerHTML = `
        <div class="product-media">
          ${p.emoji}
          ${isOut ? `<span class="stock-badge">${t("out_of_stock")}</span>` : ""}
          <span class="price-tag"><span></span>${fmtPrice(p.price)}</span>
        </div>
        <p class="product-category">${catLabel}</p>
        <h3 class="product-name">${name}</h3>
        <div class="product-rating"><span class="stars">${stars}</span><span>${p.rating.toFixed(1)}</span></div>
        <div class="product-foot">
          <span class="product-unit">${p.unit}</span>
          <button class="add-cart-btn" ${isOut ? "disabled" : ""} aria-label="Add to cart">+</button>
        </div>
      `;
      const addBtn = card.querySelector(".add-cart-btn");
      if(!isOut){
        addBtn.addEventListener("click", () => addToCart(p.id));
      }
      productsGrid.appendChild(card);
    });
  }

  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderProducts();
  });

  /* ---------------------------------------------------------
     CART
  --------------------------------------------------------- */
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartItemsEl = document.getElementById("cartItems");
  const cartEmptyEl = document.getElementById("cartEmpty");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");

  function addToCart(productId){
    const product = products.find(p => p.id === productId);
    if(!product) return;
    const existing = cart.find(c => c.id === productId);
    if(existing){ existing.qty += 1; }
    else{ cart.push({ id:productId, qty:1 }); }
    saveCart();
    renderCart();
    bumpCartCount();
    showToast(`${t("add_to_cart")}: ${lang === "uz" ? product.nameUz : product.nameEn}`);
  }
  function changeQty(productId, delta){
    const item = cart.find(c => c.id === productId);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){ cart = cart.filter(c => c.id !== productId); }
    saveCart();
    renderCart();
  }
  function removeFromCart(productId){
    cart = cart.filter(c => c.id !== productId);
    saveCart();
    renderCart();
  }
  function cartTotal(){
    return cart.reduce((sum, c) => {
      const p = products.find(pr => pr.id === c.id);
      return p ? sum + p.price * c.qty : sum;
    }, 0);
  }
  function cartCount(){
    return cart.reduce((sum, c) => sum + c.qty, 0);
  }
  function bumpCartCount(){
    cartCountEl.classList.remove("bump");
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add("bump");
  }
  function renderCart(){
    cartCountEl.textContent = cartCount();
    cartItemsEl.innerHTML = "";
    cartEmptyEl.hidden = cart.length !== 0;
    cart.forEach(c => {
      const p = products.find(pr => pr.id === c.id);
      if(!p) return;
      const name = lang === "uz" ? p.nameUz : p.nameEn;
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div class="cart-item-media">${p.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${name}</div>
          <div class="cart-item-price">${fmtPrice(p.price)} · ${p.unit}</div>
          <div class="qty-control">
            <button data-action="dec" aria-label="Decrease">−</button>
            <span>${c.qty}</span>
            <button data-action="inc" aria-label="Increase">+</button>
          </div>
        </div>
        <button class="cart-item-remove" aria-label="Remove">🗑</button>
      `;
      row.querySelector('[data-action="dec"]').addEventListener("click", () => changeQty(p.id, -1));
      row.querySelector('[data-action="inc"]').addEventListener("click", () => changeQty(p.id, 1));
      row.querySelector(".cart-item-remove").addEventListener("click", () => removeFromCart(p.id));
      cartItemsEl.appendChild(row);
    });
    cartTotalEl.textContent = fmtPrice(cartTotal());
  }

  function openCart(){ cartDrawer.classList.add("open"); cartOverlay.classList.add("show"); }
  function closeCart(){ cartDrawer.classList.remove("open"); cartOverlay.classList.remove("show"); }
  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  /* ---------------------------------------------------------
     CHECKOUT
  --------------------------------------------------------- */
  const checkoutOverlay = document.getElementById("checkoutOverlay");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutCloseBtn = document.getElementById("checkoutCloseBtn");
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutSummary = document.getElementById("checkoutSummary");

  checkoutBtn.addEventListener("click", () => {
    if(cart.length === 0){ showToast(t("cart_add_first")); return; }
    checkoutSummary.innerHTML = `<span>${t("checkout_subtotal")} (${cartCount()})</span><span>${fmtPrice(cartTotal())}</span>`;
    checkoutOverlay.classList.add("show");
    closeCart();
  });
  checkoutCloseBtn.addEventListener("click", () => checkoutOverlay.classList.remove("show"));
  checkoutOverlay.addEventListener("click", (e) => { if(e.target === checkoutOverlay) checkoutOverlay.classList.remove("show"); });

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("co-name").value.trim();
    const phone = document.getElementById("co-phone").value.trim();
    const address = document.getElementById("co-address").value.trim();
    if(!name || !phone || !address) return;

    const orders = loadOrders();
    const order = {
      id: "ORD" + (1000 + orders.length + 1),
      customer: name,
      phone: phone,
      address: address,
      items: cart.map(c => {
        const p = products.find(pr => pr.id === c.id);
        return { id:c.id, name:p ? p.nameUz : "", qty:c.qty, price:p ? p.price : 0 };
      }),
      total: cartTotal(),
      date: new Date().toISOString(),
      status: "new",
    };
    orders.push(order);
    saveOrders(orders);

    const customers = loadCustomers();
    let customer = customers.find(c => c.phone === phone);
    if(customer){
      customer.orders += 1;
      customer.spent += order.total;
    }else{
      customers.push({ name, phone, orders:1, spent:order.total });
    }
    saveCustomers(customers);

    cart = [];
    saveCart();
    renderCart();
    checkoutForm.reset();
    checkoutOverlay.classList.remove("show");
    showToast(t("checkout_success"));
  });

  /* ---------------------------------------------------------
     CONTACT FORM
  --------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    const nameRow = document.getElementById("cf-name").closest(".form-row");
    const phoneRow = document.getElementById("cf-phone").closest(".form-row");
    const emailRow = document.getElementById("cf-email").closest(".form-row");
    const msgRow = document.getElementById("cf-message").closest(".form-row");

    const nameVal = document.getElementById("cf-name").value.trim();
    const phoneVal = document.getElementById("cf-phone").value.trim();
    const emailVal = document.getElementById("cf-email").value.trim();
    const msgVal = document.getElementById("cf-message").value.trim();

    const phoneOk = /^[+\d][\d\s-]{6,}$/.test(phoneVal);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

    [ [nameRow, nameVal.length > 0], [phoneRow, phoneOk], [emailRow, emailOk], [msgRow, msgVal.length > 0] ]
      .forEach(([row, ok]) => {
        row.classList.toggle("invalid", !ok);
        if(!ok) valid = false;
      });

    if(!valid) return;
    contactForm.reset();
    showToast(t("form_sent"));
  });

  /* ---------------------------------------------------------
     TOAST
  --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message){
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------------------------------------------------------
     CROSS-TAB SYNC (admin panel updates)
  --------------------------------------------------------- */
  window.addEventListener("storage", (e) => {
    if(e.key === KEY_PRODUCTS){
      products = loadProducts();
      renderProducts();
      renderCart();
    }
  });

  /* ---------------------------------------------------------
     INIT
  --------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();
  applyLanguage();
})();
