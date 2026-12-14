(() => {
  const products = window.TECHSTORE_PRODUCTS || [];
  const params = new URLSearchParams(window.location.search);
  const product = products.find(item => item.id === Number(params.get("id")));
  const root = document.querySelector("#product-detail");
  const money = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const safeUrl = window.TechStoreSafe.safeUrl;
  const safeUrl = window.TechStoreSafe.safeUrl;
  if (!root) return;

  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  if (!product) {
    root.innerHTML = '<div class="empty-catalog"><strong>No encontramos ese producto.</strong><p>Volvé al catálogo para seguir explorando.</p><a class="button button-primary" href="catalog.html">Ir al catálogo ↗</a></div>';
    return;
  }

  document.title = product.name + " — TechStore";
  document.querySelector("#breadcrumb-product").textContent = product.name;

  const specs = (product.specs || []).map(([label, value]) => `
    <div class="spec-row"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>
  `).join("");

  const quickSpecs = (product.specs || []).slice(0, 4).map(([label, value], index) => `
    <div class="quick-spec">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `).join("");

  const imageMarkup = safeUrl(product.image)
    ? `<img class="detail-photo" src="${escapeHtml(safeUrl(product.image))}" alt="${escapeHtml(product.name)}" onerror="this.remove();this.parentElement.classList.remove('has-product-image');">`
    : `<span class="detail-art">${escapeHtml(product.art)}</span>`;

  root.innerHTML = `
    <section class="detail-main">
      <div class="detail-gallery">
        <div class="detail-image ${safeUrl(product.image) ? "has-product-image" : ""}" data-view="VISTA">
          <span class="product-badge">${escapeHtml(product.badge)}</span>
          <div class="detail-view-panel" id="gallery-view-panel" role="tabpanel" aria-labelledby="gallery-tab-product" tabindex="0">${imageMarkup}</div>
          <div class="detail-image-overlay"><span>TECHSTORE / PRODUCT FILE</span><strong>01 <i>/</i> 03</strong></div>
        </div>
        <div class="gallery-thumbs" role="tablist" aria-label="Vistas de la ficha">
          <button class="gallery-thumb active" type="button" role="tab" id="gallery-tab-product" aria-controls="gallery-view-panel" aria-selected="true" tabindex="0" data-view="VISTA">01 · PRODUCTO</button>
          <button class="gallery-thumb" type="button" role="tab" id="gallery-tab-specs" aria-controls="gallery-view-panel" aria-selected="false" tabindex="-1" data-view="SPECS">02 · SPECS</button>
          <button class="gallery-thumb" type="button" role="tab" id="gallery-tab-build" aria-controls="gallery-view-panel" aria-selected="false" tabindex="-1" data-view="BUILD">03 · BUILD</button>
        </div>
        <p class="gallery-caption">Imagen ilustrativa del producto · Consultá siempre el modelo exacto del fabricante.</p>
      </div>

      <div class="detail-copy">
        <div class="detail-kicker"><span>${escapeHtml(product.category.toUpperCase())}</span><i></i><span>${escapeHtml(product.brand.toUpperCase())}</span></div>
        <p class="eyebrow">HARDWARE SELECTION / TS-${String(product.id).padStart(3, "0")}</p>
        <h1>${escapeHtml(product.name)}</h1>
        <p class="detail-summary">${escapeHtml(product.description)}</p>
        <div class="detail-highlights">${quickSpecs}</div>
        <div class="detail-purchase-panel">
          <div class="detail-price-block">
            <span class="detail-price-label">PRECIO DE REFERENCIA</span>
            <strong class="detail-price">${money.format(product.price)}</strong>
            <span class="detail-price-footnote">Valor ficticio de esta demo · No es una oferta vigente</span>
          </div>
          <div class="detail-demo-status"><span></span><div><strong>Producto de demostración</strong><small>Sin stock ni operación comercial</small></div></div>
          <a class="button button-primary detail-builder-cta" href="pc-builder.html">Explorar en PC Builder <span>↗</span></a>
          <a class="detail-catalog-link" href="catalog.html">Volver al catálogo</a>
        </div>
        <div class="detail-assurances">
          <div><span class="assurance-icon">⌁</span><p><strong>Datos técnicos</strong><small>Información orientativa</small></p></div>
          <div><span class="assurance-icon">⌖</span><p><strong>Compatibilidad</strong><small>Requiere verificación</small></p></div>
        </div>
      </div>
    </section>

    <section class="detail-information" id="product-specifications">
      <div class="specification-panel">
        <div class="detail-section-heading"><div><p class="eyebrow">TECHNICAL DATA / 01</p><h2>Ficha <span>técnica.</span></h2></div><span class="section-index">01 — 02</span></div>
        <p class="spec-intro">Características principales del modelo presentado. Confirmá cada dato con la ficha oficial del fabricante.</p>
        <dl class="spec-list">${specs}</dl>
      </div>
      <aside class="compatibility-panel" id="product-compatibility">
        <div class="detail-section-heading"><div><p class="eyebrow">BUILD CHECK / 02</p><h2>Antes de <span>elegir.</span></h2></div><span class="section-index">02 — 02</span></div>
        <p>${escapeHtml(product.compatibility)}</p>
        <div class="compatibility-checklist">
          <strong>Qué conviene revisar</strong>
          <ul>
            <li>Modelo exacto y revisión del componente.</li>
            <li>Compatibilidad con el resto del equipo.</li>
            <li>Requisitos de espacio, conexión y alimentación.</li>
          </ul>
        </div>
        <div class="compatibility-note"><strong>Importante</strong><span>Esta orientación no reemplaza la validación técnica. Consultá la documentación oficial antes de comprar o ensamblar.</span></div>
      </aside>
    </section>`;

  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 4);
  const fallback = products.filter(item => item.id !== product.id && !related.some(match => match.id === item.id)).slice(0, 4 - related.length);
  const recommendations = [...related, ...fallback].slice(0, 4);
  document.querySelector("#related-products").innerHTML = recommendations.map(item => `
    <article class="product-card">
      <a href="product.html?id=${item.id}" class="related-card-link">
        <div class="product-image ${safeUrl(item.image) ? "has-product-image" : ""}">
          <span class="product-badge">${escapeHtml(item.badge)}</span>
          ${safeUrl(item.image) ? `<img class="product-photo" src="${escapeHtml(safeUrl(item.image))}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.remove();this.parentElement.classList.remove('has-product-image');">` : `<span class="product-art">${escapeHtml(item.art)}</span>`}
        </div>
        <div class="product-info">
          <span class="product-category">${escapeHtml(item.category.toUpperCase())}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p class="product-spec">${escapeHtml(item.spec)}</p>
          <div class="product-price">${money.format(item.price)}</div>
          <span class="product-link">Ver producto <span>↗</span></span>
        </div>
      </a>
    </article>`).join("");

  const tabs = [...document.querySelectorAll(".gallery-thumb")];
  const panel = document.querySelector("#gallery-view-panel");
  const views = {
    VISTA() {
      panel.setAttribute("aria-labelledby", "gallery-tab-product");
      panel.replaceChildren();
      if (safeUrl(product.image)) {
        const image = document.createElement("img");
        image.className = "detail-photo";
        image.src = safeUrl(product.image);
        image.alt = String(product.name || "");
        image.addEventListener("error", () => {
          image.remove();
          const art = document.createElement("span");
          art.className = "detail-art";
          art.textContent = String(product.art || "");
          panel.append(art);
        }, { once: true });
        panel.append(image);
      } else {
        const art = document.createElement("span");
        art.className = "detail-art";
        art.textContent = String(product.art || "");
        panel.append(art);
      }
    },
    SPECS() {
      panel.setAttribute("aria-labelledby", "gallery-tab-specs");
      const heading = document.createElement("h3");
      heading.textContent = "Especificaciones técnicas";
      const list = document.createElement("dl");
      list.className = "gallery-spec-list";
      (product.specs || []).forEach(([label, value]) => {
        const row = document.createElement("div");
        row.className = "gallery-spec-row";
        const dt = document.createElement("dt");
        dt.textContent = label;
        const dd = document.createElement("dd");
        dd.textContent = value;
        row.append(dt, dd);
        list.append(row);
      });
      panel.replaceChildren(heading, list);
    },
    BUILD() {
      panel.setAttribute("aria-labelledby", "gallery-tab-build");
      const heading = document.createElement("h3");
      heading.textContent = "Compatibilidad y verificaciones";
      const description = document.createElement("p");
      description.textContent = product.compatibility || "No hay información de compatibilidad disponible.";
      const note = document.createElement("p");
      note.className = "gallery-build-note";
      note.textContent = "Verificá el modelo exacto, dimensiones, conexiones, alimentación y documentación oficial. Esta orientación no garantiza compatibilidad.";
      panel.replaceChildren(heading, description, note);
    }
  };
  function activate(tab, focus = false) {
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    views[tab.dataset.view]?.();
    const overlay = document.querySelector(".detail-image-overlay");
    const view = tab.dataset.view;
    overlay.querySelector("span").textContent = view === "SPECS" ? "TECHNICAL SPECIFICATIONS" : view === "BUILD" ? "COMPATIBILITY OVERVIEW" : "TECHSTORE / PRODUCT FILE";
    overlay.querySelector("strong").textContent = (view === "VISTA" ? "01" : view === "SPECS" ? "02" : "03") + " / 03";
    overlay.classList.toggle("is-centered", view !== "VISTA");
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  });
  activate(tabs[0]);

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
})();