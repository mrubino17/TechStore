(() => {
  const grid = document.querySelector("#catalog-grid");
  const products = window.TECHSTORE_PRODUCTS || [];
  const { escapeHtml: esc, safeUrl } = window.TechStoreSafe;
  if (!grid) return;
  const $ = id => document.getElementById(id);
  const controls = ["search-products","filter-category","filter-brand","filter-socket","filter-memory","filter-price","catalog-sort"];
  const money = new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get("category");
  if (categoryParam && [...$("filter-category").options].some(option => option.value === categoryParam || option.text === categoryParam)) {
    $("filter-category").value = categoryParam;
  }
  if (params.get("q")) $("search-products").value = params.get("q");
  const unique = key => [...new Set(products.map(p=>p[key]).filter(Boolean))].sort();
  unique("brand").forEach(value => $("filter-brand").add(new Option(value,value)));
  unique("socket").forEach(value => $("filter-socket").add(new Option(value,value)));

  const labels = {
    "search-products":"Búsqueda","filter-category":"Categoría","filter-brand":"Fabricante",
    "filter-socket":"Plataforma / conexión","filter-memory":"Memoria"
  };
  const currentValue = id => {
    const el=$(id);
    if(id==="filter-price") return Number(el.value)>=1000000 ? "" : money.format(Number(el.value));
    if(id==="search-products") return el.value.trim();
    return el.value;
  };
  function renderChips() {
    const active = controls.filter(id=>id!=="catalog-sort" && currentValue(id));
    const host=$("active-filters");
    host.hidden=!active.length;
    host.innerHTML=active.map(id=>`<button type="button" class="filter-chip" data-clear="${esc(id)}"><span>${esc(labels[id]||"Precio")}:</span> ${esc(currentValue(id))} <b aria-hidden="true">×</b><span class="sr-only">Quitar filtro</span></button>`).join("");
    host.querySelectorAll("[data-clear]").forEach(button=>button.addEventListener("click",()=>{
      const id=button.dataset.clear;
      if(id==="filter-price") $(id).value=1000000; else $(id).value="";
      render();
    }));
  }
  function render() {
    const query=$("search-products").value.trim().toLowerCase();
    const category=$("filter-category").value,brand=$("filter-brand").value;
    const socket=$("filter-socket").value,memory=$("filter-memory").value;
    const maxPrice=Number($("filter-price").value);
    let visible=products.filter(p=>
      (!query||(p.name+" "+p.brand+" "+p.spec).toLowerCase().includes(query)) &&
      (!category||p.category===category) && (!brand||p.brand===brand) &&
      (!socket||p.socket===socket) && (!memory||p.memory===memory) && p.price<=maxPrice
    );
    const sort=$("catalog-sort").value;
    if(sort==="price-asc")visible.sort((a,b)=>a.price-b.price);
    if(sort==="price-desc")visible.sort((a,b)=>b.price-a.price);
    if(sort==="name")visible.sort((a,b)=>a.name.localeCompare(b.name));
    $("result-count").textContent=visible.length===1?"1 producto encontrado":visible.length+" productos encontrados";
    $("price-output").textContent=maxPrice>=1000000?"Sin límite":money.format(maxPrice);
    grid.innerHTML=visible.map(p=>`
      <article class="product-card"><a class="catalog-card-link" href="product.html?id=${encodeURIComponent(String(p.id))}">
        <div class="product-image ${safeUrl(p.image)?"has-product-image":""}"><span class="product-badge">${esc(p.badge)}</span>${safeUrl(p.image)?`<img class="product-photo" src="${esc(safeUrl(p.image))}" alt="${esc(p.name)}" loading="lazy" onerror="this.remove()">`:`<span class="product-art">${esc(p.art)}</span>`}</div>
        <div class="product-info"><span class="product-category">${esc(p.category.toUpperCase())} · ${esc(p.brand.toUpperCase())}</span><h3>${esc(p.name)}</h3><p class="product-spec">${esc(p.spec)}<br>${p.socket?"Plataforma: "+esc(p.socket):""}</p><div class="product-price">${money.format(p.price)}</div><span class="product-link">Ver producto <span>↗</span></span></div>
      </a></article>`).join("");
    if(!visible.length)grid.innerHTML='<div class="empty-catalog"><strong>No encontramos productos.</strong><p>Probá cambiar o limpiar los filtros para ampliar la búsqueda.</p><button class="button button-primary" id="empty-clear" type="button">Limpiar filtros</button></div>';
    $("empty-clear")?.addEventListener("click",clearFilters);
    renderChips();
  }
  function clearFilters(){
    controls.forEach(id=>{const el=$(id);if(id==="filter-price")el.value=1000000;else if(id==="catalog-sort")el.value="featured";else el.value="";});
    render();
  }
  controls.forEach(id=>$(id).addEventListener(id==="search-products"?"input":"change",render));
  $("clear-filters").addEventListener("click",clearFilters);
  const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
  render();
})();