# TechStore

**Gaming hardware & PC components — frontend e-commerce concept.**

TechStore is a dark, gaming-oriented storefront concept focused on PC enthusiasts. It explores how a specialist hardware store can present components, technical specifications and product categories through a clear shopping experience.

The project is being developed as an independent frontend prototype before any potential WordPress and WooCommerce implementation.

## Visual Direction

- Dark graphite and deep navy interface.
- Electric blue accents and restrained technical details.
- Product-first layouts inspired by premium PC hardware.
- Responsive design for desktop and mobile.

## Current Features

- Responsive homepage and mobile navigation.
- Hardware categories for GPUs, CPUs, RAM and peripherals.
- JavaScript product catalog with category, brand, platform, memory and price filters.
- Catalog sorting and product search.
- Individual product detail pages with specifications and compatibility notes.
- PC Builder with component selection, estimated total, and illustrative checks for CPU socket, RAM type, motherboard form factor, GPU clearance, PCIe power connectors and PSU capacity.
- Related product recommendations.
- Responsive layouts for desktop and mobile.

## Project Structure

```
TechStore/
├── index.html
├── pages/
│   ├── catalog.html
│   ├── product.html
│   └── pc-builder.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── catalog.js
│   ├── product-detail.js
│   ├── pc-builder.js
│   └── products.js
└── README.md
```

## Technology

- Semantic HTML5
- CSS3
- Vanilla JavaScript

## Future Development

- More complete component attribute data and verified compatibility sources.
- Verified manufacturer specifications and compatibility data.
- Product photography integrated into homepage cards, catalog cards, product detail pages and related-product cards.
- Potential WordPress + WooCommerce implementation using product attributes and taxonomies.

## Product Image Sources

Product photos are loaded from manufacturer-hosted image assets (MSI, AMD, Kingston, Corsair, HyperX and Logitech). They are remote references rather than files stored in this repository, so availability depends on each manufacturer CDN and its image-use terms. Product data and prices remain illustrative.

## Demo

The static prototype is published with GitHub Pages: [Open TechStore](https://mrubino17.github.io/TechStore/).

The deployment is automated through GitHub Actions whenever changes are pushed to `main`.

## Project Status

**Homepage, interactive catalog, dynamic product detail pages and PC Builder with extended compatibility checks implemented.**

This is a concept project. Product names, specifications and prices are illustrative and do not represent current commercial offers. Compatibility notes and PC Builder checks are general guidance. Builder-only dimensions, connector counts and power figures are illustrative sample data, not verified manufacturer specifications. The prototype is not a live store and does not process orders or payments.

## Part of MR Web Lab

TechStore is an independent concept developed as part of [MR Web Lab](https://github.com/mrubino17/MR-Web-Lab), a space for website design, prototyping and technical experimentation.

---

**Marco Rubino** · [GitHub](https://github.com/mrubino17)
