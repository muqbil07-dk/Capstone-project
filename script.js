// Brand Hub - F1 Merchandise Store
// script.js

// ---- PRODUCT IMAGES (Unsplash free photos) ----
var IMAGES = {
  "T-Shirts": [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&q=80",
    "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80"
  ],
  "Jackets": [
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
    "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=500&q=80",
    "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=500&q=80"
  ],
  "Caps": [
    "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80",
    "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&q=80",
    "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=500&q=80"
  ],
  "Shoes": [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=80",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80"
  ],
  "Hoodies": [
    "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80",
    "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=500&q=80",
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&q=80"
  ],
  "Accessories": [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80",
    "https://images.unsplash.com/photo-1638135751913-c3adac9c1b90?w=500&q=80",
    "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500&q=80"
  ]
};

// ---- ALL 10 F1 TEAMS ----
var TEAMS = [
  { id:"redbull",     name:"Red Bull Racing",    country:"Austria",        emoji:"🐂", color:"#1E41AE", drivers:"Verstappen / Pérez" },
  { id:"mercedes",    name:"Mercedes-AMG",        country:"Germany",        emoji:"⭐", color:"#00D2BE", drivers:"Hamilton / Russell" },
  { id:"ferrari",     name:"Scuderia Ferrari",    country:"Italy",          emoji:"🐎", color:"#DC0000", drivers:"Leclerc / Sainz" },
  { id:"mclaren",     name:"McLaren F1 Team",     country:"United Kingdom", emoji:"🟠", color:"#FF8000", drivers:"Norris / Piastri" },
  { id:"astonmartin", name:"Aston Martin",         country:"United Kingdom", emoji:"💚", color:"#006F62", drivers:"Alonso / Stroll" },
  { id:"alpine",      name:"BWT Alpine",          country:"France",         emoji:"🔵", color:"#0090FF", drivers:"Gasly / Ocon" },
  { id:"williams",    name:"Williams Racing",      country:"United Kingdom", emoji:"🔷", color:"#005AFF", drivers:"Albon / Sargeant" },
  { id:"rb",          name:"Visa Cash App RB",    country:"Italy",          emoji:"🦅", color:"#1434A4", drivers:"Tsunoda / Ricciardo" },
  { id:"sauber",      name:"Kick Sauber",         country:"Switzerland",    emoji:"🟢", color:"#52E252", drivers:"Bottas / Zhou" },
  { id:"haas",        name:"Haas F1 Team",        country:"USA",            emoji:"🦁", color:"#E8002D", drivers:"Magnussen / Hülkenberg" }
];

