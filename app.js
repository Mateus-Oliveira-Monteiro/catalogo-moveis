// ============================================================
// CATÁLOGO — edite aqui nomes, preços, descrições e fotos.
// price: número = valor em reais | 0 = presente | null = a combinar
// photos: lista de arquivos dentro da pasta img/ (vazia = sem foto)
// ============================================================
const ITEMS = [
  // Quarto
  { id: "guarda-roupas", room: "Quarto", name: "Guarda-roupas branco com espelho", price: 400,
    desc: "Guarda-roupas branco com portas de correr, uma delas com espelho de corpo inteiro. Tem nichos, cabideiro e gavetas.",
    photos: ["guarda-roupas.jpg"] },
  { id: "guarda-roupas-2", room: "Quarto", name: "Guarda-roupas amadeirado", price: 200,
    desc: "Guarda-roupas amadeirado com 4 portas e 3 gavetas (uma com chave).", photos: ["guarda-roupas-2.jpg"] },
  { id: "cama-colchao", room: "Quarto", name: "Cama + colchão", price: 800,
    desc: "Cama de madeira maciça com cabeceira trabalhada, acompanha o colchão.",
    photos: ["cama-colchao.jpg"] },
  { id: "cama-casal", room: "Quarto", name: "Cama de casal + colchão", price: 750,
    desc: "Cama box de casal, acompanha o colchão.", photos: ["cama-casal.jpg"] },
  { id: "criado-mudo", room: "Quarto", name: "Criado-mudo com gaveta", price: 80,
    desc: "Criado-mudo amadeirado com duas gavetas, puxadores metálicos e pés pretos.",
    photos: ["criado-mudo.jpg"] },
  { id: "mesinha-puff", room: "Quarto", name: "Mesinha com puff", price: 50,
    desc: "Mesinha branca com puff quadrado que encaixa embaixo. Ótima como escrivaninha ou cabeceira.",
    photos: ["mesinha-puff.jpg"] },
  { id: "ventilador", room: "Quarto", name: "Ventilador", price: 50,
    desc: "Ventilador de chão quadrado branco, com 3 velocidades, timer e grade giratória.", photos: ["ventilador.jpg"] },
  { id: "mesa", room: "Quarto", name: "Mesa", price: 50,
    desc: "Mesa de escritório com tampo branco e pés de metal. Ótima para home office ou setup de PC.", photos: ["mesa.jpg"] },
  { id: "cadeira-escritorio", room: "Quarto", name: "Cadeira de escritório", price: 50,
    desc: "Cadeira de escritório giratória preta, com rodinhas e braços reguláveis.", photos: ["cadeira-escritorio.jpg"] },

  // Sala
  { id: "sofa-cama", room: "Sala", name: "Sofá-cama", price: 150,
    desc: "Sofá-cama com estofado listrado em tons de marrom e bege.",
    photos: ["sofa-cama.jpg"] },
  { id: "tv", room: "Sala", name: "TV LG", price: 120,
    desc: "TV LG de LED com pés de apoio.", photos: ["tv.jpg"] },
  { id: "mesa-sala", room: "Sala", name: "Mesa da sala (rack branco)", price: 100,
    desc: "Rack branco com dois tampos e pés cromados. Serve de apoio para TV e sapatos.",
    photos: ["mesa-sala.jpg"] },
  { id: "sapateira", room: "Sala", name: "Sapateira de madeira", price: 20,
    desc: "Sapateira pequena de madeira com duas prateleiras.", photos: ["sapateira.jpg"] },

  // Cozinha
  { id: "geladeira", room: "Cozinha", name: "Geladeira frost free", price: 400,
    desc: "Geladeira duplex frost free, cor branca, com painel digital na porta.",
    photos: ["geladeira.jpg"] },
  { id: "microondas", room: "Cozinha", name: "Micro-ondas Panasonic", price: 150,
    desc: "Micro-ondas Panasonic NN-ST25LW branco, com funções automáticas (arroz, pipoca, feijão etc.).",
    photos: ["microondas.jpg"] },
  { id: "mesa-cozinha", room: "Cozinha", name: "Mesa da cozinha", price: 200,
    desc: "Mesa retangular com tampo branco e estrutura escura, com banquetas brancas.",
    photos: ["mesa-cozinha.jpg"] },
  { id: "prateleiras", room: "Cozinha", name: "Estante de aço", price: 100,
    desc: "Estante de aço cinza com 6 prateleiras reguláveis. Muito espaço para mantimentos e eletros.",
    photos: ["prateleiras.jpg", "prateleiras-2.jpg"] },
  { id: "cafeteira", room: "Cozinha", name: "Cafeteira Oster", price: 50,
    desc: "Cafeteira elétrica Oster com jarra de vidro.", photos: ["cafeteira.jpg"] },
  { id: "filtro", room: "Cozinha", name: "Filtro Hidrofiltros", price: 100,
    desc: "Purificador de água Hidrofiltros branco, de parede.", photos: ["filtro.jpg"] },
  { id: "utensilios", room: "Cozinha", name: "Utensílios de cozinha", price: 0,
    desc: "Conchas, espátulas, facas, ralador, talheres e outros utensílios.",
    photos: ["utensilios.jpg"] },
  { id: "panelas", room: "Cozinha", name: "Panelas", price: 0,
    desc: "Conjunto de panelas variadas, panela de pressão e frigideiras.",
    photos: ["panelas.jpg"] },
  { id: "sanduicheira", room: "Cozinha", name: "Sanduicheira", price: 0,
    desc: "Sanduicheira e grill Multilaser preta, 127V.", photos: ["sanduicheira.jpg"] },
  { id: "liquidificador", room: "Cozinha", name: "Liquidificador Britânia", price: 0,
    desc: "Liquidificador Britânia 600W com copo.", photos: ["liquidificador.jpg"] },

  // Lavanderia e banheiro
  { id: "maquina-de-lavar", room: "Lavanderia e banheiro", name: "Máquina de lavar Consul 9 kg", price: 800,
    desc: "Lavadora Consul de 9 kg, abertura superior.", photos: ["maquina-de-lavar.jpg"] },
  { id: "coisas-de-pia", room: "Lavanderia e banheiro", name: "Coisas de pia", price: 0,
    desc: "Prateleira preta de baixo da pia, caixas organizadoras e cesto de roupa.",
    photos: ["coisas-de-pia.jpg"] },
  { id: "estante-lavanderia", room: "Lavanderia e banheiro", name: "Estante da lavanderia", price: 0,
    desc: "Estante de plástico colorida com 3 prateleiras, boa para produtos de limpeza.",
    photos: ["estante-lavanderia.jpg"] },
  { id: "toalheiros", room: "Lavanderia e banheiro", name: "Toalheiros", price: 0,
    desc: "Dois toalheiros de inox de parede.", photos: ["toalheiros.jpg"] },
  { id: "lixeira", room: "Lavanderia e banheiro", name: "Lixeira", price: 0,
    desc: "Lixeira preta grande com tampa.", photos: ["lixeira.jpg"] },

  // Área externa
  { id: "churrasqueira", room: "Área externa", name: "Churrasqueira", price: 100,
    desc: "Churrasqueira portátil de ferro com grelha e cabo de madeira.",
    photos: ["churrasqueira.jpg"] },
];

