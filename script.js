/* ==========================================================
   НАСТРОЙКИ — поменяйте под свой ресторан
   ========================================================== */
const CONFIG = {
  // Номер WhatsApp в международном формате БЕЗ "+", пробелов и скобок.
  whatsappPhone: "996880886600",

  // Приветственное сообщение для кнопок "Написать в WhatsApp" (без заказа)
  greetingMessage: "Здравствуйте! Хочу сделать заказ в TomYam Rolls 🌶️",

  restaurantName: "TomYam Rolls",
  currency: "сом",
  freeDeliveryFrom: 1500,
  freeDeliveryRadiusKm: 3,

  // Сколько акционных позиций (сверху вниз из раздела «Акция») показывать слайдами после главного
  heroPromoSlides: 2,

  // Меню берётся из Google Таблицы (должна быть открыта "всем, у кого есть ссылка — просмотр").
  // Если таблица недоступна или пуста — показывается резервное меню, записанное ниже в этом файле.
  sheetId: "1Y1r7kpHUxJvgKPjywRd2ulZYKN3GdleEk8A_M2QnPE0",
  sheetName: "Меню"
};

/* ==========================================================
   МЕНЮ — данные блюд
   Фото: положите файл images/{id}.jpg (например images/rl3.jpg) —
   он подставится в карточку автоматически. Пока файла нет,
   вместо фото показывается аккуратная заглушка.
   ========================================================== */