// ---- PRODUCTS PER TEAM ----
function getProducts(teamId) {
  var team = TEAMS.find(function(t) { return t.id === teamId; });

  function img(cat, i) {
    var arr = IMAGES[cat];
    return arr[i % arr.length];
  }

  return [
    { id:teamId+"-ts1", cat:"T-Shirts",    name:team.name+" 2025 Race T-Shirt",       price:3999,  original:4999,  img:img("T-Shirts",0),    badge:"NEW",        bc:"badge-new"  },
    { id:teamId+"-ts2", cat:"T-Shirts",    name:team.name+" Team Polo Shirt",          price:4499,  original:5299,  img:img("T-Shirts",1),    badge:"BESTSELLER", bc:"badge-best" },
    { id:teamId+"-ts3", cat:"T-Shirts",    name:team.name+" Driver Edition Tee",       price:3499,  original:4299,  img:img("T-Shirts",2),    badge:"",           bc:""           },
    { id:teamId+"-jk1", cat:"Jackets",     name:team.name+" Softshell Jacket",         price:13999, original:16999, img:img("Jackets",0),     badge:"NEW",        bc:"badge-new"  },
    { id:teamId+"-jk2", cat:"Jackets",     name:team.name+" Padded Winter Jacket",     price:17499, original:20999, img:img("Jackets",1),     badge:"",           bc:""           },
    { id:teamId+"-jk3", cat:"Jackets",     name:team.name+" Team Windbreaker",         price:11999, original:14999, img:img("Jackets",2),     badge:"SALE",       bc:"badge-sale" },
    { id:teamId+"-cap1",cat:"Caps",        name:team.name+" Official Team Cap 2025",   price:3299,  original:3999,  img:img("Caps",0),        badge:"NEW",        bc:"badge-new"  },
    { id:teamId+"-cap2",cat:"Caps",        name:team.name+" Snapback Cap",             price:2999,  original:3499,  img:img("Caps",1),        badge:"",           bc:""           },
    { id:teamId+"-sh1", cat:"Shoes",       name:team.name+" Race Edition Trainer",     price:9999,  original:12999, img:img("Shoes",0),       badge:"LIMITED",    bc:"badge-limit"},
    { id:teamId+"-sh2", cat:"Shoes",       name:team.name+" Casual Fan Sneaker",       price:7999,  original:9999,  img:img("Shoes",1),       badge:"",           bc:""           },
    { id:teamId+"-hd1", cat:"Hoodies",     name:team.name+" Classic Pullover Hoodie",  price:7999,  original:9499,  img:img("Hoodies",0),     badge:"",           bc:""           },
    { id:teamId+"-hd2", cat:"Hoodies",     name:team.name+" Zip-Up Hoodie",            price:8999,  original:10999, img:img("Hoodies",1),     badge:"NEW",        bc:"badge-new"  },
    { id:teamId+"-ac1", cat:"Accessories", name:team.name+" Team Backpack",            price:5999,  original:7499,  img:img("Accessories",0), badge:"",           bc:""           },
    { id:teamId+"-ac2", cat:"Accessories", name:team.name+" Stainless Water Bottle",   price:1299,  original:1699,  img:img("Accessories",1), badge:"",           bc:""           },
    { id:teamId+"-ac3", cat:"Accessories", name:team.name+" Keychain Set",             price:699,   original:999,   img:img("Accessories",2), badge:"BUNDLE",     bc:"badge-best" },
    { id:teamId+"-ac4", cat:"Accessories", name:team.name+" Fan Scarf",                price:2499,  original:2999,  img:img("Accessories",3), badge:"",           bc:""           }
  ];
}

// ---- SHIPPING RATES ----
var SHIPPING = {
  IN:    { charge:99,   days:"3–5 business days"   },
  JP:    { charge:799,  days:"7–10 business days"  },
  SG:    { charge:599,  days:"5–8 business days"   },
  AE:    { charge:699,  days:"6–9 business days"   },
  GB:    { charge:1299, days:"8–12 business days"  },
  DE:    { charge:1299, days:"8–12 business days"  },
  FR:    { charge:1299, days:"8–12 business days"  },
  IT:    { charge:1299, days:"8–12 business days"  },
  ES:    { charge:1299, days:"8–12 business days"  },
  AT:    { charge:1299, days:"8–12 business days"  },
  BE:    { charge:1299, days:"8–12 business days"  },
  CH:    { charge:1299, days:"8–12 business days"  },
  NL:    { charge:1299, days:"8–12 business days"  },
  US:    { charge:1499, days:"10–14 business days" },
  CA:    { charge:1499, days:"10–14 business days" },
  MX:    { charge:1499, days:"10–14 business days" },
  BR:    { charge:1699, days:"12–16 business days" },
  AU:    { charge:1199, days:"8–12 business days"  },
  NZ:    { charge:1299, days:"9–13 business days"  },
  ZA:    { charge:1399, days:"10–15 business days" },
  OTHER: { charge:999,  days:"10–18 business days" }
};

// ---- APP STATE ----
var cart = [];
var currentUser = null;
var currentTeam = null;
var currentFilter = "All";
var selectedPayMethod = "card";

// ---- LOADER ----
window.addEventListener("load", function() {
  setTimeout(function() {
    var loader = document.getElementById("loader");
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";
    setTimeout(function() { loader.style.display = "none"; }, 600);
  }, 2200);
});

