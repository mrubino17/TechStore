(() => {
  const grid = document.querySelector("#product-grid");
  if (!grid || !Array.isArray(window.TECHSTORE_PRODUCTS)) return;
  let activeFilter = "Todos";
  const sortSelect = document.querySelector("#sort-products");
  const money = new Intl.NumberFormat("es-AR", {style:"currency",currency:"ARS",maximumFractionDigits:0});

  function renderProducts() {
    let products = [...window.TECHSTORE_PRODUCTS];
    if (activeFilter !== "Todos") products = products.filter(product => product.category === activeFilter);
    if (sortSelect.value === "price-asc") products.sort((a,b) => a.price-b.price);
    if (sortSelect.value === "price-desc") products.sort((a,b) => b.price-a.price);
    grid.innerHTML = products.map(product => `
      <article class="product-card">
        <div class="product-image"><span class="product-badge">${product.badge}</span><span class="product-art">${product.art}</span></div>
        <div class="product-info">
          <span class="product-category">${product.category.toUpperCase()}</span>
          <h3>${product.name}</h3>
          <p class="product-spec">${product.spec}</p>
          <div class="product-price">${money.format(product.price)}</div>
          <a class="product-link" href="pages/catalog.html" aria-label="Explorar catálogo de ${product.name}">Ver en catálogo <span>↗</span></a>
        </div>
      </article>`).join("");
    if (!products.length) grid.innerHTML = '<p class="empty-state">No hay productos en esta categoría.</p>';
  }

  document.querySelectorAll(".filter-tab").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active", tab === button));
      renderProducts();
    });
  });
  sortSelect.addEventListener("change", renderProducts);

  document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      activeFilter = card.dataset.category;
      document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.filter === activeFilter));
      renderProducts();
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
  renderProducts();
})();