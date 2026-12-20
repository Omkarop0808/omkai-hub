(function () {
  "use strict";

  const STORAGE_KEY = "omkai_hub_custom_v1";

  // Clean monoline Lucide-style SVG icon registry (zero emojis, zero CDN dependency)
  const ICONS = {
    sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
    "sparkles-sm": '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
    award: '<circle cx="12" cy="8" r="5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8.5 12.5L7 21l5-3 5 3-1.5-8.5" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
    terminal: '<polyline points="4 17 10 11 4 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><line x1="12" y1="19" x2="20" y2="19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    wand: '<path d="M15 4l5 5L8 21l-5-5L15 4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M12 7l5 5" stroke="currentColor" stroke-width="2"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2" fill="none"/><polyline points="14 2 14 8 20 8" stroke="currentColor" stroke-width="2" fill="none"/><line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" stroke-width="2"/><line x1="8" y1="17" x2="13" y2="17" stroke="currentColor" stroke-width="2"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><polygon points="22 8 16 12 22 16 22 8" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
    clapperboard: '<rect x="3" y="8" width="18" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 8l2-4h14l2 4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9 4l-2 4M15 4l-2 4" stroke="currentColor" stroke-width="2"/>',
    scissors: '<circle cx="6" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="6" cy="18" r="3" stroke="currentColor" stroke-width="2" fill="none"/><line x1="20" y1="4" x2="8.12" y2="15.88" stroke="currentColor" stroke-width="2"/><line x1="14.47" y1="14.48" x2="20" y2="20" stroke="currentColor" stroke-width="2"/><line x1="8.12" y1="8.12" x2="12" y2="12" stroke="currentColor" stroke-width="2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/><line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/><line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" fill="none"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" stroke="currentColor" stroke-width="2" fill="none"/>',
    "graduation-cap": '<polygon points="12 3 2 9 12 15 22 9 12 3" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" stroke="currentColor" stroke-width="2" fill="none"/>',
    router: '<rect x="2" y="14" width="20" height="6" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 14v-3M12 14V9M17.5 14v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="7" cy="17" r="1" fill="currentColor"/><circle cx="11" cy="17" r="1" fill="currentColor"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14" stroke="currentColor" stroke-width="2"/><line x1="4" y1="10" x2="4" y2="3" stroke="currentColor" stroke-width="2"/><line x1="12" y1="21" x2="12" y2="12" stroke="currentColor" stroke-width="2"/><line x1="12" y1="8" x2="12" y2="3" stroke="currentColor" stroke-width="2"/><line x1="20" y1="21" x2="20" y2="16" stroke="currentColor" stroke-width="2"/><line x1="20" y1="12" x2="20" y2="3" stroke="currentColor" stroke-width="2"/><line x1="1" y1="14" x2="7" y2="14" stroke="currentColor" stroke-width="2"/><line x1="9" y1="8" x2="15" y2="8" stroke="currentColor" stroke-width="2"/><line x1="17" y1="16" x2="23" y2="16" stroke="currentColor" stroke-width="2"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke="currentColor" stroke-width="2" fill="none"/>',
    scale: '<line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" stroke-width="2"/><path d="M5 7h14M6 7l-3 7h6L6 7zM18 7l-3 7h6l-3-7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" stroke-width="2"/>',
    "play-square": '<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><polygon points="10 8 16 12 10 16 10 8" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
    palette: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="8" cy="14" r="1.3" fill="currentColor"/><circle cx="15" cy="14.5" r="1.5" fill="currentColor"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><rect x="9" y="9" width="6" height="6" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    "book-open": '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><polyline points="2 12 12 17 22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polyline points="2 17 12 22 22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "hard-drive": '<rect x="2" y="13" width="20" height="7" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 13L7 5h10l2 8" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="7" cy="16.5" r="1" fill="currentColor"/>',
    "arrow-up-right": '<line x1="7" y1="17" x2="17" y2="7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><polyline points="8 7 17 7 17 16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "arrow-up-right-sm": '<line x1="7" y1="17" x2="17" y2="7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><polyline points="8 7 17 7 17 16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "arrow-down-sm": '<line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><polyline points="6 13 12 19 18 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "chevron-down": '<polyline points="6 9 12 15 18 9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "chevron-left": '<polyline points="15 18 9 12 15 6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "chevron-right": '<polyline points="9 18 15 12 9 6" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    "shopping-bag-sm": '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" stroke-width="2" fill="none"/><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2"/><path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" stroke-width="2" fill="none"/>',
    search: '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><line x1="20" y1="20" x2="16.5" y2="16.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    check: '<polyline points="20 6 9 17 4 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="2" fill="none"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    "x-sm": '<line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    "plus-sm": '<line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>',
    "at-sign": '<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4" stroke="currentColor" stroke-width="2" fill="none"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor"/>',
  };

  function svgIcon(name, size) {
    const inner = ICONS[name] || ICONS.sparkles;
    const sz = size ? ` width="${size}" height="${size}"` : "";
    return `<svg viewBox="0 0 24 24"${sz} aria-hidden="true" focusable="false">${inner}</svg>`;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadCustomData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { products: [], resources: [] };
      const parsed = JSON.parse(raw);
      return {
        products: Array.isArray(parsed.products) ? parsed.products : [],
        resources: Array.isArray(parsed.resources) ? parsed.resources : [],
      };
    } catch {
      return { products: [], resources: [] };
    }
  }

  function saveCustomData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  const baseConfig = window.OMKAI_CONFIG || {};
  const baseProducts = Array.isArray(window.OMKAI_PRODUCTS) ? window.OMKAI_PRODUCTS : [];
  const baseResources = Array.isArray(window.OMKAI_RESOURCES) ? window.OMKAI_RESOURCES : [];

  let customData = loadCustomData();
  let activeFilter = "all";
  let searchQuery = "";
  const openIds = new Set();

  function allProducts() {
    return [...customData.products, ...baseProducts];
  }

  function allResources() {
    return [...customData.resources, ...baseResources];
  }

  // Hydrate static config elements
  function hydrateStatic() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = svgIcon(el.getAttribute("data-icon"));
    });

    const handleEl = document.getElementById("header-handle");
    const heroTag = document.getElementById("hero-handle-tag");
    const titleTop = document.getElementById("hero-title-top");
    const titleBottom = document.getElementById("hero-title-bottom");
    const tagline = document.getElementById("hero-tagline");
    const subtitle = document.getElementById("hero-subtitle");
    const avatar = document.getElementById("hero-avatar");

    if (handleEl && baseConfig.handle) handleEl.textContent = baseConfig.handle;
    if (heroTag && baseConfig.handle) heroTag.textContent = baseConfig.handle;
    if (titleTop && baseConfig.brandTop) titleTop.textContent = baseConfig.brandTop;
    if (titleBottom && baseConfig.brandBottom) titleBottom.textContent = baseConfig.brandBottom;
    if (tagline && baseConfig.taglineBadge) tagline.textContent = baseConfig.taglineBadge;
    if (subtitle && baseConfig.subtitle) subtitle.textContent = baseConfig.subtitle;
    if (avatar && baseConfig.avatar) avatar.src = baseConfig.avatar;

    const topStore = document.getElementById("top-store-link");
    const stripStore = document.getElementById("store-strip-link");
    const ig = document.getElementById("top-handle-pill");
    const fIg = document.getElementById("footer-ig");
    const fThreads = document.getElementById("footer-threads");
    const fYt = document.getElementById("footer-yt");

    if (topStore && baseConfig.gumroadStoreUrl) topStore.href = baseConfig.gumroadStoreUrl;
    if (stripStore && baseConfig.gumroadStoreUrl) stripStore.href = baseConfig.gumroadStoreUrl;
    if (ig && baseConfig.instagramUrl) ig.href = baseConfig.instagramUrl;
    if (fIg && baseConfig.instagramUrl) fIg.href = baseConfig.instagramUrl;
    if (fThreads && baseConfig.threadsUrl) fThreads.href = baseConfig.threadsUrl;
    if (fYt && baseConfig.youtubeUrl) fYt.href = baseConfig.youtubeUrl;
  }

  // Toast feedback
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  // Copy text helper
  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast("Copied to clipboard");
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = `${svgIcon("check", 14)}<span>Copied</span>`;
      setTimeout(() => {
        btn.innerHTML = original;
      }, 1500);
    }
  }

  // Render Gumroad Products
  function renderProducts() {
    const container = document.getElementById("products-list");
    const countEl = document.getElementById("products-count");
    const products = allProducts();

    countEl.textContent = `${products.length} ${products.length === 1 ? "kit" : "kits"}`;

    container.innerHTML = products
      .map((p) => {
        const featuredCls = p.featured ? " product-card--featured" : "";
        const coverHtml = p.cover
          ? `<div class="product-cover-wrap"><img src="${escapeHtml(p.cover)}" alt="${escapeHtml(p.coverAlt || p.title)}" loading="lazy" /></div>`
          : "";
        const badgeHtml = p.badge
          ? `<span class="corner-badge">${escapeHtml(p.badge)}</span>`
          : "";
        const kwHtml = p.keyword
          ? `<span class="keyword-pill">${escapeHtml(p.keyword)}</span>`
          : "";
        const highlightsHtml = Array.isArray(p.highlights) && p.highlights.length
          ? `<ul class="product-highlights">${p.highlights
              .map(
                (h) =>
                  `<li><span class="highlight-check">${svgIcon("check", 16)}</span><span>${escapeHtml(h)}</span></li>`
              )
              .join("")}</ul>`
          : "";
        const oldPriceHtml = p.oldPrice
          ? `<span class="price-old">${escapeHtml(p.oldPrice)}</span>`
          : "";
        const noteHtml = p.priceNote
          ? `<span class="price-note">${escapeHtml(p.priceNote)}</span>`
          : "";

        return `
          <article class="product-card${featuredCls}" id="${escapeHtml(p.id)}">
            ${badgeHtml}
            ${coverHtml}
            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-meta">${escapeHtml(p.meta || "Instant download")}</span>
                ${kwHtml}
              </div>
              <h3 class="product-title">${escapeHtml(p.title)}</h3>
              <p class="product-desc">${escapeHtml(p.description)}</p>
              ${highlightsHtml}
              <div class="product-footer">
                <div class="price-block">
                  <span class="price-now">${escapeHtml(p.price || "View")}</span>
                  ${oldPriceHtml}
                  ${noteHtml}
                </div>
                <a class="buy-btn" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
                  <span>${escapeHtml(p.ctaLabel || "Get on Gumroad")}</span>
                  ${svgIcon("arrow-up-right-sm", 16)}
                </a>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  // Filter matching
  function filteredResources() {
    const q = searchQuery.trim().toLowerCase();
    return allResources().filter((item) => {
      if (activeFilter !== "all" && item.category !== activeFilter) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.description,
        item.keyword,
        item.badge,
        item.meta,
        item.id,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  // Render Resources Stack
  function renderResources() {
    const container = document.getElementById("resources-list");
    const countEl = document.getElementById("resources-count");
    const emptyEl = document.getElementById("empty-state");
    const total = allResources().length;
    const items = filteredResources();

    countEl.textContent =
      items.length === total ? `${total} tools` : `${items.length} of ${total}`;

    if (!items.length) {
      container.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    container.innerHTML = items
      .map((item) => {
        const isExpandable = item.type === "prompt" || item.type === "playbook";
        const isOpen = isExpandable && openIds.has(item.id);
        const classes = ["resource-card"];
        if (item.featured) classes.push("resource-card--featured");
        if (isOpen) {
          classes.push("is-open");
          if (item.type === "playbook") classes.push("resource-card--dashed");
        }

        const badgeHtml = item.badge
          ? `<span class="corner-badge">${escapeHtml(item.badge)}</span>`
          : "";
        const kwHtml = item.keyword
          ? `<span class="keyword-pill">${escapeHtml(item.keyword)}</span>`
          : "";

        const contentHtml = `
          <span class="icon-tile">${svgIcon(item.icon || "sparkles")}</span>
          <span class="resource-copy">
            <span class="resource-title">${escapeHtml(item.title)}</span>
            <span class="resource-desc">${escapeHtml(item.description)}</span>
            <span class="resource-meta-row">
              <span class="resource-meta">${escapeHtml(item.meta || "")}</span>
              ${kwHtml}
            </span>
          </span>`;

        let headerHtml = "";
        if (isExpandable) {
          headerHtml = `
            <button type="button" class="resource-main" data-toggle-id="${escapeHtml(item.id)}" aria-expanded="${isOpen}" aria-controls="drawer-${escapeHtml(item.id)}">
              ${contentHtml}
              <span class="action-circle action-circle--chevron">${svgIcon("chevron-down")}</span>
            </button>`;
        } else {
          headerHtml = `
            <a class="resource-main" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              ${contentHtml}
              <span class="action-circle">${svgIcon("arrow-up-right")}</span>
            </a>`;
        }

        let secondaryRow = "";
        if (!isExpandable && item.secondaryUrl) {
          secondaryRow = `
            <div class="resource-sublinks">
              <a class="secondary-inline-link" href="${escapeHtml(item.secondaryUrl)}" target="_blank" rel="noopener noreferrer">
                <span>Also check: ${escapeHtml(item.secondaryLabel || "Related link")}</span>
                ${svgIcon("arrow-up-right-sm", 13)}
              </a>
            </div>`;
        }

        let drawerHtml = "";
        if (isExpandable && isOpen) {
          if (item.type === "prompt") {
            drawerHtml = `
              <div class="card-drawer" id="drawer-${escapeHtml(item.id)}">
                <div class="prompt-shell">
                  <div class="prompt-bar">
                    <span class="prompt-bar-label">Ready to paste</span>
                    <button type="button" class="prompt-copy-btn" data-copy-id="${escapeHtml(item.id)}">
                      ${svgIcon("copy", 14)}
                      <span>Copy</span>
                    </button>
                  </div>
                  <pre class="prompt-pre">${escapeHtml(item.prompt || "")}</pre>
                </div>
                ${
                  item.url || item.secondaryUrl
                    ? `<div class="drawer-footer-row">
                         ${
                           item.url
                             ? `<a class="drawer-ext-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                                  <span>${escapeHtml(item.urlLabel || "Open source repo")}</span>
                                  ${svgIcon("arrow-up-right-sm", 14)}
                                </a>`
                             : ""
                         }
                         ${
                           item.secondaryUrl
                             ? `<a class="drawer-ext-link" href="${escapeHtml(item.secondaryUrl)}" target="_blank" rel="noopener noreferrer">
                                  <span>${escapeHtml(item.secondaryLabel || "Related link")}</span>
                                  ${svgIcon("arrow-up-right-sm", 14)}
                                </a>`
                             : ""
                         }
                       </div>`
                    : ""
                }
              </div>`;
          } else if (item.type === "playbook" && Array.isArray(item.slides)) {
            const slidesHtml = item.slides
              .map(
                (s) => `
                <div class="slide-panel">
                  <div>
                    <div class="slide-eyebrow">${escapeHtml(s.eyebrow || "")}</div>
                    <h3 class="slide-heading">
                      ${escapeHtml(s.heading || "")}
                      ${s.accent ? `<span class="slide-accent">${escapeHtml(s.accent)}</span>` : ""}
                    </h3>
                    <p class="slide-body">${escapeHtml(s.body || "")}</p>
                    ${
                      Array.isArray(s.chips)
                        ? `<div class="slide-chips">${s.chips
                            .map((c) => `<span class="slide-chip">${escapeHtml(c)}</span>`)
                            .join("")}</div>`
                        : ""
                    }
                  </div>
                  <div class="slide-bottom">
                    <span>${escapeHtml(baseConfig.handle || "@omkai.dev")}</span>
                    <span>${escapeHtml(s.footer || "")}</span>
                  </div>
                </div>`
              )
              .join("");

            const dotsHtml = item.slides
              .map(
                (_, idx) =>
                  `<button type="button" class="slide-dot${idx === 0 ? " is-active" : ""}" data-slide-dot="${escapeHtml(item.id)}:${idx}" aria-label="Go to slide ${idx + 1}"></button>`
              )
              .join("");

            drawerHtml = `
              <div class="card-drawer" id="drawer-${escapeHtml(item.id)}">
                <div class="slides-track" data-slides-track="${escapeHtml(item.id)}">
                  ${slidesHtml}
                </div>
                <div class="slides-controls">
                  <div class="slide-nav-btns">
                    <button type="button" class="slide-nav-btn" data-slide-step="${escapeHtml(item.id)}:-1" aria-label="Previous slide">
                      ${svgIcon("chevron-left", 16)}
                    </button>
                    <button type="button" class="slide-nav-btn" data-slide-step="${escapeHtml(item.id)}:1" aria-label="Next slide">
                      ${svgIcon("chevron-right", 16)}
                    </button>
                  </div>
                  <div class="slide-dots" role="tablist" aria-label="Slide navigation">${dotsHtml}</div>
                  ${
                    item.url
                      ? `<a class="drawer-ext-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                           <span>${escapeHtml(item.urlLabel || "Open guide")}</span>
                           ${svgIcon("arrow-up-right-sm", 14)}
                         </a>`
                      : ""
                  }
                </div>
              </div>`;
          }
        }

        return `
          <article class="${classes.join(" ")}" id="${escapeHtml(item.id)}">
            ${badgeHtml}
            ${headerHtml}
            ${secondaryRow}
            ${drawerHtml}
          </article>`;
      })
      .join("");

    // Sync slide scroll dots
    container.querySelectorAll("[data-slides-track]").forEach((track) => {
      const id = track.getAttribute("data-slides-track");
      track.addEventListener(
        "scroll",
        () => {
          const idx = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
          const card = document.getElementById(id);
          if (!card) return;
          card.querySelectorAll(".slide-dot").forEach((dot, i) => {
            dot.classList.toggle("is-active", i === idx);
          });
        },
        { passive: true }
      );
    });
  }

  // Click delegation on resource stack
  document.getElementById("resources-list").addEventListener("click", (ev) => {
    const toggleBtn = ev.target.closest("[data-toggle-id]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-id");
      if (openIds.has(id)) openIds.delete(id);
      else openIds.add(id);
      renderResources();
      return;
    }

    const copyBtn = ev.target.closest("[data-copy-id]");
    if (copyBtn) {
      const id = copyBtn.getAttribute("data-copy-id");
      const item = allResources().find((r) => r.id === id);
      if (item && item.prompt) copyText(item.prompt, copyBtn);
      return;
    }

    const stepBtn = ev.target.closest("[data-slide-step]");
    if (stepBtn) {
      const [id, deltaStr] = stepBtn.getAttribute("data-slide-step").split(":");
      const delta = Number(deltaStr);
      const track = document.querySelector(`[data-slides-track="${id}"]`);
      if (track) {
        track.scrollBy({ left: delta * track.clientWidth, behavior: "smooth" });
      }
      return;
    }

    const dotBtn = ev.target.closest("[data-slide-dot]");
    if (dotBtn) {
      const [id, idxStr] = dotBtn.getAttribute("data-slide-dot").split(":");
      const track = document.querySelector(`[data-slides-track="${id}"]`);
      if (track) {
        track.scrollTo({ left: Number(idxStr) * track.clientWidth, behavior: "smooth" });
      }
    }
  });

  // Search & Filter controls
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const filterRow = document.getElementById("filter-row");
  const emptyReset = document.getElementById("empty-reset");

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    searchClear.hidden = !searchQuery;
    renderResources();
  });

  searchClear.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    searchInput.focus();
    renderResources();
  });

  filterRow.addEventListener("click", (ev) => {
    const chip = ev.target.closest("[data-filter]");
    if (!chip) return;
    activeFilter = chip.getAttribute("data-filter");
    filterRow.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("is-active", c === chip);
    });
    renderResources();
  });

  emptyReset.addEventListener("click", () => {
    activeFilter = "all";
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    filterRow.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("is-active", c.getAttribute("data-filter") === "all");
    });
    renderResources();
  });

  // Deep-link support: #unslop, #wan22, #zero-credit-3d-reels, or ?k=WAN
  function handleDeepLink() {
    const params = new URLSearchParams(window.location.search);
    const kw = params.get("k");
    if (kw) {
      searchQuery = kw;
      searchInput.value = kw;
      searchClear.hidden = false;
      renderResources();
    }

    const hashId = window.location.hash.replace(/^#/, "").trim();
    if (!hashId) return;

    const matchResource = allResources().find(
      (r) =>
        r.id.toLowerCase() === hashId.toLowerCase() ||
        (r.keyword && r.keyword.toLowerCase() === hashId.toLowerCase())
    );

    if (matchResource) {
      if (matchResource.type === "prompt" || matchResource.type === "playbook") {
        openIds.add(matchResource.id);
        renderResources();
      }
      const el = document.getElementById(matchResource.id);
      if (el) {
        el.classList.add("resource-card--highlight");
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
        setTimeout(() => el.classList.remove("resource-card--highlight"), 3200);
      }
      return;
    }

    const matchProduct = allProducts().find((p) => p.id.toLowerCase() === hashId.toLowerCase());
    if (matchProduct) {
      const el = document.getElementById(matchProduct.id);
      if (el) {
        el.classList.add("resource-card--highlight");
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
        setTimeout(() => el.classList.remove("resource-card--highlight"), 3200);
      }
    }
  }

  // Creator Manage Modal
  const modal = document.getElementById("manage-modal");
  const openManageBtn = document.getElementById("open-manage-btn");
  const closeManageBtn = document.getElementById("close-manage-btn");
  const form = document.getElementById("resource-form");
  const kindSelect = document.getElementById("f-kind");
  const gumroadFields = document.getElementById("gumroad-fields");
  const promptField = document.getElementById("prompt-field");
  const customWrap = document.getElementById("custom-items-wrap");
  const customList = document.getElementById("custom-items-list");

  function openModal() {
    modal.hidden = false;
    renderCustomItems();
  }

  function closeModal() {
    modal.hidden = true;
  }

  function syncFormFields() {
    const k = kindSelect.value;
    gumroadFields.hidden = k !== "gumroad";
    promptField.hidden = k !== "prompt";
  }

  function slugify(str) {
    return String(str || "item")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "item";
  }

  function generateExportSource() {
    return `// Generated by omkai.dev Vault Manager
window.OMKAI_CONFIG = ${JSON.stringify(baseConfig, null, 2)};

window.OMKAI_PRODUCTS = ${JSON.stringify(allProducts(), null, 2)};

window.OMKAI_RESOURCES = ${JSON.stringify(allResources(), null, 2)};
`;
  }

  function renderCustomItems() {
    const rows = [
      ...customData.products.map((p) => ({ kind: "product", id: p.id, title: p.title, tag: p.price || "Gumroad" })),
      ...customData.resources.map((r) => ({ kind: "resource", id: r.id, title: r.title, tag: r.type })),
    ];

    if (!rows.length) {
      customWrap.hidden = true;
      customList.innerHTML = "";
      return;
    }

    customWrap.hidden = false;
    customList.innerHTML = rows
      .map(
        (r) => `
        <li class="custom-item-row">
          <span><strong>${escapeHtml(r.title)}</strong> <small>(${escapeHtml(r.tag)})</small></span>
          <button type="button" class="custom-item-del" data-del-kind="${r.kind}" data-del-id="${escapeHtml(r.id)}">Remove</button>
        </li>`
      )
      .join("");
  }

  openManageBtn.addEventListener("click", openModal);
  closeManageBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (ev) => {
    if (ev.target === modal) closeModal();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && !modal.hidden) closeModal();
  });

  kindSelect.addEventListener("change", syncFormFields);

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const kind = kindSelect.value;
    const title = document.getElementById("f-title").value.trim();
    const description = document.getElementById("f-desc").value.trim();
    const keyword = document.getElementById("f-keyword").value.trim().toUpperCase();
    const badge = document.getElementById("f-badge").value.trim();
    const url = document.getElementById("f-url").value.trim();
    const meta = document.getElementById("f-meta").value.trim();
    const featured = document.getElementById("f-featured").checked;
    const id = `${slugify(keyword || title)}-${Date.now().toString(36).slice(-4)}`;

    if (kind === "gumroad") {
      customData.products.unshift({
        id,
        keyword,
        title,
        description,
        price: document.getElementById("f-price").value.trim() || "$5",
        oldPrice: document.getElementById("f-old-price").value.trim(),
        priceNote: "Instant download · Gumroad",
        badge: badge || "New drop",
        meta: meta || "Digital playbook",
        url,
        ctaLabel: "Get on Gumroad",
        featured,
      });
    } else {
      customData.resources.unshift({
        id,
        keyword,
        category: document.getElementById("f-category").value,
        type: kind === "prompt" ? "prompt" : "link",
        icon: kind === "prompt" ? "terminal" : "sparkles",
        badge: badge || (kind === "prompt" ? "Copy prompt" : "New reel"),
        title,
        description,
        meta: meta || (kind === "prompt" ? "Tap to see the prompt" : "From latest reel"),
        url,
        urlLabel: "Open link",
        prompt: kind === "prompt" ? document.getElementById("f-prompt").value : "",
        featured,
      });
    }

    saveCustomData(customData);
    renderProducts();
    renderResources();
    renderCustomItems();
    form.reset();
    syncFormFields();
    showToast("Added to your hub preview");
  });

  customList.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-del-id]");
    if (!btn) return;
    const kind = btn.getAttribute("data-del-kind");
    const id = btn.getAttribute("data-del-id");
    if (kind === "product") {
      customData.products = customData.products.filter((p) => p.id !== id);
    } else {
      customData.resources = customData.resources.filter((r) => r.id !== id);
    }
    saveCustomData(customData);
    renderProducts();
    renderResources();
    renderCustomItems();
    showToast("Removed local draft");
  });

  document.getElementById("clear-custom-btn").addEventListener("click", () => {
    customData = { products: [], resources: [] };
    saveCustomData(customData);
    renderProducts();
    renderResources();
    renderCustomItems();
    showToast("Cleared local drafts");
  });

  document.getElementById("export-js-btn").addEventListener("click", () => {
    const blob = new Blob([generateExportSource()], { type: "text/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "resources.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
    showToast("Downloaded resources.js");
  });

  document.getElementById("copy-js-btn").addEventListener("click", function () {
    copyText(generateExportSource(), this);
  });

  // Boot
  hydrateStatic();
  renderProducts();
  renderResources();
  syncFormFields();
  handleDeepLink();
  window.addEventListener("hashchange", handleDeepLink);

  if (new URLSearchParams(window.location.search).get("manage") === "1") {
    openModal();
  }
})();