// ---- AUTH HELPERS ----
function switchTab(tab) {
  var tabs = document.querySelectorAll(".auth-tab");
  tabs[0].classList.toggle("active", tab === "login");
  tabs[1].classList.toggle("active", tab === "signup");
  document.getElementById("loginForm").classList.toggle("active", tab === "login");
  document.getElementById("signupForm").classList.toggle("active", tab === "signup");
}

function showErr(inputId, errId, msg) {
  var e = document.getElementById(errId);
  if (e) { if (msg) e.textContent = msg; e.classList.add("show"); }
  var i = document.getElementById(inputId);
  if (i) i.classList.add("error");
}

function clearErr(inputId, errId) {
  var e = document.getElementById(errId);
  if (e) e.classList.remove("show");
  var i = document.getElementById(inputId);
  if (i) i.classList.remove("error");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- LOGIN ----
function handleLogin() {
  var email = document.getElementById("loginEmail").value.trim();
  var pass  = document.getElementById("loginPass").value;
  var ok = true;
  clearErr("loginEmail","loginEmailErr");
  clearErr("loginPass","loginPassErr");
  if (!email || !isValidEmail(email)) { showErr("loginEmail","loginEmailErr","Please enter a valid email"); ok=false; }
  if (!pass || pass.length < 6)       { showErr("loginPass","loginPassErr","Password must be at least 6 characters"); ok=false; }
  if (!ok) return;
  currentUser = { name: email.split("@")[0], email: email };
  startApp();
}

// ---- SIGNUP ----
function handleSignup() {
  var fn = document.getElementById("signupFname").value.trim();
  var ln = document.getElementById("signupLname").value.trim();
  var em = document.getElementById("signupEmail").value.trim();
  var p1 = document.getElementById("signupPass").value;
  var p2 = document.getElementById("signupPass2").value;
  var ok = true;
  clearErr("signupFname","signupFnameErr"); clearErr("signupLname","signupLnameErr");
  clearErr("signupEmail","signupEmailErr"); clearErr("signupPass","signupPassErr");
  clearErr("signupPass2","signupPass2Err");
  if (!fn) { showErr("signupFname","signupFnameErr","First name is required"); ok=false; }
  if (!ln) { showErr("signupLname","signupLnameErr","Last name is required");  ok=false; }
  if (!em || !isValidEmail(em)) { showErr("signupEmail","signupEmailErr","Please enter a valid email"); ok=false; }
  if (!p1 || p1.length < 6)    { showErr("signupPass","signupPassErr","Password must be at least 6 characters"); ok=false; }
  if (p1 !== p2)               { showErr("signupPass2","signupPass2Err","Passwords do not match"); ok=false; }
  if (!ok) return;
  currentUser = { name: fn + " " + ln, email: em };
  startApp();
}

// ---- START APP ----
function startApp() {
  document.getElementById("auth-page").style.display = "none";
  document.getElementById("main-app").style.display  = "block";
  var name = currentUser.name.toUpperCase();
  if (name.length > 12) name = name.slice(0,12) + "…";
  document.getElementById("navUser").textContent = name;
  buildTeamsGrid();
  initScrollReveal();
  showToast("Welcome! 🏎️", "Hello " + currentUser.name + "! Shop the 2025 season merch.", "success");
}

// ---- LOGOUT ----
function handleLogout() {
  currentUser = null;
  cart = [];
  updateCartBadge();
  document.getElementById("main-app").style.display  = "none";
  document.getElementById("auth-page").style.display  = "flex";
  closeMobileNav();
}

// ---- PAGE NAVIGATION ----
function showHomePage() {
  document.getElementById("home-page").style.display     = "block";
  document.getElementById("products-page").style.display = "none";
  window.scrollTo({ top:0, behavior:"smooth" });
}

function showProductsPage() {
  document.getElementById("home-page").style.display     = "none";
  document.getElementById("products-page").style.display = "block";
  window.scrollTo({ top:0, behavior:"smooth" });
}

function scrollToTeams() {
  var el = document.getElementById("teams-section");
  if (el) el.scrollIntoView({ behavior:"smooth" });
}

function toggleMobileNav() {
  document.getElementById("mobileNav").classList.toggle("open");
}

function closeMobileNav() {
  document.getElementById("mobileNav").classList.remove("open");
}

// ---- BUILD TEAMS GRID ----
function buildTeamsGrid() {
  var html = "";
  for (var i = 0; i < TEAMS.length; i++) {
    var t = TEAMS[i];
    html += '<div class="team-card reveal" style="--team-color:' + t.color + '" onclick="openTeam(\'' + t.id + '\')">'
          + '<div class="team-logo">' + t.emoji + '</div>'
          + '<div class="team-name">' + t.name + '</div>'
          + '<div class="team-country">' + t.country + '</div>'
          + '<div class="team-drivers">' + t.drivers + '</div>'
          + '<div class="team-arrow">SHOP NOW →</div>'
          + '</div>';
  }
  document.getElementById("teamsGrid").innerHTML = html;
  initScrollReveal();
}

// ---- OPEN TEAM PAGE ----
function openTeam(teamId) {
  currentTeam   = TEAMS.find(function(t) { return t.id === teamId; });
  currentFilter = "All";
  document.documentElement.style.setProperty("--team-color", currentTeam.color);

  document.getElementById("teamHeaderInfo").innerHTML =
    '<div class="team-header-logo">' + currentTeam.emoji + '</div>'
  + '<div><div class="team-header-name"><span>' + currentTeam.name + '</span> COLLECTION</div>'
  + '<div class="team-header-sub">' + currentTeam.drivers + ' · ' + currentTeam.country + '</div></div>';

  var cats = ["All","T-Shirts","Jackets","Caps","Shoes","Hoodies","Accessories"];
  var fb = "";
  for (var i = 0; i < cats.length; i++) {
    fb += '<button class="filter-btn' + (cats[i]==="All"?" active":"") + '" onclick="filterProducts(\'' + cats[i] + '\',this)">' + cats[i] + '</button>';
  }
  document.getElementById("filterBar").innerHTML = fb;

  renderProducts();
  showProductsPage();
}

// ---- FILTER PRODUCTS ----
function filterProducts(cat, btn) {
  currentFilter = cat;
  var btns = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("active");
  btn.classList.add("active");
  renderProducts();
}

// ---- RENDER PRODUCTS ----
function renderProducts() {
  var all = getProducts(currentTeam.id);
  var list = currentFilter === "All" ? all : all.filter(function(p) { return p.cat === currentFilter; });
  var html = "";
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    var save = p.original - p.price;
    var badgeHtml = p.badge ? '<div class="product-badge ' + p.bc + '">' + p.badge + '</div>' : "";
    html +=
      '<div class="product-card">'
    + '<div class="product-img-wrap">'
    + '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" />'
    + '<div class="product-img-overlay"></div>'
    + badgeHtml
    + '</div>'
    + '<div class="product-info">'
    + '<div class="product-category">' + p.cat + '</div>'
    + '<div class="product-name">' + p.name + '</div>'
    + '<div class="product-price">₹' + p.price.toLocaleString("en-IN")
    + '<span class="price-original">₹' + p.original.toLocaleString("en-IN") + '</span>'
    + '<span class="price-save">Save ₹' + save.toLocaleString("en-IN") + '</span></div>'
    + '<div class="product-btns">'
    + '<button class="btn-cart" onclick="addToCart(\'' + p.id + '\')">+ ADD TO CART</button>'
    + '<button class="btn-buy" onclick="buyNow(\'' + p.id + '\')">BUY NOW</button>'
    + '</div></div></div>';
  }
  document.getElementById("productsGrid").innerHTML = html;
}