let MENU = [
  {
    cat: "starters", catLabel: "Закуски", glyph: "🍤",
    items: [
      { id: "ap1", name: "Хрустящие креветки", desc: "Креветки в кляре карри, панировочные сухари, соус унаги и соус спайси", weight: "185 г", price: 450 },
      { id: "ap2", name: "Картофель фри", desc: "Подаётся с сырным соусом", weight: "150 г + соус 30 г", price: 150 }
    ]
  },
  {
    cat: "rolls", catLabel: "Роллы", glyph: "🍣",
    items: [
      { id: "rl2", name: "Ролл с сёмгой и угрём", desc: "Сёмга, угорь, творожный сыр, огурец, авокадо, соус унаги, кунжут", weight: "270 г / 8 шт", price: 720 },
      { id: "rl3", name: "Ролл «Филадельфия»", desc: "Лосось, творожный сыр, огурец, авокадо, кунжут", weight: "270 г / 8 шт", price: 695 },
      { id: "rl4", name: "Ролл «Калифорния»", desc: "Крабовые палочки, творожный сыр, огурец, авокадо, икра тобико", weight: "260 г / 8 шт", price: 570 },
      { id: "rl5", name: "Ролл «Классический»", desc: "Лосось, сурими, огурец, авокадо, творожный сыр, сыр чеддер, икра тобико, соусы ореховый и унаги, кунжут", weight: "270 г / 8 шт", price: 695 },
      { id: "rl6", name: "Филадельфия классический", desc: "Творожный сыр, огурец, лосось", weight: "250 г", price: 595 },
      { id: "rl7", name: "Ролл с креветкой", desc: "Креветка, соус спайси, икра тобико, авокадо, стружка бонито", weight: "250 г", price: 537 },
      { id: "rl8", name: "Манго эби темпура", desc: "Творожный сыр, манго, креветка темпура, опалённый лосось, соус унаги, кунжут белый", weight: "270 г", price: 718 },
      { id: "rl9", name: "Манго ролл", desc: "Сыр, манго свежий; пюре манго подаётся отдельно, 30 г", weight: "230 г", price: 387 },
      { id: "rl10", name: "Филадельфия с тунцом", desc: "Нори, рис, творожный сыр, огурец, тунец, лосось", weight: "325 г", price: 870 }
    ]
  },
  {
    cat: "tempura", catLabel: "Темпура-роллы", glyph: "🔥",
    items: [
      { id: "tp1", name: "Темпура с сурими", desc: "Сурими в хрустящей панировке, огурец, творожный сыр, икра тобико, соусы спайси и унаги", weight: "280 г / 8 шт", price: 575 },
      { id: "tp2", name: "Темпура с лососем", desc: "Лосось в хрустящей панировке, огурец, творожный сыр, икра тобико, соусы спайси и унаги", weight: "280 г / 8 шт", price: 580 },
      { id: "tp3", name: "Темпура с угрём", desc: "Угорь в хрустящей панировке, огурец, творожный сыр, икра тобико, соусы спайси и унаги", weight: "280 г / 8 шт", price: 593 },
      { id: "tp4", name: "Темпура с курицей", desc: "Курица в хрустящей панировке, творожный сыр, огурец, икра тобико, соус унаги", weight: "280 г / 8 шт", price: 550 },
      { id: "tp5", name: "Темпура с креветкой", desc: "Нори, рис, творожный сыр, икра тобико, авокадо, креветка, соус унаги", weight: "308 г", price: 640 }
    ]
  },
  {
    cat: "baked", catLabel: "Запечённые роллы", glyph: "🧀",
    items: [
      { id: "bk1", name: "Запечённый с лососем", desc: "Лосось, творожный сыр, огурец, сурими, икра тобико, зелёный лук, сыр гауда, сырный соус, соус унаги, кунжут белый", weight: "300 г / 8 шт", price: 686 },
      { id: "bk2", name: "Запечённый с курицей", desc: "Курица, творожный сыр, огурец, сурими, икра тобико, зелёный лук, сыр гауда, сырный соус, соус унаги, кунжут белый", weight: "300 г / 8 шт", price: 642 }
    ]
  },
  {
    cat: "hotdogs", catLabel: "Хот-доги", glyph: "🌭",
    items: [
      { id: "hd1", name: "Хот-дог с курицей", desc: "Творожный сыр, икра тобико, манго свежий, помидор, зелёный лук, курица, сырный соус, сыр гауда, соус спайс; соус унаги подаётся отдельно, 30 г", weight: "270 г", price: 667 },
      { id: "hd2", name: "Хот-дог с лососем", desc: "Творожный сыр, икра тобико, манго свежий, помидор, зелёный лук, лосось, сырный соус, сыр гауда, соус спайс; соус унаги подаётся отдельно, 30 г", weight: "270 г", price: 698 }
    ]
  },
  {
    cat: "maki", catLabel: "Маки", glyph: "🍙",
    items: [
      { id: "mk1", name: "Маки с лососем", desc: "Рис, нори, лосось", weight: "110 г", price: 300 },
      { id: "mk2", name: "Маки с чукой", desc: "Рис, нори, салат чука", weight: "110 г", price: 190 },
      { id: "mk3", name: "Маки с сурими", desc: "Рис, нори, сурими", weight: "110 г", price: 220 },
      { id: "mk4", name: "Маки с угрём", desc: "Рис, нори, угорь, соус унаги, кунжут", weight: "110 г", price: 340 },
      { id: "mk5", name: "Маки с огурцом", desc: "Рис, нори, свежий огурец, кунжут", weight: "110 г", price: 180 }
    ]
  },
  {
    cat: "sushi", catLabel: "Суши и гункан", glyph: "🍱",
    items: [
      { id: "su1", name: "Суши с лососем", desc: "Рис для суши, нори, лосось", weight: "40 г", price: 170 },
      { id: "su2", name: "Суши с угрём", desc: "Рис для суши, нори, угорь, соус унаги, кунжут", weight: "40 г", price: 190 },
      { id: "su3", name: "Гункан с лососем", desc: "Рис, нори, лосось, соус спайси", weight: "45 г", price: 180 },
      { id: "su4", name: "Гункан с чукой", desc: "Рис, нори, салат чука, ореховый соус", weight: "45 г", price: 110 }
    ]
  },
  {
    cat: "soups", catLabel: "Супы", glyph: "🍲",
    items: [
      { id: "sp1", name: "Суп «Том Ям»", desc: "Бульон на лемонграссе, лаймовых листьях и галанганe, креветки, мидии, грибы, томаты черри, кинза; с рисом, чили и лаймом", weight: "655 г (суп 500 г + рис 140 г + чили 5 г + лайм 10 г)", price: 695 },
      { id: "sp2", name: "Суп «Том Ям» с лососем", desc: "Бульон на лемонграссе, лаймовых листьях и галанганe, лосось, креветки, мидии, кальмар, грибы, томаты черри, кинза; с рисом, чили и лаймом", weight: "715 г (суп 500 г + рис 140 г + чили 5 г + лайм 10 г)", price: 770 },
      { id: "sp3", name: "Суп «Том Ям» с курицей", desc: "Кокосовый бульон на лемонграссе, лаймовых листьях и галанганe, курица, грибы, томаты черри, кинза; с рисом, чили и лаймом", weight: "655 г (суп 500 г + рис 140 г + чили 5 г + лайм 10 г)", price: 645 },
      { id: "sp4", name: "Фо бо", desc: "Традиционный вьетнамский суп на насыщенном говяжьем бульоне с ароматными пряностями, нежной говядиной и рисовой лапшой. Подаётся со свежей зеленью, мятой, лаймом и перцем чили.", weight: "800 г", price: 550, oldPrice: 690, promo: true }
    ]
  },
  {
    cat: "salads", catLabel: "Салаты", glyph: "🥗",
    items: [
      { id: "sl1", name: "Чука салат", desc: "Маринованные водоросли чука, ореховый соус, лимон", weight: "200 г", price: 240 }
    ]
  },
  {
    cat: "sets", catLabel: "Сеты", glyph: "🎉",
    items: [
      { id: "se1", name: "Сет «Классика»", desc: "Калифорния, Филадельфия, маки с огурцом, маки с лососем + Coca-Cola", weight: "750 г", price: 1795 },
      { id: "se2", name: "«Любимый сет»", desc: "Запечённый с лососем, темпура с курицей, маки с огурцом, маки с лососем + Coca-Cola", weight: "805 г", price: 1766 },
      { id: "se3", name: "Сет «Баланс Вкуса»", desc: "Запечённый с курицей, ролл «Классический», суши с лососем, гункан с чукой, суши с угрём, гункан с лососем + Coca-Cola", weight: "760 г", price: 2037 },
      { id: "se5", name: "Сет «Вкусняшка»", desc: "Запечённый с курицей, Филадельфия, ролл «Классический» + Coca-Cola", weight: "860 г", price: 2082 },
      { id: "se6", name: "Сет с манго", desc: "Манго ролл, Манго эби темпура, ролл с креветкой + Coca-Cola", weight: "750 г", price: 1742 }
    ]
  },
  {
    cat: "combos", catLabel: "Комбо", glyph: "🍱",
    items: [
      { id: "cm1", name: "Комбо №1", desc: "Хот-дог с лососем (соус унаги), темпура с креветкой, фри, кетчуп + Coca-Cola 1 л", weight: "833 г", price: 1379.7, oldPrice: 1533, promo: true, badge: "Скидка −10%" },
      { id: "cm2", name: "Комбо №2", desc: "Темпура с креветкой, Филадельфия с огурцом, фри, кетчуп + Coca-Cola 1 л", weight: "813 г", price: 1377, oldPrice: 1530, promo: true, badge: "Скидка −10%" },
      { id: "cm3", name: "Комбо №3", desc: "Запечённый с курицей, темпура с креветкой, фри, кетчуп + Coca-Cola 1 л", weight: "818 г", price: 1288.8, oldPrice: 1432, promo: true, badge: "Скидка −10%" },
      { id: "cm4", name: "Комбо №4", desc: "Филадельфия с огурцом, хрустящие креветки, фри, кетчуп, соус спайси + Coca-Cola 1 л", weight: "700 г", price: 1224, oldPrice: 1360, promo: true, badge: "Скидка −10%" },
      { id: "cm5", name: "Комбо №5", desc: "Филадельфия с огурцом, запечённый с курицей, фри, кетчуп + Coca-Cola 1 л", weight: "805 г", price: 1396.8, oldPrice: 1552, promo: true, badge: "Скидка −10%" },
      { id: "cm6", name: "Комбо №6", desc: "Запечённый с лососем, темпура с сурими, темпура с креветкой, фри, кетчуп + Coca-Cola 1 л", weight: "1216 г", price: 1904.4, oldPrice: 2116, promo: true, badge: "Скидка −10%" }
    ]
  },
  {
    cat: "lunch", catLabel: "Ланч", glyph: "🍜",
    items: [
      { id: "ln1", name: "Ланч", desc: "Сытный набор с разнообразными вкусами: лапша с курицей и овощами в ароматном соусе, хрустящий картофель фри, роллы с крабовым наполнителем, классические роллы с огурцом и свежий салат из огурца с кунжутом, имбирь, васаби, соевый соус", weight: "600 г", price: 380 },
      { id: "ln2", name: "Удон с курицей", desc: "Пшеничная лапша с нежными кусочками курицы и овощами, обжаренная в ароматном соусе. Подаётся с кунжутом, зелёным луком и свежей кинзой.", weight: "370 г", price: 360 },
      { id: "ln3", name: "Удон с говядиной", desc: "Пшеничная лапша с сочными кусочками говядины и овощами, обжаренная в ароматном соусе. Подаётся с кунжутом, зелёным луком и свежей кинзой.", weight: "370 г", price: 390 }
    ]
  },
  {
    cat: "drinks", catLabel: "Напитки", glyph: "🥤",
    items: [
      { id: "dr1", name: "Coca-Cola", desc: "", weight: "1 л", price: 130 },
      { id: "dr2", name: "Fuse Tea ромашка", desc: "", weight: "1 л", price: 130 },
      { id: "dr3", name: "Fuse Tea персик", desc: "", weight: "1 л", price: 130 }
    ]
  }
];

