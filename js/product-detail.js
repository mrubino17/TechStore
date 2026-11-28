(() => {
  const products=window.TECHSTORE_PRODUCTS||[];
  const params=new URLSearchParams(window.location.search);
  const product=products.find(item=>item.id===Number(params.get("id")));
  const root=document.querySelector("#product-detail");
  const money=new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
  if(!root)return;
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  if(!product){
    root.innerHTML='<div class="empty-catalog"><strong>No encontramos ese producto.</strong><p>Volvé al catálogo para seguir explorando.</p><a class="button button-primary" href="catalog.html">Ir al catálogo ↗</a></div>';
    return;
  }
  document.title=product.name+" — TechStore";
  document.querySelector("#breadcrumb-product").textContent=product.name;
  const specs=product.specs.map(([label,value])=>`<div class="spec-row"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");
  root.innerHTML=`
    <section class="detail-main">
      <div class="detail-gallery">
        <div class="detail-image ${product.image?"has-product-image":""}"><span class="product-badge">${escapeHtml(product.badge)}</span>${product.image?`<img class="detail-photo" src="${product.image}" alt="${escapeHtml(product.name)}" onerror="this.remove()">`:`<span class="detail-art">${escapeHtml(product.art)}</span>`}<span class="detail-image-caption">TECHSTORE / HARDWARE INDEX</span></div>
        <div class="gallery-thumbs"><button class="gallery-thumb active" type="button" aria-label="Vista principal">VISTA</button><button class="gallery-thumb" type="button" aria-label="Vista de especificaciones">SPECS</button><button class="gallery-thumb" type="button" aria-label="Vista de compatibilidad">BUILD</button></div>
      </div>
      <div class="detail-copy">
        <p class="eyebrow">${escapeHtml(product.category.toUpperCase())} / ${escapeHtml(product.brand.toUpperCase())}</p>
        <h1>${escapeHtml(product.name)}</h1>
        <p class="detail-summary">${escapeHtml(product.description)}</p>
        <div class="detail-price-label">PRECIO DE REFERENCIA DEL PROTOTIPO</div><div class="detail-price">${money.format(product.price)}</div>
        <div class="detail-status"><span></span> Producto de demostración · Sin stock real</div>
        <a class="button button-primary detail-back" href="catalog.html">Seguir explorando <span>↗</span></a>
        <p class="detail-disclaimer">Este prototipo no vende productos ni procesa pedidos o pagos. Los precios y datos son ilustrativos.</p>
      </div>
    </section>
    <section class="detail-information">
      <div class="specification-panel"><p class="eyebrow">TECHNICAL OVERVIEW</p><h2>Especificaciones <span>técnicas.</span></h2><dl class="spec-list">${specs}</dl></div>
      <aside class="compatibility-panel"><p class="eyebrow">BUILD CHECK</p><h2>Antes de <span>elegir.</span></h2><p>${escapeHtml(product.compatibility)}</p><div class="compatibility-note"><strong>Importante</strong><span>La compatibilidad final depende del modelo exacto y de las especificaciones oficiales de cada fabricante. Verificá siempre la documentación antes de comprar o ensamblar.</span></div></aside>
    </section>`;
  const related=products.filter(item=>item.id!==product.id&&item.category===product.category).slice(0,4);
  const fallback=products.filter(item=>item.id!==product.id&&!related.some(r=>r.id===item.id)).slice(0,4-related.length);
  const recommendations=[...related,...fallback].slice(0,4);
  document.querySelector("#related-products").innerHTML=recommendations.map(item=>`
    <article class="product-card"><a href="product.html?id=${item.id}" class="related-card-link"><div class="product-image ${item.image?"has-product-image":""}"><span class="product-badge">${escapeHtml(item.badge)}</span>${item.image?`<img class="product-photo" src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.remove()">`:`<span class="product-art">${escapeHtml(item.art)}</span>`}</div><div class="product-info"><span class="product-category">${escapeHtml(item.category.toUpperCase())}</span><h3>${escapeHtml(item.name)}</h3><p class="product-spec">${escapeHtml(item.spec)}</p><div class="product-price">${money.format(item.price)}</div><span class="product-link">Ver producto <span>↗</span></span></div></a></article>`).join("");
  document.querySelectorAll(".gallery-thumb").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll(".gallery-thumb").forEach(item=>item.classList.toggle("active",item===button));
    const panel=document.querySelector(".detail-image");
    const photo=panel.querySelector(".detail-photo");
    const view=button.textContent.trim();
    panel.classList.toggle("photo-hidden",view!=="VISTA");
    panel.querySelector(".detail-image-caption").textContent=view==="SPECS"?"TECHNICAL SPECIFICATIONS":view==="BUILD"?"COMPATIBILITY OVERVIEW":"TECHSTORE / HARDWARE INDEX";
  }));
  const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
})();