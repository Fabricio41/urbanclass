import {DEFAULT_CATEGORIES, STORAGE, formatPrice, getProducts, readStorage, saveStorage} from "./data.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
let products = getProducts();
let categories = readStorage(STORAGE.categories, DEFAULT_CATEGORIES);
let toastTimer;

function notify(message) {
  const toast = $("#admin-toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function persist(key, data) {
  try {
    saveStorage(key, data);
    return true;
  } catch (error) {
    console.error(`Não foi possível salvar ${key}.`, error);
    notify("Falha ao salvar. A imagem pode exceder o espaço local disponível.");
    return false;
  }
}

function persistProducts() {
  if (!persist(STORAGE.products, products)) return false;
  updateDashboard();
  renderProducts();
  renderPromotions();
  return true;
}

function updateDashboard() {
  $("#stat-products").textContent = products.length;
  $("#stat-stock").textContent = products.reduce((sum, product) => sum + (Number(product.stock) || 0), 0);
  $("#stat-promos").textContent = products.filter((product) => Number(product.oldPrice) > Number(product.price)).length;
  $("#stat-favorites").textContent = readStorage(STORAGE.favorites, []).length;
  const low = products.filter((product) => Number(product.stock) <= 5).sort((a,b) => a.stock - b.stock);
  $("#low-stock-table").innerHTML = low.length ? low.map((product) => `<tr><td><div class="admin-product-cell"><img src="${escapeHTML(product.image)}" alt=""><b>${escapeHTML(product.name)}</b></div></td><td>${escapeHTML(product.category)}</td><td><span class="stock-pill ${Number(product.stock) === 0 ? "zero" : "low"}">${Number(product.stock)} un.</span></td><td>${formatPrice(product.price)}</td></tr>`).join("") : `<tr><td colspan="4">Nenhum produto com estoque baixo.</td></tr>`;
}

function updateCategorySelect() {
  const options = categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  $("#product-category").innerHTML = options;
}

function renderProducts() {
  const query = $("#admin-search").value.trim().toLocaleLowerCase("pt-BR");
  const visible = products.filter((product) => `${product.name} ${product.category} ${product.gender}`.toLocaleLowerCase("pt-BR").includes(query));
  $("#product-result-count").textContent = `${visible.length} produto${visible.length === 1 ? "" : "s"}`;
  $("#admin-product-table").innerHTML = visible.map((product) => `<tr>
    <td><div class="admin-product-cell"><img src="${escapeHTML(product.image)}" alt=""><span><b>${escapeHTML(product.name)}</b><small>${escapeHTML(product.id)}</small></span></div></td>
    <td>${escapeHTML(product.category)}</td><td>${escapeHTML(product.gender)}</td><td>${formatPrice(product.price)}${product.oldPrice ? `<small class="old-price"> ${formatPrice(product.oldPrice)}</small>` : ""}</td>
    <td><span class="stock-pill ${Number(product.stock) === 0 ? "zero" : Number(product.stock) <= 5 ? "low" : ""}">${Number(product.stock)} un.</span></td>
    <td><div class="table-actions"><button class="table-action" data-edit-product="${escapeHTML(product.id)}" aria-label="Editar ${escapeHTML(product.name)}"><i data-lucide="pencil"></i></button><button class="table-action" data-delete-product="${escapeHTML(product.id)}" aria-label="Excluir ${escapeHTML(product.name)}"><i data-lucide="trash-2"></i></button></div></td>
  </tr>`).join("") || `<tr><td colspan="6">Nenhum produto encontrado.</td></tr>`;
  const promoOptions = products.map((product) => `<option value="${escapeHTML(product.id)}">${escapeHTML(product.name)}${product.oldPrice ? " (em promoção)" : ""}</option>`).join("");
  $("#promo-product").innerHTML = promoOptions || `<option value="">Cadastre um produto antes</option>`;
  if (window.lucide) window.lucide.createIcons();
}

function renderCategories() {
  $("#category-list").innerHTML = categories.map((category) => `<span class="category-pill">${escapeHTML(category)}<button type="button" data-delete-category="${escapeHTML(category)}" aria-label="Remover categoria ${escapeHTML(category)}"><i data-lucide="x"></i></button></span>`).join("");
  updateCategorySelect();
  if (window.lucide) window.lucide.createIcons();
}

function renderPromotions() {
  const active = products.filter((product) => Number(product.oldPrice) > Number(product.price));
  $("#promotion-list").innerHTML = active.length ? active.map((product) => {
    const discount = Math.round((1 - Number(product.price) / Number(product.oldPrice)) * 100);
    return `<div class="promotion-row"><div><b>${escapeHTML(product.name)}</b><small>${formatPrice(product.oldPrice)} por ${formatPrice(product.price)}</small></div><span class="promotion-discount">-${discount}% <button class="table-action" data-remove-promo="${escapeHTML(product.id)}" aria-label="Remover promoção"><i data-lucide="x"></i></button></span></div>`;
  }).join("") : `<p class="empty-admin-message">Nenhuma promoção ativa. Cadastre uma acima.</p>`;
  if (window.lucide) window.lucide.createIcons();
}

function showTab(name) {
  $$(".admin-nav-item").forEach((button) => button.classList.toggle("active", button.dataset.tab === name));
  $$(".admin-tab").forEach((tab) => tab.classList.toggle("active", tab.id === `tab-${name}`));
  if (name === "dashboard") updateDashboard();
  if (name === "products") renderProducts();
  if (name === "categories") renderCategories();
  if (name === "promotions") renderPromotions();
}

function openEditor(product = null) {
  $("#product-form").reset();
  $("#product-image-file").dataset.image = "";
  $("#image-preview").hidden = true;
  $("#product-id").value = product?.id || "";
  $("#editor-title").textContent = product ? "Editar produto" : "Novo produto";
  updateCategorySelect();
  if (product) {
    $("#product-name").value = product.name;
    $("#product-category").value = product.category;
    $("#product-gender").value = product.gender;
    $("#product-price").value = product.price;
    $("#product-old-price").value = product.oldPrice || "";
    $("#product-stock").value = product.stock;
    $("#product-description").value = product.description;
    $("#product-sizes").value = (product.sizes || []).join(", ");
    $("#product-colors").value = (product.colors || []).map((color) => `${color.name}:${color.hex}`).join(", ");
    $("#product-image-url").value = product.image.startsWith("data:") ? "" : product.image;
    $("#product-featured").checked = Boolean(product.featured);
    $("#product-new").checked = Boolean(product.isNew);
    if (product.image) { $("#image-preview").src = product.image; $("#image-preview").hidden = false; }
  } else {
    $("#image-preview").hidden = true;
  }
  $("#product-editor").classList.add("open");
  $("#product-editor").setAttribute("aria-hidden", "false");
}

function closeEditor() {
  $("#product-editor").classList.remove("open");
  $("#product-editor").setAttribute("aria-hidden", "true");
}

function parseColors(value) {
  return value.split(",").map((part) => {
    const [name, hex] = part.trim().split(":");
    if (!name || !/^#[0-9a-f]{6}$/i.test(hex || "")) throw new Error("Informe as cores no formato Nome:#hex.");
    return {name:name.trim(), hex};
  }).filter((color) => color.name);
}

$("#product-form").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const id = $("#product-id").value || `uc-${Date.now()}`;
    const existing = products.find((product) => product.id === id);
    const image = $("#product-image-file").dataset.image || $("#product-image-url").value.trim() || existing?.image || "";
    const price = Number($("#product-price").value);
    const oldPrice = Number($("#product-old-price").value) || undefined;
    if (oldPrice && oldPrice <= price) { notify("O preço anterior deve ser maior que o preço atual."); return; }
    const product = {
      id, name:$("#product-name").value.trim(), description:$("#product-description").value.trim(),
      category:$("#product-category").value, gender:$("#product-gender").value, price, oldPrice,
      sizes:$("#product-sizes").value.split(",").map((size) => size.trim()).filter(Boolean),
      colors:parseColors($("#product-colors").value), stock:Number($("#product-stock").value),
      image, featured:$("#product-featured").checked, isNew:$("#product-new").checked
    };
    if (!product.image) { notify("Adicione uma URL ou envie uma imagem."); return; }
    const previous = products;
    products = existing ? products.map((item) => item.id === id ? product : item) : [product, ...products];
    if (persistProducts()) { closeEditor(); notify(existing ? "Produto atualizado." : "Produto cadastrado."); }
    else products = previous;
  } catch (error) {
    notify(error.message || "Não foi possível validar o produto.");
  }
});