/* ==========================================================
   ДОПОЛНИТЕЛЬНО — соусы и добавки.
   Показываются отдельной секцией внизу страницы (не в основных
   вкладках меню), так как часто уже входят в состав роллов и
   сетов — здесь их можно заказать дополнительно при желании.
   ========================================================== */
let EXTRAS = {
  cat: "extras", catLabel: "Дополнительно", glyph: "🧂",
  items: [
    { id: "sc1", name: "Соевый соус п/ф", desc: "", weight: "30 г", price: 40, compact: true },
    { id: "sc2", name: "Ореховый соус", desc: "", weight: "30 г", price: 40, compact: true },
    { id: "sc5", name: "Спайс соус", desc: "", weight: "30 г", price: 45, compact: true },
    { id: "sc3", name: "Имбирь маринованный", desc: "", weight: "30 г", price: 40, compact: true },
    { id: "sc4", name: "Васаби", desc: "", weight: "30 г", price: 30, compact: true }
  ]
};

/* ==========================================================
   АКЦИЯ — выгодное комбо, показывается на видном месте
   отдельным блоком сразу под главным экраном.
   ========================================================== */
let PROMO = {
  cat: "promo", catLabel: "Акция", glyph: "🔥",
  items: [
    { id: "cb1", name: "Выгодное комбо", desc: "Суп «Том Ям» с курицей + Хот-дог с лососем + Coca-Cola", weight: "655 г + 270 г", price: 995, promo: true },
    { id: "pr1", name: "Хот-дог с курицей", desc: "Скидка 20% на хот-доги! Творожный сыр, икра тобико, манго свежий, помидор, зелёный лук, курица, сырный соус, сыр гауда, соус спайс; соус унаги подаётся отдельно, 30 г", weight: "270 г", price: 533.60, oldPrice: 667, promo: true, photoId: "hd1" },
    { id: "pr2", name: "Хот-дог с лососем", desc: "Скидка 20% на хот-доги! Творожный сыр, икра тобико, манго свежий, помидор, зелёный лук, лосось, сырный соус, сыр гауда, соус спайс; соус унаги подаётся отдельно, 30 г", weight: "270 г", price: 558.40, oldPrice: 698, promo: true, photoId: "hd2" },
    { id: "pr3", name: "Фо бо", desc: "Скидка 20%! Традиционный вьетнамский суп на насыщенном говяжьем бульоне с ароматными пряностями, нежной говядиной и рисовой лапшой. Подаётся со свежей зеленью, мятой, лаймом и перцем чили.", weight: "800 г", price: 550, oldPrice: 690, promo: true, photoId: "sp4" }
  ]
};

const BUILTIN_DATA = { MENU, EXTRAS, PROMO }; // резервное меню

/* ==========================================================
   Состояние корзины (сохраняется в localStorage)
   ========================================================== */
let cart = {};
try {
  cart = JSON.parse(localStorage.getItem("tomyam-cart")) || {};
} catch (e) {
  cart = {};
}

