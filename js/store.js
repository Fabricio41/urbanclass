import {DEFAULT_CATEGORIES, STORAGE, cartTotal, formatPrice, getProducts, readStorage, saveStorage} from "./data.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
let products = getProducts();
let categories = readStorage(STORAGE.categories, DEFAULT_CATEGORIES);
let cart = readStorage(STORAGE.cart, []);
let favorites = readStorage(STORAGE.favorites, []);
let currentCategory = "Todas";
let currentGender = "";
let favoritesOnly = false;
let modalProductId = null;
let toastTimer;

function notify(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function persist(key, value) {
  try {
    saveStorage(key, value);
    return true;
  } catch (error) {
    console.error(`Não foi possível salvar ${key}.`, error);
    notify("Não foi possível salvar. Verifique o espaço disponível no navegador.");
    return false;
  }
}

function renderFilters() {
  const target = $("#category-filters");
  const options = ["Todas", "Novidades", "Promoções", ...categories];
  if (!options.includes(currentCategory)) currentCategory = "Todas";
  target.innerHTML = options.map((category) => `<button class="filter-chip ${currentCategory === category ? "active" : ""}" type="button" data-filter-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("");
}

function productCard(product) {
  const liked = favorites.includes(product.id);
  const tag = product.oldPrice ? "Oferta" : product.isNew ? "Novidade" : product.featured ? "Destaque" : "";
  return `<article class="product-card">
    <div class="product-photo" data-open-product="${escapeHTML(product.id)}">
      <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.src='assets/urban-class-hero.jpeg';this.onerror=null">
      ${tag ? `<span class="product-tag">${tag}</span>` : ""}
      <button class="product-heart ${liked ? "active" : ""}" type="button" data-favorite="${escapeHTML(product.id)}" aria-label="${liked ? "Remover dos favoritos" : "Adicionar aos favoritos"}"><i data-lucide="heart"></i></button>
      <button class="quick-add" type="button" data-open-product="${escapeHTML(product.id)}">Escolher opções</button>
    </div>
    <div class="product-info"><div class="product-meta"><span>${escapeHTML(product.gender)}</span><span>${Number(product.stock) > 0 ? `${Number(product.stock)} disponíveis` : "Esgotado"}</span></div>
      <a class="product-name" href="#colecao" data-open-product="${escapeHTML(product.id)}">${escapeHTML(product.name)}</a>
      <p class="product-description">${escapeHTML(product.description)}</p>
      <div class="product-price">${formatPrice(product.price)}${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}</div>
      <div class="color-dots" aria-label="Cores disponíveis">${(product.colors || []).map((color) => `<span class="color-dot" title="${escapeHTML(color.name)}" style="background:${escapeHTML(color.hex)}"></span>`).join("")}</div>
    </div>
  </article>`;
}

function renderProducts() {
  renderFilters();
  const query = $("#search-input").value.trim().toLocaleLowerCase("pt-BR");
  let visible = products.filter((product) => {
    const matchesText = `${product.name} ${product.description} ${product.category} ${product.gender}`.toLocaleLowerCase("pt-BR").includes(query);
    const matchesCategory = ["Todas", "Novidades", "Promoções"].includes(currentCategory) || product.category === currentCategory;
    const matchesGender = !currentGender || product.gender === currentGender;
    const matchesFavorites = !favoritesOnly || favorites.includes(product.id);
    const matchesPromo = currentCategory !== "Promoções" || Boolean(product.oldPrice);
    const matchesNew = currentCategory !== "Novidades" || Boolean(product.isNew);
    return matchesText && matchesCategory && matchesGender && matchesFavorites && matchesPromo && matchesNew;
  });
  const sort = $("#sort-select").value;
  if (sort === "price-low") visible.sort((a,b) => a.price - b.price);
  if (sort === "price-high") visible.sort((a,b) => b.price - a.price);
  if (sort === "newest") visible.sort((a,b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
  if (sort === "featured") visible.sort((a,b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  $("#product-grid").innerHTML = visible.map(productCard).join("");
  $("#empty-state").hidden = visible.length > 0;
  if (window.lucide) window.lucide.createIcons();
}

function updateCounts() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  $("#cart-count").textContent = count;
  $("#drawer-cart-count").textContent = `(${count})`;
  $("#favorites-count").textContent = favorites.length;
}

function renderCart() {
  const container = $("#cart-items");
  container.innerHTML = cart.map((item) => `<div class="cart-line">
    <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" onerror="this.src='assets/urban-class-hero.jpeg';this.onerror=null">
    <div><h3>${escapeHTML(item.name)}</h3><p>Tam. ${escapeHTML(item.size)} · ${escapeHTML(item.colorName)}</p><span class="cart-line-price">${formatPrice(item.price)}</span>
      <div class="quantity-control"><button type="button" data-quantity="-1" data-line="${escapeHTML(item.key)}" aria-label="Diminuir quantidade"><i data-lucide="minus"></i></button><span>${item.quantity}</span><button type="button" data-quantity="1" data-line="${escapeHTML(item.key)}" aria-label="Aumentar quantidade"><i data-lucide="plus"></i></button></div>
    </div><button class="remove-line" type="button" data-remove-line="${escapeHTML(item.key)}" aria-label="Remover ${escapeHTML(item.name)}"><i data-lucide="trash-2"></i></button>
  </div>`).join("");
  const empty = cart.length === 0;
  $("#cart-empty").hidden = !empty;
  $("#cart-summary").style.display = empty ? "none" : "block";
  $("#cart-total").textContent = formatPrice(cartTotal(cart));
  updateCounts();
  if (window.lucide) window.lucide.createIcons();
}

function openCart() {
  $("#cart-drawer").classList.add("open");
  $("#drawer-backdrop").classList.add("open");
  $("#cart-drawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  $("#cart-drawer").classList.remove("open");
  $("#drawer-backdrop").classList.remove("open");
  $("#cart-drawer").setAttribute("aria-hidden", "true");
}

function openProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  modalProductId = id;
  const sizes = product.sizes || [];
  const colors = product.colors || [];
  $("#modal-content").innerHTML = `<div class="modal-product">
    <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" onerror="this.src='assets/urban-class-hero.jpeg';this.onerror=null">
    <div class="modal-details"><span class="eyebrow">${escapeHTML(product.gender)} · ${escapeHTML(product.category)}</span><h2 id="modal-product-name">${escapeHTML(product.name)}</h2>
      <p>${escapeHTML(product.description)}</p><div class="modal-price">${formatPrice(product.price)}${product.oldPrice ? ` <span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}</div>
      <div class="modal-option"><label>Tamanho</label><div class="size-options">${sizes.map((size) => `<button class="size-option" type="button" data-size="${escapeHTML(size)}">${escapeHTML(size)}</button>`).join("")}</div></div>
      <div class="modal-option"><label>Cor</label><div class="color-options">${colors.map((color, index) => `<button class="color-option ${index === 0 ? "selected" : ""}" type="button" data-color="${escapeHTML(color.name)}"><i style="background:${escapeHTML(color.hex)}"></i>${escapeHTML(color.name)}</button>`).join("")}</div></div>
      <span class="modal-stock">${Number(product.stock) > 0 ? `${Number(product.stock)} unidades em estoque` : "Produto esgotado"}</span>
      <button class="button button-gold modal-add" type="button" data-action="add-modal-cart" ${Number(product.stock) <= 0 ? "disabled" : ""}>Adicionar à sacola <i data-lucide="shopping-bag"></i></button>
      <button class="view-360" type="button" data-action="view-360"><i data-lucide="rotate-3d"></i> Visualização 360° — em breve</button>
    </div></div>`;
  $("#product-modal").classList.add("open");
  $("#product-modal").setAttribute("aria-hidden", "false");
  if (window.lucide) window.lucide.createIcons();
}

function closeModal() {
  $("#product-modal").classList.remove("open");
  $("#product-modal").setAttribute("aria-hidden", "true");
  modalProductId = null;
}

function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
  if (persist(STORAGE.favorites, favorites)) {
    renderProducts();
    updateCounts();
  }
}

function addToCart(product, size, colorName) {
  if (!size) { notify("Escolha um tamanho para continuar."); return; }
  const color = (product.colors || []).find((item) => item.name === colorName) || product.colors?.[0];
  const key = `${product.id}-${size}-${color?.name || "única"}`;
  const existing = cart.find((item) => item.key === key);
  const quantity = (existing?.quantity || 0) + 1;
  if (quantity > Number(product.stock)) { notify("Quantidade indisponível em estoque."); return; }
  const item = {key, productId:product.id, name:product.name, image:product.image, price:Number(product.price), size, colorName:color?.name || "Única", quantity};
  cart = existing ? cart.map((line) => line.key === key ? item : line) : [...cart, item];
  if (persist(STORAGE.cart, cart)) {
    renderCart();
    closeModal();
    openCart();
    notify("Produto adicionado à sacola.");
  }
}

function updateQuantity(key, delta) {
  const line = cart.find((item) => item.key === key);
  if (!line) return;
  const product = products.find((item) => item.id === line.productId);
  const next = line.quantity + delta;
  if (next > Number(product?.stock || 0)) { notify("Quantidade indisponível em estoque."); return; }
  cart = next < 1 ? cart.filter((item) => item.key !== key) : cart.map((item) => item.key === key ? {...item, quantity:next} : item);
  if (persist(STORAGE.cart, cart)) renderCart();
}

function checkout() {
  if (!cart.length) { notify("Adicione um produto à sacola para continuar."); return; }
  const settings = readStorage(STORAGE.settings, {whatsapp:"5511999999999"});
  const phone = String(settings.whatsapp || "").replace(/\D/g, "");
  if (phone.length < 10) { notify("Configure um número de WhatsApp válido no painel demonstrativo."); return; }
  const lines = cart.map((item) => `• ${item.quantity}x ${item.name} — Tam. ${item.size}, ${item.colorName} — ${formatPrice(item.price * item.quantity)}`);
  const message = `Olá! Gostaria de finalizar este pedido da Urban Class:\n\n${lines.join("\n")}\n\n*Total: ${formatPrice(cartTotal(cart))}*\n\nPor favor, me informe as opções de pagamento e entrega.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

function selectGender(gender) {
  currentGender = gender || "";
  currentCategory = "Todas";
  favoritesOnly = false;
  $("#collection-title").textContent = currentGender ? `Moda ${currentGender.toLocaleLowerCase("pt-BR")}` : "Favoritos da estação";
  renderProducts();
  $("#colecao").scrollIntoView({behavior:"smooth"});
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action],[data-open-product],[data-favorite],[data-filter-category],[data-gender],[data-category],[data-quantity],[data-remove-line]");
  if (!target) return;
  if (target.dataset.openProduct) { event.preventDefault(); openProduct(target.dataset.openProduct); return; }
  if (target.dataset.favorite) { event.stopPropagation(); toggleFavorite(target.dataset.favorite); return; }
  if (target.dataset.filterCategory) {
    currentCategory = target.dataset.filterCategory;
    currentGender = "";
    favoritesOnly = false;
    $("#collection-title").textContent = currentCategory === "Todas" ? "Favoritos da estação" : currentCategory;
    renderProducts(); return;
  }
  if (target.dataset.gender) { event.preventDefault(); selectGender(target.dataset.gender); return; }
  if (target.dataset.category) {
    event.preventDefault();
    currentCategory = target.dataset.category;
    currentGender = "";
    favoritesOnly = false;
    $("#collection-title").textContent = currentCategory;
    renderProducts();
    $("#colecao").scrollIntoView({behavior:"smooth"});
    return;
  }
  if (target.dataset.quantity) { updateQuantity(target.dataset.line, Number(target.dataset.quantity)); return; }
  if (target.dataset.removeLine) { cart = cart.filter((item) => item.key !== target.dataset.removeLine); if (persist(STORAGE.cart, cart)) renderCart(); return; }
  switch (target.dataset.action) {
    case "cart": openCart(); break;
    case "close-cart": closeCart(); break;
    case "favorites":
      favoritesOnly = !favoritesOnly;
      currentCategory = "Todas"; currentGender = "";
      $("#collection-title").textContent = favoritesOnly ? "Seus favoritos" : "Favoritos da estação";
      renderProducts(); $("#colecao").scrollIntoView({behavior:"smooth"}); break;
    case "checkout": checkout(); break;
    case "close-modal": closeModal(); break;
    case "add-modal-cart": {
      const product = products.find((item) => item.id === modalProductId);
      addToCart(product, $(".size-option.selected")?.dataset.size, $(".color-option.selected")?.dataset.color);
      break;
    }
    case "view-360": notify("A visualização 360° estará disponível em uma próxima versão."); break;
    case "menu": $(".main-nav").classList.toggle("open"); break;
    case "search-toggle":
      $(".search-box").classList.add("search-open");
      $("#search-input").focus();
      break;
    case "whatsapp": event.preventDefault(); checkout(); break;
  }
});

document.addEventListener("click", (event) => {
  const size = event.target.closest(".size-option");
  if (size) { $$(".size-option").forEach((item) => item.classList.toggle("selected", item === size)); }
  const color = event.target.closest(".color-option");
  if (color) { $$(".color-option").forEach((item) => item.classList.toggle("selected", item === color)); }
  if (event.target === $("#drawer-backdrop")) closeCart();
  if (event.target === $("#product-modal")) closeModal();
});

$("#search-input").addEventListener("input", () => { currentGender = ""; currentCategory = "Todas"; favoritesOnly = false; renderProducts(); });
$("#sort-select").addEventListener("change", renderProducts);
$("#clear-filters").addEventListener("click", (event) => { event.preventDefault(); currentGender = ""; currentCategory = "Todas"; favoritesOnly = false; $("#search-input").value = ""; $("#collection-title").textContent = "Favoritos da estação"; renderProducts(); });
$("#newsletter-form").addEventListener("submit", (event) => { event.preventDefault(); notify("Obrigado! Cadastro demonstrativo recebido."); event.target.reset(); });
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#search-input").focus(); }
  if (event.key === "Escape") { closeCart(); closeModal(); $(".main-nav").classList.remove("open"); }
});

renderProducts();
renderCart();
if (window.lucide) window.lucide.createIcons();
