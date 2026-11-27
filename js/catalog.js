(() => {
  const grid = document.querySelector("#catalog-grid");
  const products = window.TECHSTORE_PRODUCTS || [];
  if (!grid) return;
  const $ = id => document.getElementById(id);
  const controls = ["search-products","filter-category","filter-brand","filter-socket","filter-memory","filter-price","catalog-sort"];
  const money = new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
  const unique = key => [...new Set(products.map(p=>p[key]).filter(Boolean))].sort();
  unique("brand").forEach(value => $("filter-brand").add(new Option(value,value)));
  unique("socket").forEach(value => $("filter-socket").add(new Option(value,value)));

  function render() {
    const query = $("search-products").value.trim().toLowerCase();
    const category = $("filter-category").value;
    const brand = $("filter-brand").value;
    const socket = $("filter-socket").value;
    const memory = $("filter-memory").value;
    const maxPrice = Number($("filter-price").value);
    let visible = products.filter(p =>
      (!query || (p.name+" "+p.brand+" "+p.spec).toLowerCase().includes(query)) &&
      (!category || p.category===category) &&
      (!brand || p.brand===brand) &&
      (!socket || p.socket===socket) &&
      (!memory || p.memory===memory) &&
      p.price<=maxPrice
    );
    const sort = $("catalog-sort").value;
    if (sort==="price-asc") visible.sort((a,b)=>a.price-b.price);
    if (sort==="price-desc") visible.sort((a,b)=>b.price-a.price);
    if (sort==="name") visible.sort((a,b)=>a.name.localeCompare(b.name));
    $("result-count").textContent = visible.length+" productos encontrados";
    $("price-output").textContent = maxPrice>=1000000 ? "Sin límite" : money.format(maxPrice);
    grid.innerHTML = visible.map(p=>`
      <article class="product-card">
        <div class="product-image"><span class="product-badge">${p.badge}</span><span class="product-art">${p.art}</span></div>
        <div class="product-info"><span class="product-category">${p.category.toUpperCase()} · ${p.brand.toUpperCase()}</span>
          <h3>${p.name}</h3><p class="product-spec">${p.spec}<br>${p.socket ? "Plataforma: "+p.socket : ""}</p>
          <div class="product-price">${money.format(p.price)}</div><span class="product-link">Producto de demostración <span>↗</span></span>
        </div>
      </article>`).join("");
    if (!visible.length) grid.innerHTML='<div class="empty-catalog"><strong>No encontramos productos.</strong><p>Probá cambiar o limpiar los filtros.</p></div>';
  }
  controls.forEach(id => $(id).addEventListener(id==="search-products"?"input":"change",render));
  $("clear-filters").addEventListener("click",()=>{
    controls.forEach(id=>{const el=$(id);if(id==="filter-price")el.value=1000000;else if(id==="catalog-sort")el.value="featured";else el.value="";});
    render();
  });
  const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
  render();
})();