function saveCart() {
  localStorage.setItem("tomyam-cart", JSON.stringify(cart));
}

function findItem(id) {
  for (const group of MENU) {
    const found = group.items.find(i => i.id === id);
    if (found) return found;
  }
  const extra = EXTRAS.items.find(i => i.id === id);
  if (extra) return extra;
  return PROMO.items.find(i => i.id === id) || null;
}

function cartCount() {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function cartTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = findItem(id);
    return sum + (item ? item.price * qty : 0);
  }, 0);
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  if (!cart[id]) return;
  cart[id] -= 1;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  updateCartUI();
}

function deleteFromCart(id) {
  delete cart[id];
  saveCart();
  updateCartUI();
}

function clearCart() {
  if (Object.keys(cart).length === 0) return;
  if (!confirm("Очистить корзину? Все добавленные блюда будут удалены.")) return;
  cart = {};
  saveCart();
  updateCartUI();
}

/* ==========================================================
   Рендер меню
   ========================================================== */
const catTabsEl = document.getElementById("catTabs");
const menuGridEl = document.getElementById("menuGrid");
const extrasGridEl = document.getElementById("extrasGrid");
const promoGridEl = document.getElementById("promoGrid");
let activeCat = "all";

function buildTabs() {
  const tabs = [{ cat: "all", catLabel: "Всё меню" }, ...MENU];
  catTabsEl.innerHTML = tabs.map(t =>
    `<button class="cat-tab ${t.cat === activeCat ? "active" : ""}" data-cat="${t.cat}">${t.catLabel}</button>`
  ).join("");

  catTabsEl.querySelectorAll(".cat-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      buildTabs();
      buildGrid();
    });
  });
}

function moneyFmt(n) {
  const opts = Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  return n.toLocaleString("ru-RU", opts) + " " + CONFIG.currency;
}

function renderDishCardHTML(item, glyph) {
  const qty = cart[item.id] || 0;
  const photoId = item.photoId || item.id;

  if (item.compact) {
    return `
      <article class="dish-card dish-card--compact" data-id="${item.id}">
        <div class="dish-photo dish-photo--compact photo-slot" data-photo-base="images/${photoId}">
          <span class="photo-fallback">images/${photoId}.*</span>
          <span class="dish-photo-badge">${glyph}</span>
        </div>
        <div class="dish-body dish-body--compact">
          ${item.optional ? `<span class="dish-compact-tag">По желанию</span>` : ""}
          <div class="dish-top">
            <p class="dish-name">${item.name}</p>
            <span class="dish-price">${moneyFmt(item.price)}</span>
          </div>
          ${item.desc ? `<p class="dish-desc">${item.desc}</p>` : ""}
          <span class="dish-weight">${item.weight}</span>
          <div class="dish-bottom">
            <div class="qty-stepper">
              <button class="qty-minus" aria-label="Убрать одну штуку">−</button>
              <span class="qty-value">${qty}</span>
              <button class="qty-plus" aria-label="Добавить одну штуку">+</button>
            </div>
            <button class="add-btn ${qty > 0 ? "in-cart" : ""}">${qty > 0 ? "Добавлено" : "В корзину"}</button>
          </div>
        </div>
      </article>`;
  }

  return `
      <article class="dish-card${item.promo ? " dish-card--promo" : ""}" data-id="${item.id}">
        <div class="dish-photo photo-slot" data-photo-base="images/${photoId}">
          <span class="photo-fallback">images/${photoId}.*</span>
          <span class="dish-photo-badge">${glyph}</span>
          ${item.promo ? `<span class="promo-badge">${item.badge || "Акция!"}</span>` : ""}
        </div>
        <div class="dish-body">
          <div class="dish-top">
            <p class="dish-name">${item.name}</p>
            ${item.oldPrice
              ? `<span class="dish-price-group"><span class="dish-price-old">${moneyFmt(item.oldPrice)}</span><span class="dish-price dish-price--sale">${moneyFmt(item.price)}</span></span>`
              : `<span class="dish-price">${moneyFmt(item.price)}</span>`}
          </div>
          <p class="dish-desc">${item.desc}</p>
          <span class="dish-weight">${item.weight}</span>
          <div class="dish-bottom">
            <div class="qty-stepper">
              <button class="qty-minus" aria-label="Убрать одну штуку">−</button>
              <span class="qty-value">${qty}</span>
              <button class="qty-plus" aria-label="Добавить одну штуку">+</button>
            </div>
            <button class="add-btn ${qty > 0 ? "in-cart" : ""}">${qty > 0 ? "Добавлено" : "В корзину"}</button>
          </div>
        </div>
      </article>`;
}

function wireCardEvents(container) {
  container.querySelectorAll(".dish-card").forEach(card => {
    const id = card.dataset.id;
    card.querySelector(".qty-plus").addEventListener("click", (e) => { e.stopPropagation(); addToCart(id); });
    card.querySelector(".add-btn").addEventListener("click", (e) => { e.stopPropagation(); addToCart(id); });
    card.querySelector(".qty-minus").addEventListener("click", (e) => { e.stopPropagation(); removeFromCart(id); });
    card.addEventListener("click", () => openDishModal(id));
  });
  loadPhotoSlots(container);
}

function buildGrid() {
  const groups = activeCat === "all" ? MENU : MENU.filter(g => g.cat === activeCat);
  let html = "";

  groups.forEach(group => {
    group.items.forEach(item => {
      html += renderDishCardHTML(item, group.glyph);
    });
  });

  menuGridEl.innerHTML = html;
  wireCardEvents(menuGridEl);
}