// ---- CART FUNCTIONS ----
function findProduct(id) {
  var tid = id.split("-")[0];
  return getProducts(tid).find(function(p) { return p.id === id; });
}

function addToCart(productId) {
  var p = findProduct(productId);
  if (!p) return;
  var team = TEAMS.find(function(t) { return t.id === productId.split("-")[0]; });
  var existing = cart.find(function(i) { return i.id === productId; });
  if (existing) { existing.qty++; }
  else { cart.push({ id:p.id, name:p.name, cat:p.cat, price:p.price, img:p.img, qty:1, teamName:team.name, teamEmoji:team.emoji }); }
  updateCartBadge();
  renderCart();
  showToast("Added to Cart! 🛒", p.name, "success");
}

function buyNow(productId) {
  addToCart(productId);
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(function(i) { return i.id !== productId; });
  updateCartBadge();
  renderCart();
}

function changeQty(productId, delta) {
  var item = cart.find(function(i) { return i.id === productId; });
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  var total = cart.reduce(function(s,i) { return s+i.qty; }, 0);
  document.getElementById("cartCount").textContent = total;
}

function renderCart() {
  var container = document.getElementById("cartItems");
  var summary   = document.getElementById("cartSummary");
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🏎️</div><p>Your cart is empty. Start shopping F1 merch!</p></div>';
    summary.style.display = "none";
    return;
  }
  var html = "";
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    html +=
      '<div class="cart-item">'
    + '<div class="cart-item-img"><img src="' + item.img + '" alt="' + item.name + '" /></div>'
    + '<div class="cart-item-info">'
    + '<div class="cart-item-name">' + item.name + '</div>'
    + '<div class="cart-item-team">' + item.teamEmoji + ' ' + item.teamName + '</div>'
    + '<div class="cart-item-controls">'
    + '<button class="qty-btn" onclick="changeQty(\'' + item.id + '\',-1)">−</button>'
    + '<span class="qty-num">' + item.qty + '</span>'
    + '<button class="qty-btn" onclick="changeQty(\'' + item.id + '\',1)">+</button>'
    + '<span class="cart-item-price">₹' + (item.price*item.qty).toLocaleString("en-IN") + '</span>'
    + '<button class="remove-btn" onclick="removeFromCart(\'' + item.id + '\')">🗑️</button>'
    + '</div></div></div>';
  }
  container.innerHTML = html;
  var subtotal = cart.reduce(function(s,i) { return s+i.price*i.qty; }, 0);
  document.getElementById("cartSubtotal").textContent = "₹" + subtotal.toLocaleString("en-IN");
  document.getElementById("cartShipping").textContent = "Calculated at checkout";
  document.getElementById("cartTotal").textContent    = "₹" + subtotal.toLocaleString("en-IN");
  summary.style.display = "block";
}