// ============================================================

const STORAGE_KEY = "catalogo-selecionados";
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });
const priceLabel = (p) => (p === 0 ? "Presente" : p === null ? "A combinar" : brl(p));

let selected = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  saved.forEach((id) => ITEMS.some((i) => i.id === id) && selected.add(id));
} catch (_) {}

let activeRoom = "Todos";

const $ = (id) => document.getElementById(id);
const grid = $("grid");

function renderFilters() {
  const rooms = ["Todos", ...new Set(ITEMS.map((i) => i.room))];
  $("filters").innerHTML = rooms
    .map((r) => `<button class="chip" type="button" aria-pressed="${r === activeRoom}" data-room="${r}">${r}</button>`)
    .join("");
}

function renderGrid() {
  const list = activeRoom === "Todos" ? ITEMS : ITEMS.filter((i) => i.room === activeRoom);
  grid.innerHTML = list
    .map((item) => {
      const sel = selected.has(item.id);
      const photo = item.photos.length
        ? `<img src="img/${item.photos[0]}" alt="${item.name}" loading="lazy" />
           <button class="zoom" type="button" data-zoom="${item.id}">Ver foto${item.photos.length > 1 ? "s (" + item.photos.length + ")" : ""}</button>`
        : `<div class="no-photo"><span>📷</span><span>Foto em breve</span></div>`;
      const priceCls = item.price === 0 ? "gift" : item.price === null ? "ask" : "";
      return `
        <article class="card${sel ? " selected" : ""}" data-id="${item.id}" tabindex="0" role="checkbox" aria-checked="${sel}">
          <span class="check" aria-hidden="true">✓</span>
          <div class="photo">${photo}</div>
          <div class="body">
            <span class="room">${item.room}</span>
            <h2 class="name">${item.name}</h2>
            <p class="desc">${item.desc}</p>
            <div class="price ${priceCls}">${item.price === 0 ? '<span class="tag">🎁 Presente</span>' : priceLabel(item.price)}</div>
          </div>
        </article>`;
    })
    .join("");
}