function buildExtrasGrid() {
  if (!extrasGridEl) return;
  const html = EXTRAS.items.map(item => renderDishCardHTML(item, EXTRAS.glyph)).join("");
  extrasGridEl.innerHTML = html;
  wireCardEvents(extrasGridEl);
}

function buildPromoGrid() {
  if (!promoGridEl) return;
  const html = PROMO.items.map(item => renderDishCardHTML(item, PROMO.glyph)).join("");
  promoGridEl.innerHTML = html;
  wireCardEvents(promoGridEl);
}

/* ==========================================================
   Точечное обновление количества на карточках блюд —
   без пересборки всей сетки, чтобы страница не "мигала"
   и не дёргалась при добавлении товара в корзину.
   ========================================================== */
function findGroupGlyph(id) {
  const group = MENU.find(g => g.items.some(i => i.id === id));
  if (group) return group.glyph;
  if (EXTRAS.items.some(i => i.id === id)) return EXTRAS.glyph;
  return PROMO.items.some(i => i.id === id) ? PROMO.glyph : "";
}

function updateMenuQuantities() {
  [menuGridEl, extrasGridEl, promoGridEl].forEach(grid => {
    if (!grid) return;
    grid.querySelectorAll(".dish-card").forEach(card => {
      const id = card.dataset.id;
      const qty = cart[id] || 0;
      const qtyValueEl = card.querySelector(".qty-value");
      const addBtnEl = card.querySelector(".add-btn");
      if (qtyValueEl) qtyValueEl.textContent = qty;
      if (addBtnEl) {
        addBtnEl.textContent = qty > 0 ? "Добавлено" : "В корзину";
        addBtnEl.classList.toggle("in-cart", qty > 0);
      }
    });
  });
  if (currentModalId) updateDishModalQty();
  updateHeroButtons();
}

function updateCartUI() {
  updateMenuQuantities();
  buildCart();
}

/* ==========================================================
   Фото: если файл существует — показываем его и прячем подпись,
   если нет — оставляем аккуратную заглушку с путём к файлу.
   ========================================================== */
// Какое бы расширение файла ни загрузили — любое из них подхватится само.
const PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif", "gif", "JPG", "JPEG", "PNG", "WEBP"];

function tryLoadPhoto(base, onFound, extIndex) {
  extIndex = extIndex || 0;
  if (extIndex >= PHOTO_EXTENSIONS.length) return; // ни один формат не найден — остаётся заглушка
  const src = `${base}.${PHOTO_EXTENSIONS[extIndex]}`;
  const img = new Image();
  img.onload = () => onFound(src);
  img.onerror = () => tryLoadPhoto(base, onFound, extIndex + 1);
  img.src = src;
}

function loadPhotoSlots(scope) {
  scope.querySelectorAll(".photo-slot:not(.photo-checked)").forEach(el => {
    // фото только для нужного размера экрана (например, отдельная картинка для телефона)
    const mq = el.dataset.photoMq;
    if (mq && window.matchMedia && !window.matchMedia(mq).matches) return;
    el.classList.add("photo-checked");
    const base = el.dataset.photoBase;
    if (!base) return;
    tryLoadPhoto(base, (src) => {
      el.style.backgroundImage = `url('${src}')`;
      el.classList.add("has-photo");
    });
  });
}

let photoResizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(photoResizeTimer);
  photoResizeTimer = setTimeout(() => loadPhotoSlots(document), 250);
});

/* ==========================================================
   Рендер корзины
   ========================================================== */
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");

function buildCart() {
  const entries = Object.entries(cart);
  cartCountEl.textContent = cartCount();

  if (entries.length === 0) {
    cartEmptyEl.style.display = "block";
    cartItemsEl.style.display = "none";
    cartItemsEl.innerHTML = "";
  } else {
    cartEmptyEl.style.display = "none";
    cartItemsEl.style.display = "flex";
    cartItemsEl.innerHTML = entries.map(([id, qty]) => {
      const item = findItem(id);
      if (!item) return "";
      return `
        <li class="cart-item" data-id="${id}">
          <div>
            <p class="cart-item-name">${item.name}</p>
            <span class="cart-item-line">${qty} × ${moneyFmt(item.price)} = ${moneyFmt(item.price * qty)}</span>
          </div>
          <div class="cart-item-right">
            <div class="qty-stepper">
              <button class="qty-minus" aria-label="Убрать одну штуку">−</button>
              <span class="qty-value">${qty}</span>
              <button class="qty-plus" aria-label="Добавить одну штуку">+</button>
            </div>
            <button class="cart-item-remove" aria-label="Удалить из корзины">&times;</button>
          </div>
        </li>`;
    }).join("");

    cartItemsEl.querySelectorAll(".cart-item").forEach(row => {
      const id = row.dataset.id;
      row.querySelector(".qty-plus").addEventListener("click", () => addToCart(id));
      row.querySelector(".qty-minus").addEventListener("click", () => removeFromCart(id));
      row.querySelector(".cart-item-remove").addEventListener("click", () => deleteFromCart(id));
    });
  }

  const total = cartTotal();
  let deliveryNote = "";
  if (total > 0 && total < CONFIG.freeDeliveryFrom) {
    deliveryNote = ` (доставка платная — от ${moneyFmt(CONFIG.freeDeliveryFrom)} бесплатно в пределах ${CONFIG.freeDeliveryRadiusKm} км)`;
  } else if (total >= CONFIG.freeDeliveryFrom) {
    deliveryNote = ` (доставка бесплатно в пределах ${CONFIG.freeDeliveryRadiusKm} км)`;
  }
  cartTotalEl.textContent = moneyFmt(total) + deliveryNote;
}