function openCart()  { renderCart(); document.getElementById("cartOverlay").classList.add("open"); document.getElementById("cartSidebar").classList.add("open"); }
function closeCart() { document.getElementById("cartOverlay").classList.remove("open"); document.getElementById("cartSidebar").classList.remove("open"); }

// ---- CHECKOUT ----
function openCheckout() {
  closeCart();
  if (currentUser && currentUser.email) document.getElementById("cemail").value = currentUser.email;
  document.getElementById("checkoutModal").classList.add("open");
}
function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
}

function goToPayment() {
  var ok = true;
  var fields = [
    ["fname","fnameErr","First name is required"],
    ["lname","lnameErr","Last name is required"],
    ["cemail","cemailErr","Valid email is required"],
    ["phone","phoneErr","Phone number is required"],
    ["street","streetErr","Street address is required"],
    ["city","cityErr","City is required"],
    ["zip","zipErr","ZIP / Pincode is required"]
  ];
  for (var i = 0; i < fields.length; i++) {
    clearErr(fields[i][0], fields[i][1]);
    if (!document.getElementById(fields[i][0]).value.trim()) {
      showErr(fields[i][0], fields[i][1], fields[i][2]); ok=false;
    }
  }
  var email = document.getElementById("cemail").value.trim();
  if (email && !isValidEmail(email)) { showErr("cemail","cemailErr","Enter a valid email"); ok=false; }
  clearErr("country","countryErr");
  if (!document.getElementById("country").value) { showErr("country","countryErr","Please select your country"); ok=false; }
  if (!ok) return;
  document.getElementById("checkStep1").classList.remove("active");
  document.getElementById("checkStep2").classList.add("active");
  document.getElementById("step1ind").classList.remove("active");
  document.getElementById("step1ind").classList.add("done");
  document.getElementById("step2ind").classList.add("active");
}

