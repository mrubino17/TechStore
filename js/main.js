(() => {
  const grid=document.querySelector("#product-grid");
  if(!grid||!Array.isArray(window.TECHSTORE_PRODUCTS))return;
  const { escapeHtml: esc, safeUrl } = window.TechStoreSafe;
  let activeFilter="Todos";
  const sortSelect=document.querySelector("#sort-products");
  const money=new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
  function renderProducts(){
    let products=[...window.TECHSTORE_PRODUCTS];
    if(activeFilter!=="Todos")products=products.filter(product=>product.category===activeFilter);
    if(sortSelect.value==="price-asc")products.sort((a,b)=>a.price-b.price);
    if(sortSelect.value==="price-desc")products.sort((a,b)=>b.price-a.price);
    grid.innerHTML=products.map(product=>`
      <article class="product-card"><a class="home-card-link" href="pages/product.html?id=${encodeURIComponent(String(product.id))}">
        <div class="product-image ${safeUrl(product.image)?"has-product-image":""}"><span class="product-badge">${esc(product.badge)}</span>${safeUrl(product.image)?`<img class="product-photo" src="${esc(safeUrl(product.image))}" alt="${esc(product.name)}" loading="lazy" onerror="this.remove()">`:`<span class="product-art">${esc(product.art)}</span>`}</div>
        <div class="product-info"><span class="product-category">${esc(product.category.toUpperCase())}</span><h3>${esc(product.name)}</h3><p class="product-spec">${esc(product.spec)}</p><div class="product-price">${money.format(product.price)}</div><span class="product-link">Ver producto <span>↗</span></span></div>
      </a></article>`).join("");
    if(!products.length)grid.innerHTML='<p class="empty-state">No hay productos en esta categoría.</p>';
  }
  document.querySelectorAll(".filter-tab").forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.filter;document.querySelectorAll(".filter-tab").forEach(tab=>tab.classList.toggle("active",tab===button));renderProducts();}));
  sortSelect.addEventListener("change",renderProducts);
  document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{activeFilter=card.dataset.category;document.querySelectorAll(".filter-tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.filter===activeFilter));renderProducts();}));
  const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");});
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
  renderProducts();

  // Progressive reveal: elements animate only when they enter the viewport.
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){
    document.documentElement.classList.add("js-motion");
    const revealTargets=document.querySelectorAll(".category-card,.product-card,.store-benefit,.brand-strip,.build-banner");
    revealTargets.forEach((element,index)=>{
      element.classList.add("motion-reveal");
      element.style.animationDelay=(Math.min(index%4,3)*90)+"ms";
    });
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
    revealTargets.forEach(element=>observer.observe(element));
  }
})();