$("#product-image-file").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) { notify("Selecione um arquivo de imagem."); event.target.value = ""; return; }
  if (file.size > 2 * 1024 * 1024) { notify("A imagem deve ter até 2 MB para caber no armazenamento local."); event.target.value = ""; return; }
  const reader = new FileReader();
  reader.onload = () => {
    $("#product-image-file").dataset.image = reader.result;
    $("#product-image-url").value = "";
    $("#image-preview").src = reader.result;
    $("#image-preview").hidden = false;
  };
  reader.onerror = () => notify("Não foi possível ler este arquivo de imagem.");
  reader.readAsDataURL(file);
});
$("#product-image-url").addEventListener("input", (event) => {
  if (!event.target.value.trim()) return;
  $("#product-image-file").dataset.image = "";
  $("#image-preview").src = event.target.value.trim();
  $("#image-preview").hidden = false;
});

$("#admin-search").addEventListener("input", renderProducts);
$("#category-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#category-name").value.trim();
  if (categories.some((category) => category.toLocaleLowerCase("pt-BR") === name.toLocaleLowerCase("pt-BR"))) { notify("Essa categoria já existe."); return; }
  const next = [...categories, name];
  if (persist(STORAGE.categories, next)) { categories = next; renderCategories(); event.target.reset(); notify("Categoria adicionada."); }
});
$("#promotion-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const product = products.find((item) => item.id === $("#promo-product").value);
  const discount = Number($("#promo-discount").value);
  if (!product || product.oldPrice || discount < 1 || discount > 80) { notify("Escolha um produto sem promoção e um desconto de 1% a 80%."); return; }
  const previous = products;
  products = products.map((item) => item.id === product.id ? {...item, oldPrice:item.price, price:Number((item.price * (1 - discount / 100)).toFixed(2))} : item);
  if (persistProducts()) notify("Promoção aplicada ao produto.");
  else products = previous;
});
$("#settings-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const whatsapp = $("#whatsapp-number").value.replace(/\D/g, "");
  if (whatsapp.length < 10 || whatsapp.length > 15) { notify("Informe o número com código do país e DDD."); return; }
  if (persist(STORAGE.settings, {whatsapp})) notify("Configuração salva.");
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-tab],[data-go-tab],[data-action],[data-edit-product],[data-delete-product],[data-delete-category],[data-remove-promo]");
  if (!target) return;
  if (target.dataset.tab || target.dataset.goTab) { showTab(target.dataset.tab || target.dataset.goTab); return; }
  if (target.dataset.editProduct) { openEditor(products.find((item) => item.id === target.dataset.editProduct)); return; }
  if (target.dataset.deleteProduct) {
    const product = products.find((item) => item.id === target.dataset.deleteProduct);
    if (!product || !window.confirm(`Excluir "${product.name}" do catálogo demonstrativo?`)) return;
    const previous = products;
    products = products.filter((item) => item.id !== product.id);
    if (persistProducts()) notify("Produto excluído.");
    else products = previous;
    return;
  }
  if (target.dataset.deleteCategory) {
    const name = target.dataset.deleteCategory;
    if (products.some((product) => product.category === name)) { notify("Mova os produtos desta categoria antes de removê-la."); return; }
    const next = categories.filter((category) => category !== name);
    if (persist(STORAGE.categories, next)) { categories = next; renderCategories(); notify("Categoria removida."); }
    return;
  }
  if (target.dataset.removePromo) {
    const previous = products;
    products = products.map((product) => product.id === target.dataset.removePromo ? {...product, price:product.oldPrice, oldPrice:undefined} : product);
    if (persistProducts()) notify("Promoção removida e preço original restaurado.");
    else products = previous;
    return;
  }
  if (target.dataset.action === "new-product") openEditor();
  if (target.dataset.action === "close-editor") closeEditor();
});

const savedSettings = readStorage(STORAGE.settings, {whatsapp:"5511999999999"});
$("#whatsapp-number").value = savedSettings.whatsapp || "";
renderCategories();
renderProducts();
renderPromotions();
updateDashboard();
if (window.lucide) window.lucide.createIcons();
