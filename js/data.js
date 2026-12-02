export const STORAGE = {
  products: "urban-class-products-v1",
  cart: "urban-class-cart-v1",
  favorites: "urban-class-favorites-v1",
  categories: "urban-class-categories-v1",
  settings: "urban-class-settings-v1",
  promotions: "urban-class-promotions-v1"
};

export const DEFAULT_CATEGORIES = ["Camisetas", "Camisas", "Calças jeans", "Bermudas", "Vestidos", "Blusas", "Conjuntos", "Acessórios"];
const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=82`;

export const SEED_PRODUCTS = [
  {id:"uc-001",name:"Camiseta Essential",description:"Algodão premium, toque macio e caimento impecável.",category:"Camisetas",gender:"Masculino",price:65,oldPrice:89.9,sizes:["P","M","G","GG"],colors:[{name:"Areia",hex:"#d8c6a4"},{name:"Preto",hex:"#242321"}],stock:18,image:"assets/camiseta-laranja.jpeg",featured:true,isNew:true},
  {id:"uc-002",name:"T-shirt Clássica",description:"Uma peça essencial feita para acompanhar todos os dias.",category:"Camisetas",gender:"Masculino",price:79.9,sizes:["P","M","G","GG"],colors:[{name:"Azul",hex:"#2478bb"},{name:"Branco",hex:"#eee9df"}],stock:24,image:"assets/camiseta-azul.jpeg",featured:true},
  {id:"uc-003",name:"Camisa Linho Natural",description:"Linho leve com textura natural e elegância descomplicada.",category:"Camisas",gender:"Masculino",price:189.9,sizes:["P","M","G","GG"],colors:[{name:"Natural",hex:"#d9cbb4"},{name:"Branco",hex:"#f4f1ea"}],stock:11,image:photo("photo-1598033129183-c4f50c736f10"),featured:true,isNew:true},
  {id:"uc-004",name:"Jeans Straight Urban",description:"Denim confortável com corte reto e lavagem atemporal.",category:"Calças jeans",gender:"Masculino",price:219.9,sizes:["38","40","42","44","46"],colors:[{name:"Índigo",hex:"#34435b"},{name:"Claro",hex:"#8d9aaa"}],stock:9,image:photo("photo-1542272604-787c3835535d"),featured:true},
  {id:"uc-005",name:"Bermuda Chino",description:"Conforto e estilo em sarja leve para os dias de sol.",category:"Bermudas",gender:"Masculino",price:139.9,sizes:["38","40","42","44"],colors:[{name:"Oliva",hex:"#797a5a"},{name:"Areia",hex:"#cbbb9d"}],stock:14,image:photo("photo-1591195853828-11db59a44f6b"),isNew:true},
  {id:"uc-006",name:"Polo Urban Classic",description:"Malha piquet respirável com acabamento sofisticado.",category:"Camisetas",gender:"Masculino",price:129.9,sizes:["P","M","G","GG"],colors:[{name:"Marinho",hex:"#26364c"},{name:"Verde",hex:"#53634e"}],stock:16,image:photo("photo-1598033129183-c4f50c736f10"),featured:true},
  {id:"uc-007",name:"Camisa Oxford",description:"Clássica, versátil e pronta para qualquer ocasião.",category:"Camisas",gender:"Masculino",price:199.9,sizes:["P","M","G","GG"],colors:[{name:"Azul claro",hex:"#9bb4c9"},{name:"Branco",hex:"#f7f5ef"}],stock:8,image:photo("photo-1603252109303-2751441dd157"),isNew:true},
  {id:"uc-008",name:"Moletom Weekend",description:"Moletom macio com modelagem ampla e contemporânea.",category:"Blusas",gender:"Masculino",price:229.9,sizes:["P","M","G","GG"],colors:[{name:"Mescla",hex:"#aaa8a1"},{name:"Preto",hex:"#242321"}],stock:12,image:photo("photo-1556821840-3a63f95609a7"),isNew:true},
  {id:"uc-009",name:"Vestido Midi Serena",description:"Caimento fluido e cintura marcada para um visual leve.",category:"Vestidos",gender:"Feminino",price:249.9,oldPrice:289.9,sizes:["PP","P","M","G"],colors:[{name:"Terracota",hex:"#bd7158"},{name:"Preto",hex:"#252320"}],stock:7,image:photo("photo-1595777457583-95e059d581b8"),featured:true,isNew:true},
  {id:"uc-010",name:"Blusa Tricot Brisa",description:"Trama delicada em toque suave para composições elegantes.",category:"Blusas",gender:"Feminino",price:169.9,sizes:["P","M","G"],colors:[{name:"Creme",hex:"#dfd4c2"},{name:"Rosa",hex:"#bd9290"}],stock:13,image:photo("photo-1594633312681-425c7b97ccd1"),featured:true},
  {id:"uc-011",name:"Conjunto Linho Alma",description:"Conjunto coordenado para um look pronto e sem esforço.",category:"Conjuntos",gender:"Feminino",price:329.9,sizes:["P","M","G"],colors:[{name:"Areia",hex:"#d7c6ab"},{name:"Verde sálvia",hex:"#aab09a"}],stock:6,image:photo("photo-1594633312681-425c7b97ccd1"),featured:true},
  {id:"uc-012",name:"Jeans Mom Fit",description:"Cintura alta e modelagem confortável em denim macio.",category:"Calças jeans",gender:"Feminino",price:229.9,sizes:["36","38","40","42","44"],colors:[{name:"Denim",hex:"#50617b"},{name:"Claro",hex:"#a2aab0"}],stock:10,image:photo("photo-1541099649105-f69ad21f3246"),isNew:true},
  {id:"uc-013",name:"Camisa Oversized",description:"Uma camada versátil com personalidade e caimento leve.",category:"Camisas",gender:"Feminino",price:189.9,sizes:["P","M","G"],colors:[{name:"Listrado",hex:"#dbd7cc"},{name:"Azul",hex:"#687f98"}],stock:15,image:photo("photo-1598554747436-c9293d6a588f"),featured:true},
  {id:"uc-014",name:"Bolsa Tiracolo Siena",description:"Design minimalista em material resistente para o dia a dia.",category:"Acessórios",gender:"Feminino",price:159.9,sizes:["Único"],colors:[{name:"Caramelo",hex:"#9a6241"},{name:"Preto",hex:"#252320"}],stock:5,image:photo("photo-1584917865442-de89df76afd3"),isNew:true},
  {id:"uc-015",name:"Bermuda Breeze",description:"Sarja de algodão com corte confortável e acabamento clean.",category:"Bermudas",gender:"Feminino",price:129.9,sizes:["P","M","G"],colors:[{name:"Areia",hex:"#d3c4a8"},{name:"Oliva",hex:"#7e8061"}],stock:12,image:photo("photo-1598554747436-c9293d6a588f")},
  {id:"uc-016",name:"Vestido Longo Aurora",description:"Silhueta fluida e tecido leve para dias especiais.",category:"Vestidos",gender:"Feminino",price:289.9,sizes:["PP","P","M","G"],colors:[{name:"Estampado",hex:"#b78172"},{name:"Preto",hex:"#252320"}],stock:4,image:photo("photo-1612336307429-8a898d10e223"),isNew:true}
];

export function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error(`Não foi possível ler ${key} do armazenamento local.`, error);
    return fallback;
  }
}

export function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getProducts() {
  const saved = readStorage(STORAGE.products, null);
  if (Array.isArray(saved)) return applyCatalogUpdates(saved);
  saveStorage(STORAGE.products, SEED_PRODUCTS);
  return [...SEED_PRODUCTS];
}

export function applyCatalogUpdates(products) {
  return products.map((product) => product.id === "uc-001" && product.price === 89.9 && product.oldPrice === 109.9
    ? {...product, price:65, oldPrice:89.9}
    : product);
}

export function formatPrice(value) {
  return new Intl.NumberFormat("pt-BR", {style:"currency",currency:"BRL"}).format(Number(value) || 0);
}

export function cartTotal(items) {
  return items.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0);
}
