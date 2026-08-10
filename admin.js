/* =========================================================
   BARAKA MARKET — admin.js
   Frontend-only demo auth + CRUD backed by localStorage.
   Shares the same "baraka_products" key as the customer site,
   so any change here appears there immediately.
   ========================================================= */
(function(){
  "use strict";

  const KEY_PRODUCTS  = "baraka_products";
  const KEY_ORDERS    = "baraka_orders";
  const KEY_CUSTOMERS = "baraka_customers";
  const KEY_AUTH       = "baraka_admin_auth";

  const DEMO_USER = "admin";
  const DEMO_PASS = "admin123";

  const CATEGORIES = [
    { key:"bakery",      label:"Bakery",     emoji:"🍞" },
    { key:"dairy",       label:"Dairy",      emoji:"🥛" },
    { key:"meat",        label:"Meat",       emoji:"🥩" },
    { key:"fruits",      label:"Fruits",     emoji:"🍎" },
    { key:"vegetables",  label:"Vegetables", emoji:"🥦" },
    { key:"drinks",      label:"Drinks",     emoji:"🥤" },
    { key:"sweets",      label:"Sweets",     emoji:"🍫" },
    { key:"grocery",     label:"Grocery",    emoji:"🍚" },
  ];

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

  /* ---------------------------------------------------------
     STORAGE HELPERS
  --------------------------------------------------------- */
  function loadProducts(){
    try{
      const raw = localStorage.getItem(KEY_PRODUCTS);
      if(raw) return JSON.parse(raw);
    }catch(e){}
    localStorage.setItem(KEY_PRODUCTS, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS.slice();
  }
  function saveProducts(list){ localStorage.setItem(KEY_PRODUCTS, JSON.stringify(list)); }
  function loadOrders(){
    try{ return JSON.parse(localStorage.getItem(KEY_ORDERS)) || []; }catch(e){ return []; }
  }
  function saveOrders(list){ localStorage.setItem(KEY_ORDERS, JSON.stringify(list)); }
  function loadCustomers(){
    try{ return JSON.parse(localStorage.getItem(KEY_CUSTOMERS)) || []; }catch(e){ return []; }
  }
  function saveCustomers(list){ localStorage.setItem(KEY_CUSTOMERS, JSON.stringify(list)); }

  function fmtPrice(n){ return n.toLocaleString("fr-FR").replace(/,/g," ") + " so‘m"; }
  function fmtDate(iso){
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
  }

  let products = loadProducts();
  let productSearch = "";
  let editingProductId = null;
  let deletingProductId = null;

  /* ---------------------------------------------------------
     AUTH
  --------------------------------------------------------- */
  const loginScreen = document.getElementById("loginScreen");
  const adminShell = document.getElementById("adminShell");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");

  function isAuthed(){ return sessionStorage.getItem(KEY_AUTH) === "true"; }

  function showAdmin(){
    loginScreen.hidden = true;
    adminShell.hidden = false;
    refreshAll();
  }
  function showLogin(){
    loginScreen.hidden = false;
    adminShell.hidden = true;
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("li-username").value.trim();
    const pass = document.getElementById("li-password").value;
    if(user === DEMO_USER && pass === DEMO_PASS){
      sessionStorage.setItem(KEY_AUTH, "true");
      loginError.hidden = true;
      loginForm.reset();
      showAdmin();
    }else{
      loginError.hidden = false;
    }
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem(KEY_AUTH);
    showLogin();
  });

  if(isAuthed()){ showAdmin(); } else { showLogin(); }

  /* ---------------------------------------------------------
     SIDEBAR NAVIGATION
  --------------------------------------------------------- */
  const pageTitle = document.getElementById("pageTitle");
  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  const pageTitles = {
    dashboard:"Dashboard", products:"Products", orders:"Orders",
    categories:"Categories", customers:"Customers", settings:"Settings"
  };

  sidebarLinks.forEach(link => {
    link.addEventListener("click", () => {
      const page = link.dataset.page;
      sidebarLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      document.querySelectorAll(".page").forEach(p => p.hidden = true);
      document.getElementById("page-" + page).hidden = false;
      pageTitle.textContent = pageTitles[page];
      closeSidebar();
      if(page === "products") renderProductsTable();
      if(page === "orders") renderOrdersTable();
      if(page === "categories") renderCategories();
      if(page === "customers") renderCustomersTable();
      if(page === "dashboard") renderDashboard();
    });
  });

  const sidebarEl = document.querySelector(".sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    sidebarEl.classList.add("open");
    sidebarOverlay.classList.add("show");
  });
  sidebarOverlay.addEventListener("click", closeSidebar);
  function closeSidebar(){
    sidebarEl.classList.remove("open");
    sidebarOverlay.classList.remove("show");
  }

  /* ---------------------------------------------------------
     DASHBOARD
  --------------------------------------------------------- */
  function renderDashboard(){
    const orders = loadOrders();
    const customers = loadCustomers();
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);

    document.getElementById("statProducts").textContent = products.length;
    document.getElementById("statOrders").textContent = orders.length;
    document.getElementById("statCustomers").textContent = customers.length;
    document.getElementById("statRevenue").textContent = fmtPrice(revenue);

    // sales chart: bucket orders by day of week for the last 7 days
    const days = [];
    const now = new Date();
    for(let i = 6; i >= 0; i--){
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      days.push(d);
    }
    const totals = days.map(d => {
      return orders.filter(o => {
        const od = new Date(o.date);
        return od.toDateString() === d.toDateString();
      }).reduce((sum, o) => sum + o.total, 0);
    });
    const max = Math.max(...totals, 1);
    const chart = document.getElementById("salesChart");
    chart.innerHTML = "";
    days.forEach((d, i) => {
      const col = document.createElement("div");
      col.className = "bar-col";
      const heightPct = Math.max(4, Math.round((totals[i] / max) * 100));
      col.innerHTML = `<div class="bar" style="height:${heightPct}%"></div><span class="bar-label">${d.toLocaleDateString("en-GB",{weekday:"short"})}</span>`;
      chart.appendChild(col);
    });

    // recent orders
    const recentEl = document.getElementById("recentOrders");
    const recent = orders.slice(-5).reverse();
    if(recent.length === 0){
      recentEl.innerHTML = `<p class="table-empty">No orders yet.</p>`;
    }else{
      recentEl.innerHTML = recent.map(o => `
        <div class="recent-order-row">
          <div>
            <div class="roi-name">${o.customer}</div>
            <div class="roi-sub">${o.id} · ${fmtDate(o.date)}</div>
          </div>
          <strong>${fmtPrice(o.total)}</strong>
        </div>
      `).join("");
    }
  }

  /* ---------------------------------------------------------
     PRODUCTS — TABLE + CRUD
  --------------------------------------------------------- */
  const productsTableBody = document.getElementById("productsTableBody");

  function categoryLabel(key){
    const c = CATEGORIES.find(c => c.key === key);
    return c ? c.label : key;
  }

  function renderProductsTable(){
    let list = products.slice();
    if(productSearch.trim()){
      const q = productSearch.trim().toLowerCase();
      list = list.filter(p => p.nameUz.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q));
    }
    productsTableBody.innerHTML = list.map(p => `
      <tr>
        <td><div class="table-emoji">${p.emoji}</div></td>
        <td><strong>${p.nameUz}</strong><br><span style="color:var(--ink-soft);font-size:.78rem;">${p.nameEn}</span></td>
        <td>${categoryLabel(p.category)}</td>
        <td>${fmtPrice(p.price)}</td>
        <td>${p.stock} ${p.unit}</td>
        <td><span class="status-pill status-${p.status === "out" || p.stock <= 0 ? "out" : "active"}">${p.status === "out" || p.stock <= 0 ? "Out of stock" : "Active"}</span></td>
        <td>
          <div class="row-actions">
            <button class="edit-btn" data-id="${p.id}">Edit</button>
            <button class="del-btn" data-id="${p.id}">Delete</button>
          </div>
        </td>
      </tr>
    `).join("");

    productsTableBody.querySelectorAll(".edit-btn").forEach(btn => {
      btn.addEventListener("click", () => openProductModal(Number(btn.dataset.id)));
    });
    productsTableBody.querySelectorAll(".del-btn").forEach(btn => {
      btn.addEventListener("click", () => openConfirmDelete(Number(btn.dataset.id)));
    });
  }

  document.getElementById("productSearch").addEventListener("input", (e) => {
    productSearch = e.target.value;
    renderProductsTable();
  });

  /* Product modal */
  const productModalOverlay = document.getElementById("productModalOverlay");
  const productModalTitle = document.getElementById("productModalTitle");
  const productForm = document.getElementById("productForm");
  const categorySelect = document.getElementById("pf-category");

  categorySelect.innerHTML = CATEGORIES.map(c => `<option value="${c.key}">${c.label}</option>`).join("");

  function openProductModal(id){
    editingProductId = id || null;
    if(id){
      const p = products.find(pr => pr.id === id);
      productModalTitle.textContent = "Edit product";
      document.getElementById("pf-id").value = p.id;
      document.getElementById("pf-nameUz").value = p.nameUz;
      document.getElementById("pf-nameEn").value = p.nameEn;
      document.getElementById("pf-category").value = p.category;
      document.getElementById("pf-price").value = p.price;
      document.getElementById("pf-unit").value = p.unit;
      document.getElementById("pf-stock").value = p.stock;
      document.getElementById("pf-emoji").value = p.emoji;
    }else{
      productModalTitle.textContent = "Add product";
      productForm.reset();
      document.getElementById("pf-id").value = "";
      document.getElementById("pf-emoji").value = "🛒";
    }
    productModalOverlay.classList.add("show");
  }
  function closeProductModal(){ productModalOverlay.classList.remove("show"); }

  document.getElementById("addProductBtn").addEventListener("click", () => openProductModal(null));
  document.getElementById("productModalClose").addEventListener("click", closeProductModal);
  productModalOverlay.addEventListener("click", (e) => { if(e.target === productModalOverlay) closeProductModal(); });

  productForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("pf-id").value;
    const stock = Number(document.getElementById("pf-stock").value);
    const data = {
      nameUz: document.getElementById("pf-nameUz").value.trim(),
      nameEn: document.getElementById("pf-nameEn").value.trim(),
      category: document.getElementById("pf-category").value,
      price: Number(document.getElementById("pf-price").value),
      unit: document.getElementById("pf-unit").value,
      stock: stock,
      emoji: document.getElementById("pf-emoji").value.trim() || "🛒",
      status: stock <= 0 ? "out" : "active",
    };
    if(id){
      const idx = products.findIndex(p => p.id === Number(id));
      if(idx > -1){
        products[idx] = { ...products[idx], ...data };
      }
      showToast("Product updated");
    }else{
      const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
      products.push({ id:newId, rating:4.5, ...data });
      showToast("Product added");
    }
    saveProducts(products);
    closeProductModal();
    renderProductsTable();
    renderDashboard();
  });

  /* Delete confirm modal */
  const confirmOverlay = document.getElementById("confirmOverlay");
  function openConfirmDelete(id){
    deletingProductId = id;
    confirmOverlay.classList.add("show");
  }
  document.getElementById("confirmCancel").addEventListener("click", () => confirmOverlay.classList.remove("show"));
  confirmOverlay.addEventListener("click", (e) => { if(e.target === confirmOverlay) confirmOverlay.classList.remove("show"); });
  document.getElementById("confirmDelete").addEventListener("click", () => {
    products = products.filter(p => p.id !== deletingProductId);
    saveProducts(products);
    confirmOverlay.classList.remove("show");
    renderProductsTable();
    renderDashboard();
    showToast("Product deleted");
  });

  /* ---------------------------------------------------------
     ORDERS
  --------------------------------------------------------- */
  const ORDER_STATUSES = ["new", "preparing", "delivered", "cancelled"];

  function renderOrdersTable(){
    const orders = loadOrders();
    const tbody = document.getElementById("ordersTableBody");
    document.getElementById("ordersEmpty").hidden = orders.length !== 0;
    tbody.innerHTML = orders.slice().reverse().map(o => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.customer}<br><span style="color:var(--ink-soft);font-size:.78rem;">${o.phone}</span></td>
        <td>${o.items.map(i => `${i.name} ×${i.qty}`).join(", ")}</td>
        <td>${fmtPrice(o.total)}</td>
        <td>${fmtDate(o.date)}</td>
        <td>
          <select class="status-select" data-id="${o.id}">
            ${ORDER_STATUSES.map(s => `<option value="${s}" ${s === o.status ? "selected" : ""}>${s.charAt(0).toUpperCase()+s.slice(1)}</option>`).join("")}
          </select>
        </td>
      </tr>
    `).join("");

    tbody.querySelectorAll(".status-select").forEach(sel => {
      sel.addEventListener("change", () => {
        const orders = loadOrders();
        const order = orders.find(o => o.id === sel.dataset.id);
        if(order){
          order.status = sel.value;
          saveOrders(orders);
          showToast(`Order ${order.id} marked ${sel.value}`);
          renderDashboard();
        }
      });
    });
  }

  /* ---------------------------------------------------------
     CATEGORIES (overview, counts)
  --------------------------------------------------------- */
  function renderCategories(){
    const grid = document.getElementById("categoriesGrid");
    grid.innerHTML = CATEGORIES.map(c => {
      const count = products.filter(p => p.category === c.key).length;
      return `
        <div class="cat-card">
          <span class="cat-emoji">${c.emoji}</span>
          <h4>${c.label}</h4>
          <span>${count} products</span>
        </div>
      `;
    }).join("");
  }

  /* ---------------------------------------------------------
     CUSTOMERS
  --------------------------------------------------------- */
  function renderCustomersTable(){
    const customers = loadCustomers();
    const tbody = document.getElementById("customersTableBody");
    document.getElementById("customersEmpty").hidden = customers.length !== 0;
    tbody.innerHTML = customers.slice().reverse().map(c => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.phone}</td>
        <td>${c.orders}</td>
        <td>${fmtPrice(c.spent)}</td>
      </tr>
    `).join("");
  }

  /* ---------------------------------------------------------
     SETTINGS
  --------------------------------------------------------- */
  document.getElementById("resetDataBtn").addEventListener("click", () => {
    if(!confirm("Reset all demo data (products, orders, customers)? This cannot be undone.")) return;
    localStorage.removeItem(KEY_PRODUCTS);
    localStorage.removeItem(KEY_ORDERS);
    localStorage.removeItem(KEY_CUSTOMERS);
    products = loadProducts();
    refreshAll();
    showToast("Demo data reset");
  });

  /* ---------------------------------------------------------
     TOAST
  --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message){
    const toast = document.getElementById("adminToast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  /* ---------------------------------------------------------
     INIT
  --------------------------------------------------------- */
  function refreshAll(){
    products = loadProducts();
    renderDashboard();
    renderProductsTable();
    renderOrdersTable();
    renderCategories();
    renderCustomersTable();
  }
})();