function renderAll() {
  buildGrid();
  buildCart();
}

/* ==========================================================
   WhatsApp — сборка сообщения и ссылки
   ========================================================== */
function buildWhatsappLink(message) {
  return `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

function buildOrderMessage() {
  const entries = Object.entries(cart);
  const address = document.getElementById("orderAddress").value.trim();
  const comment = document.getElementById("orderComment").value.trim();

  let lines = [`Здравствуйте! Хочу оформить заказ в ${CONFIG.restaurantName}:`, ""];

  entries.forEach(([id, qty]) => {
    const item = findItem(id);
    if (item) lines.push(`• ${item.name} — ${qty} шт. (${moneyFmt(item.price * qty)})`);
  });

  const total = cartTotal();
  lines.push("");
  lines.push(`Итого: ${moneyFmt(total)}`);

  if (total > 0 && total < CONFIG.freeDeliveryFrom) {
    lines.push(`Доставка: платная (бесплатно от ${moneyFmt(CONFIG.freeDeliveryFrom)} в пределах ${CONFIG.freeDeliveryRadiusKm} км от кухни, уточните стоимость)`);
  } else if (total > 0) {
    lines.push(`Доставка: бесплатно (заказ от ${moneyFmt(CONFIG.freeDeliveryFrom)}, в пределах ${CONFIG.freeDeliveryRadiusKm} км от кухни; за пределами зоны уточните стоимость)`);
  }

  if (address) lines.push(`Адрес: ${address}`);
  if (comment) lines.push(`Комментарий: ${comment}`);

  return lines.join("\n");
}

function setStaticWhatsappLinks() {
  const link = buildWhatsappLink(CONFIG.greetingMessage);
  ["headerWhatsapp", "heroWhatsapp", "floatWhatsapp", "footerWhatsapp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = link;
  });
}

document.getElementById("checkoutWhatsapp").addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    alert("Корзина пуста — добавьте блюда перед оформлением заказа.");
    return;
  }
  const message = buildOrderMessage();
  window.open(buildWhatsappLink(message), "_blank", "noopener");
});

/* ==========================================================
   UI: корзина-шторка, мобильное меню
   ========================================================== */
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("cartClear").addEventListener("click", clearCart);
cartOverlay.addEventListener("click", closeCart);

/* ==========================================================
   UI: модальное окно с полной информацией о блюде
   ========================================================== */
let currentModalId = null;

const dishModal = document.getElementById("dishModal");
const dishModalOverlay = document.getElementById("dishModalOverlay");
const dishModalPhoto = document.getElementById("dishModalPhoto");

function openDishModal(id) {
  const item = findItem(id);
  if (!item) return;
  currentModalId = id;

  document.getElementById("dishModalName").textContent = item.name;
  document.getElementById("dishModalDesc").textContent = item.desc || "";
  document.getElementById("dishModalWeight").textContent = item.weight || "";
  document.getElementById("dishModalPrice").textContent = moneyFmt(item.price);
  document.getElementById("dishModalBadge").textContent = findGroupGlyph(id);

  const photoId = item.photoId || id;
  dishModalPhoto.dataset.photoBase = `images/${photoId}`;
  dishModalPhoto.classList.remove("has-photo");
  dishModalPhoto.classList.remove("photo-checked");
  dishModalPhoto.style.backgroundImage = "";
  document.getElementById("dishModalPhotoFallback").textContent = `images/${photoId}.*`;
  loadPhotoSlots(dishModal);

  updateDishModalQty();

  dishModal.classList.add("open");
  dishModalOverlay.classList.add("open");
}

function closeDishModal() {
  dishModal.classList.remove("open");
  dishModalOverlay.classList.remove("open");
  currentModalId = null;
}

function updateDishModalQty() {
  if (!currentModalId) return;
  const qty = cart[currentModalId] || 0;
  document.getElementById("dishModalQty").textContent = qty;
  const btn = document.getElementById("dishModalAddBtn");
  btn.textContent = qty > 0 ? "Добавлено" : "В корзину";
  btn.classList.toggle("in-cart", qty > 0);
}

document.getElementById("dishModalClose").addEventListener("click", closeDishModal);
dishModalOverlay.addEventListener("click", closeDishModal);
document.getElementById("dishModalPlus").addEventListener("click", () => addToCart(currentModalId));
document.getElementById("dishModalMinus").addEventListener("click", () => removeFromCart(currentModalId));
document.getElementById("dishModalAddBtn").addEventListener("click", () => addToCart(currentModalId));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeDishModal(); closeCart(); }
});

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));

/* ==========================================================
   Слайдер на главном экране: слайд 1 — главный, дальше — акции
   ========================================================== */
const hsTrack = document.getElementById("hsTrack");
const hsDots = document.getElementById("hsDots");
const hsSection = document.getElementById("hero");
let hsTimer = null;

function escHtml(t) {
  return String(t == null ? "" : t).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
}

function promoSlideHTML(item) {
  const photoId = item.photoId || item.id;
  let badge = item.badge || "";
  if (!badge && item.oldPrice && item.oldPrice > item.price) {
    badge = "−" + Math.round((1 - item.price / item.oldPrice) * 100) + "%";
  }
  const desc = String(item.desc || "").replace(/^Скидка[^!]*!\s*/i, "");
  return `
    <article class="hs-slide hs-slide--promo" data-id="${escHtml(item.id)}">
      <div class="hs-copy">
        <p class="hs-eyebrow"><span class="hs-dot"></span>Акция${badge ? `<span class="hs-badge">${escHtml(badge)}</span>` : ""}</p>
        <h2>${escHtml(item.name)}</h2>
        ${desc ? `<p class="hs-promo-desc">${escHtml(desc)}</p>` : ""}
        <div class="hs-price">
          ${item.oldPrice ? `<span class="hs-old">${moneyFmt(item.oldPrice)}</span>` : ""}
          <span class="hs-new">${moneyFmt(item.price)}</span>
          ${item.weight ? `<span class="hs-weight">${escHtml(item.weight)}</span>` : ""}
        </div>
        <div class="hs-actions">
          <button class="hs-btn hs-btn--red" type="button" data-add>В корзину</button>
          <button class="hs-btn hs-btn--ghost" type="button" data-more>Подробнее</button>
        </div>
      </div>
      <div class="hs-media photo-slot" data-photo-base="images/${escHtml(photoId)}">
        <span class="hs-fallback"><span class="hs-glyph">${escHtml(PROMO.glyph || "🔥")}</span></span>
      </div>
    </article>`;
}

function updateHeroButtons() {
  if (!hsTrack) return;
  hsTrack.querySelectorAll(".hs-slide--promo").forEach(slide => {
    const qty = cart[slide.dataset.id] || 0;
    const btn = slide.querySelector("[data-add]");
    if (!btn) return;
    btn.textContent = qty > 0 ? `Добавлено · ${qty}` : "В корзину";
    btn.classList.toggle("in-cart", qty > 0);
  });
}

function hsIndex() {
  return Math.round(hsTrack.scrollLeft / Math.max(1, hsTrack.clientWidth));
}
function hsCount() { return hsTrack.querySelectorAll(".hs-slide").length; }
function hsGo(i) {
  const n = hsCount();
  const idx = (i + n) % n;
  hsTrack.scrollTo({ left: idx * hsTrack.clientWidth, behavior: "smooth" });
}
function hsSyncDots() {
  const cur = hsIndex();
  hsDots.querySelectorAll("button").forEach((b, i) => b.classList.toggle("active", i === cur));
}
function hsRestartAuto() {
  clearInterval(hsTimer);
  if (hsCount() < 2) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  hsTimer = setInterval(() => { if (!document.hidden) hsGo(hsIndex() + 1); }, 6500);
}

function buildHeroSlider() {
  if (!hsTrack) return;
  hsTrack.querySelectorAll(".hs-slide--promo").forEach(n => n.remove());

  PROMO.items.slice(0, CONFIG.heroPromoSlides).forEach(item => {
    hsTrack.insertAdjacentHTML("beforeend", promoSlideHTML(item));
  });
  hsTrack.querySelectorAll(".hs-slide--promo").forEach(slide => {
    const id = slide.dataset.id;
    slide.querySelector("[data-add]").addEventListener("click", () => addToCart(id));
    slide.querySelector("[data-more]").addEventListener("click", () => openDishModal(id));
  });
  loadPhotoSlots(hsTrack);

  const n = hsCount();
  hsSection.classList.toggle("single", n < 2);
  hsDots.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", "Слайд " + (i + 1));
    b.addEventListener("click", () => { hsGo(i); hsRestartAuto(); });
    hsDots.appendChild(b);
  }
  hsTrack.scrollLeft = 0;
  hsSyncDots();
  updateHeroButtons();
  hsRestartAuto();
}

if (hsTrack) {
  let hsRaf = 0;
  hsTrack.addEventListener("scroll", () => {
    cancelAnimationFrame(hsRaf);
    hsRaf = requestAnimationFrame(hsSyncDots);
  }, { passive: true });
  document.getElementById("hsPrev").addEventListener("click", () => { hsGo(hsIndex() - 1); hsRestartAuto(); });
  document.getElementById("hsNext").addEventListener("click", () => { hsGo(hsIndex() + 1); hsRestartAuto(); });
  ["pointerdown", "touchstart", "focusin", "mouseenter"].forEach(ev =>
    hsTrack.addEventListener(ev, () => clearInterval(hsTimer), { passive: true }));
  ["pointerup", "touchend", "focusout", "mouseleave"].forEach(ev =>
    hsTrack.addEventListener(ev, hsRestartAuto, { passive: true }));
  window.addEventListener("resize", () => { hsTrack.scrollLeft = hsIndex() * hsTrack.clientWidth; });
}

/* ==========================================================
   Меню из Google Таблицы
   ========================================================== */
const SHEET_CACHE_KEY = "tomyam-sheet-csv-v1";
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${CONFIG.sheetId}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(CONFIG.sheetName)}`;

function parseCSV(text) {
  const rows = [];
  let row = [], cur = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = false;
      } else cur += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur); cur = "";
      rows.push(row); row = [];
    } else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