function goBackToAddress() {
  document.getElementById("checkStep2").classList.remove("active");
  document.getElementById("checkStep1").classList.add("active");
  document.getElementById("step2ind").classList.remove("active");
  document.getElementById("step1ind").classList.remove("done");
  document.getElementById("step1ind").classList.add("active");
}

function updateShipping() {
  var country = document.getElementById("country").value;
  var info = SHIPPING[country];
  if (info) {
    document.getElementById("courierInfo").style.display = "flex";
    document.getElementById("deliveryTime").textContent  = info.days;
    document.getElementById("courierCharge").textContent = "₹" + info.charge.toLocaleString("en-IN");
    var subtotal = cart.reduce(function(s,i) { return s+i.price*i.qty; }, 0);
    document.getElementById("cartShipping").textContent = "₹" + info.charge.toLocaleString("en-IN");
    document.getElementById("cartTotal").textContent    = "₹" + (subtotal+info.charge).toLocaleString("en-IN");
  }
}

function selectPay(method) {
  selectedPayMethod = method;
  var methods = ["card","upi","wallet","cod"];
  for (var i = 0; i < methods.length; i++) {
    document.getElementById("pay-"+methods[i]).classList.toggle("selected", methods[i]===method);
    document.getElementById("fields-"+methods[i]).style.display = methods[i]===method ? "block" : "none";
  }
}

function formatCard(input) {
  var val = input.value.replace(/\D/g,"").slice(0,16);
  input.value = val.replace(/(.{4})/g,"$1 ").trim();
  var display = val.padEnd(16,"•").replace(/(.{4})/g,"$1 ").trim();
  document.getElementById("cardDisplay").textContent = display;
}

function formatExpiry(input) {
  var val = input.value.replace(/\D/g,"");
  if (val.length >= 2) val = val.slice(0,2)+"/"+val.slice(2,4);
  input.value = val;
  document.getElementById("cardExpDisplay").textContent = val || "MM/YY";
}