function updateBar() {
  const items = ITEMS.filter((i) => selected.has(i.id));
  const total = items.reduce((s, i) => s + (i.price || 0), 0);
  const gifts = items.filter((i) => i.price === 0).length;
  const ask = items.filter((i) => i.price === null).length;

  $("count").textContent = items.length
    ? `${items.length} ${items.length === 1 ? "item selecionado" : "itens selecionados"}`
    : "Nenhum item selecionado";
  $("total").textContent = brl(total);

  const notes = [];
  if (gifts) notes.push(`${gifts} de presente`);
  if (ask) notes.push(`${ask} a combinar`);
  $("note").textContent = notes.length ? `inclui ${notes.join(" e ")}` : "";

  $("clear").disabled = $("copy").disabled = items.length === 0;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...selected])); } catch (_) {}
}

function toggle(id) {
  selected.has(id) ? selected.delete(id) : selected.add(id);
  const card = grid.querySelector(`[data-id="${id}"]`);
  if (card) {
    card.classList.toggle("selected", selected.has(id));
    card.setAttribute("aria-checked", selected.has(id));
  }
  updateBar();
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}

// Lightbox
let lb = { item: null, idx: 0 };
function openLightbox(item) {
  lb = { item, idx: 0 };
  showLb();
  $("lightbox").hidden = false;
}
function showLb() {
  const { item, idx } = lb;
  $("lbImg").src = "img/" + item.photos[idx];
  $("lbImg").alt = item.name;
  $("lbCaption").textContent = `${item.name} · ${priceLabel(item.price)}` + (item.photos.length > 1 ? ` (${idx + 1}/${item.photos.length})` : "");
  $("lbPrev").hidden = $("lbNext").hidden = item.photos.length < 2;
}
function stepLb(d) {
  if (!lb.item) return;
  lb.idx = (lb.idx + d + lb.item.photos.length) % lb.item.photos.length;
  showLb();
}
function closeLb() { $("lightbox").hidden = true; lb.item = null; }

// Events
$("filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  activeRoom = b.dataset.room;
  renderFilters();
  renderGrid();
});

grid.addEventListener("click", (e) => {
  const zoom = e.target.closest("[data-zoom]");
  if (zoom) {
    e.stopPropagation();
    openLightbox(ITEMS.find((i) => i.id === zoom.dataset.zoom));
    return;
  }
  const card = e.target.closest(".card");
  if (card) toggle(card.dataset.id);
});

grid.addEventListener("keydown", (e) => {
  const card = e.target.closest(".card");
  if (card && (e.key === " " || e.key === "Enter")) { e.preventDefault(); toggle(card.dataset.id); }
});

$("clear").addEventListener("click", () => {
  selected.clear();
  renderGrid();
  updateBar();
});

$("copy").addEventListener("click", async () => {
  const items = ITEMS.filter((i) => selected.has(i.id));
  const total = items.reduce((s, i) => s + (i.price || 0), 0);
  const text = [
    "Tenho interesse nestes itens:",
    ...items.map((i) => `• ${i.name} — ${priceLabel(i.price)}`),
    "",
    `Total: ${brl(total)}` + (items.some((i) => i.price === null) ? " (+ itens a combinar)" : ""),
  ].join("\n");
  try {
    await navigator.clipboard.writeText(text);
    toast("Lista copiada! É só colar no WhatsApp.");
  } catch (_) {
    window.prompt("Copie a lista:", text);
  }
});

$("lbClose").addEventListener("click", closeLb);
$("lbPrev").addEventListener("click", () => stepLb(-1));
$("lbNext").addEventListener("click", () => stepLb(1));
$("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLb(); });
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

renderFilters();
renderGrid();
updateBar();