function normHeader(h) {
  return String(h || "").toLowerCase().replace(/[^a-zа-яё0-9]/g, "");
}

const SHEET_COLUMNS = {
  visible:  ["показывать", "видимость", "показ", "виден"],
  section:  ["раздел", "секция"],
  category: ["категория"],
  icon:     ["иконка", "значок", "эмодзи"],
  id:       ["id", "идентификатор", "код"],
  name:     ["название", "наименование", "имя"],
  desc:     ["описание", "состав"],
  weight:   ["выход", "вес", "граммовка"],
  price:    ["цена", "стоимость"],
  oldPrice: ["стараяцена", "ценадоскидки"],
  badge:    ["стикер", "бейдж", "метка"],
  photoId:  ["фотокаку", "фото", "idфото"]
};

function parsePrice(v) {
  let t = String(v == null ? "" : v).replace(/[\s ]/g, "").replace(/[^\d.,-]/g, "");
  if (!t) return NaN;
  if (t.includes(",") && t.includes(".")) t = t.replace(/,/g, "");
  else if (t.includes(",")) t = t.replace(",", ".");
  return parseFloat(t);
}

function quickHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

// Превращает CSV таблицы в { MENU, EXTRAS, PROMO }. null — если в таблице нет ни одной позиции.
function sheetToData(csvText) {
  const rows = parseCSV(csvText);
  if (rows.length < 2) return null;

  const header = rows[0].map(normHeader);
  const col = {};
  for (const [key, aliases] of Object.entries(SHEET_COLUMNS)) {
    col[key] = header.findIndex(h => aliases.includes(h));
  }
  if (col.name < 0 || col.price < 0) return null;

  const get = (r, key) => (col[key] >= 0 && r[col[key]] != null ? String(r[col[key]]).trim() : "");

  const menuGroups = new Map();
  const extras = { cat: "extras", catLabel: "Дополнительно", glyph: "", items: [] };
  const promo = { cat: "promo", catLabel: "Акция", glyph: "", items: [] };
  const usedIds = new Set();
  let dataRows = 0;

  rows.slice(1).forEach(r => {
    const name = get(r, "name");
    if (!name) return;
    dataRows++;

    const visible = get(r, "visible").toLowerCase();
    if (["нет", "no", "false", "0", "скрыть", "-"].includes(visible)) return;

    const price = parsePrice(get(r, "price"));
    if (isNaN(price)) return;

    let id = get(r, "id") || ("x" + quickHash(name));
    while (usedIds.has(id)) id += "-2";
    usedIds.add(id);

    const section = get(r, "section").toLowerCase();
    const item = { id, name, desc: get(r, "desc"), weight: get(r, "weight"), price };

    const oldPrice = parsePrice(get(r, "oldPrice"));
    if (!isNaN(oldPrice) && oldPrice > 0) item.oldPrice = oldPrice;
    const badge = get(r, "badge");
    if (badge) { item.badge = badge; item.promo = true; }
    const photoId = get(r, "photoId");
    if (photoId) item.photoId = photoId;

    const icon = get(r, "icon");
    if (section.startsWith("доп")) {
      item.compact = true;
      if (icon && !extras.glyph) extras.glyph = icon;
      extras.items.push(item);
    } else if (section.startsWith("акц")) {
      item.promo = true;
      if (icon && !promo.glyph) promo.glyph = icon;
      promo.items.push(item);
    } else {
      const catLabel = get(r, "category") || "Меню";
      if (!menuGroups.has(catLabel)) {
        menuGroups.set(catLabel, { cat: "c" + menuGroups.size, catLabel, glyph: "", items: [] });
      }
      const group = menuGroups.get(catLabel);
      if (icon && !group.glyph) group.glyph = icon;
      group.items.push(item);
    }
  });

  if (dataRows === 0) return null;
  menuGroups.forEach(g => { if (!g.glyph) g.glyph = "🍽️"; });
  extras.glyph = extras.glyph || "🧂";
  promo.glyph = promo.glyph || "🔥";
  return { MENU: [...menuGroups.values()], EXTRAS: extras, PROMO: promo };
}