function placeOrder() {
  var ok = true;
  if (selectedPayMethod === "card") {
    var num = document.getElementById("cardNum").value.replace(/\s/g,"");
    var name = document.getElementById("cardName").value.trim();
    var exp  = document.getElementById("cardExp").value;
    var cvv  = document.getElementById("cardCvv").value;
    clearErr("cardNum","cardNumErr"); clearErr("cardName","cardNameErr");
    clearErr("cardExp","cardExpErr"); clearErr("cardCvv","cardCvvErr");
    if (num.length !== 16 || isNaN(num))             { showErr("cardNum","cardNumErr","Enter a valid 16-digit card number"); ok=false; }
    if (!name)                                        { showErr("cardName","cardNameErr","Enter cardholder name"); ok=false; }
    if (!/^\d{2}\/\d{2}$/.test(exp))                 { showErr("cardExp","cardExpErr","Enter valid expiry (MM/YY)"); ok=false; }
    if (!cvv || cvv.length < 3)                      { showErr("cardCvv","cardCvvErr","Enter valid CVV"); ok=false; }
  } else if (selectedPayMethod === "upi") {
    var upi = document.getElementById("upiId").value.trim();
    clearErr("upiId","upiErr");
    if (!upi || !upi.includes("@")) { showErr("upiId","upiErr","Enter a valid UPI ID (e.g. name@bank)"); ok=false; }
  } else if (selectedPayMethod === "wallet") {
    var wp = document.getElementById("walletPhone").value.trim();
    clearErr("walletPhone","walletErr");
    if (!wp || wp.replace(/\D/g,"").length < 10) { showErr("walletPhone","walletErr","Enter your registered mobile number"); ok=false; }
  }
  if (!ok) return;

  var orderId = "BH-" + Math.floor(100000 + Math.random()*900000);
  var country  = document.getElementById("country").value;
  var shipping = SHIPPING[country] || SHIPPING["OTHER"];
  var subtotal = cart.reduce(function(s,i) { return s+i.price*i.qty; }, 0);
  var total    = subtotal + shipping.charge;
  var fname    = document.getElementById("fname").value;
  var lname    = document.getElementById("lname").value;
  var city     = document.getElementById("city").value;
  var countryLabel = document.querySelector("#country option:checked").textContent;
  var totalItems   = cart.reduce(function(s,i) { return s+i.qty; }, 0);
  var payLabels    = { card:"Credit / Debit Card", upi:"UPI", wallet:"Wallet", cod:"Cash on Delivery" };

  document.getElementById("orderIdDisplay").textContent = orderId;
  document.getElementById("orderDetailsBox").innerHTML =
    orow("Customer",     fname+" "+lname)
  + orow("Delivery to",  city+", "+countryLabel)
  + orow("Items",        totalItems+" item(s)")
  + orow("Payment",      payLabels[selectedPayMethod])
  + orow("Courier",      "₹"+shipping.charge.toLocaleString("en-IN"))
  + orow("Est. Delivery","<span style='color:#ffd700'>"+shipping.days+"</span>")
  + '<div class="order-detail-row"><span>Total Paid</span><span style="color:#ffd700">₹'+total.toLocaleString("en-IN")+'</span></div>';

  document.getElementById("checkStep2").classList.remove("active");
  document.getElementById("checkStep3").classList.add("active");
  document.getElementById("step2ind").classList.remove("active");
  document.getElementById("step2ind").classList.add("done");
  document.getElementById("step3ind").classList.add("active");
  cart = [];
  updateCartBadge();
}

function orow(label, val) {
  return '<div class="order-detail-row"><span style="color:#888">'+label+'</span><span>'+val+'</span></div>';
}

function finishOrder() {
  closeCheckout();
  ["checkStep1","checkStep2","checkStep3"].forEach(function(id,i) {
    document.getElementById(id).classList.toggle("active", i===0);
  });
  ["step1ind","step2ind","step3ind"].forEach(function(id,i) {
    var el = document.getElementById(id);
    el.classList.remove("active","done");
    if (i===0) el.classList.add("active");
  });
  selectPay("card");
  document.getElementById("country").value = "";
  document.getElementById("courierInfo").style.display = "none";
  showHomePage();
  showToast("Order Confirmed! 🏁", "Your F1 merch is zooming to you!", "success");
}

// ---- TOAST NOTIFICATIONS ----
function showToast(title, msg, type) {
  var container = document.getElementById("toastContainer");
  var el = document.createElement("div");
  el.className = "toast " + (type || "");
  el.innerHTML = '<div class="toast-title">'+title+'</div><div class="toast-msg">'+msg+'</div>';
  container.appendChild(el);
  setTimeout(function() {
    el.style.transition = "all 0.3s ease";
    el.style.opacity    = "0";
    el.style.transform  = "translateX(110px)";
    setTimeout(function() { el.remove(); }, 300);
  }, 3200);
}

// ---- SCROLL REVEAL ----
function initScrollReveal() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(function(el) { observer.observe(el); });
}

// ---- CLOSE MODAL ON BACKDROP CLICK ----
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("checkoutModal").addEventListener("click", function(e) {
    if (e.target === this) closeCheckout();
  });
  initScrollReveal();
});