function applyMenuData(data) {
  MENU = data.MENU;
  EXTRAS = data.EXTRAS;
  PROMO = data.PROMO;

  // убираем из корзины позиции, которых больше нет на сайте
  let changed = false;
  Object.keys(cart).forEach(id => { if (!findItem(id)) { delete cart[id]; changed = true; } });
  if (changed) saveCart();

  if (activeCat !== "all" && !MENU.some(g => g.cat === activeCat)) activeCat = "all";

  const promoSection = document.getElementById("promo");
  const extrasSection = document.getElementById("extras");
  if (promoSection) promoSection.style.display = PROMO.items.length ? "" : "none";
  if (extrasSection) extrasSection.style.display = EXTRAS.items.length ? "" : "none";
  document.querySelectorAll('a[href="#extras"]').forEach(a => {
    const li = a.closest("li");
    (li || a).style.display = EXTRAS.items.length ? "" : "none";
  });

  buildTabs();
  buildGrid();
  buildExtrasGrid();
  buildPromoGrid();
  buildHeroSlider();
  buildCart();
  loadPhotoSlots(document);
}

function applyCsvText(csv) {
  const data = sheetToData(csv);
  if (data) { applyMenuData(data); return true; }
  return false;
}

async function loadMenuFromSheet() {
  let cached = null;
  try { cached = localStorage.getItem(SHEET_CACHE_KEY); } catch (e) {}

  let applied = cached ? applyCsvText(cached) : false;

  if (!applied) {
    // первое посещение: прячем пустые секции и показываем «загрузка», чтобы не мелькало резервное меню
    ["promo", "extras"].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = "none"; });
    menuGridEl.innerHTML = '<p class="menu-loading">Загружаем меню…</p>';
  }

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(SHEET_URL, { cache: "no-store", signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const csv = await res.text();
    if (csv.trim().startsWith("<")) throw new Error("таблица закрыта для просмотра");

    if (csv !== cached) {
      if (applyCsvText(csv)) {
        applied = true;
        try { localStorage.setItem(SHEET_CACHE_KEY, csv); } catch (e) {}
      }
    }
  } catch (err) {
    console.warn("Не удалось загрузить меню из Google Таблицы:", err);
  }

  if (!applied) applyMenuData(BUILTIN_DATA); // таблица пуста или недоступна — резервное меню
}

/* ==========================================================
   Init
   ========================================================== */
setStaticWhatsappLinks();
buildCart();
loadMenuFromSheet();
