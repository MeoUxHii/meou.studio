(function () {
  "use strict";

  // shortcut: locale packs register on window.MEOU_LEGAL via <script> tags so file:// opens without CORS; migrate to fetch() JSON if lazy loading is ever needed.
  const STUDIO_DOCS = ["overview", "terms", "privacy", "copyright", "disclaimer"];
  const APP_DOCS = ["terms", "privacy", "copyright", "disclaimer"];
  const STORAGE_KEY = "meou-legal-lang";
  const DEFAULT_LANG = "en";

  const registry = window.MEOU_LEGAL || {};
  const langCodes = Object.keys(registry);
  if (langCodes.length === 0) return;

  const state = {
    lang: DEFAULT_LANG,
    scope: "studio",
    doc: "overview",
    section: null
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined) continue;
        if (k === "className") node.className = v;
        else if (k === "text") node.textContent = v;
        else node.setAttribute(k, String(v));
      }
    }
    if (children) {
      for (const child of children) {
        if (child === null || child === undefined) continue;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      }
    }
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function isSafeHref(raw) {
    const href = String(raw || "").trim();
    return href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("https://");
  }

  // Parses safe inline tokens [[href|label]], **bold**, *italic*, and `code` without innerHTML.
  function appendRichText(parent, text) {
    const str = String(text || "");
    const tokenRe = /\[\[([^|\]]+)\|([^\]]+)\]\]|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
    let last = 0;
    let match;

    while ((match = tokenRe.exec(str)) !== null) {
      if (match.index > last) {
        parent.appendChild(document.createTextNode(str.slice(last, match.index)));
      }
      if (match[1] !== undefined) {
        const href = match[1].trim();
        const label = match[2];
        if (isSafeHref(href)) {
          const attrs = { href };
          if (href.startsWith("https://")) {
            attrs.target = "_blank";
            attrs.rel = "noopener noreferrer";
          }
          parent.appendChild(el("a", attrs, [label]));
        } else {
          parent.appendChild(document.createTextNode(label));
        }
      } else if (match[3] !== undefined) {
        parent.appendChild(el("strong", null, [match[3]]));
      } else if (match[4] !== undefined) {
        parent.appendChild(el("em", null, [match[4]]));
      } else if (match[5] !== undefined) {
        parent.appendChild(el("code", null, [match[5]]));
      }
      last = tokenRe.lastIndex;
    }
    if (last < str.length) {
      parent.appendChild(document.createTextNode(str.slice(last)));
    }
  }

  function getLocale() {
    return registry[state.lang] || registry[DEFAULT_LANG] || registry[langCodes[0]];
  }

  function pickInitialLang() {
    const param = new URLSearchParams(location.search).get("lang");
    if (param && registry[param]) return param;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && registry[saved]) return saved;
    } catch {
      // Ignore restricted storage on file:// or private browsing.
    }
    return registry[DEFAULT_LANG] ? DEFAULT_LANG : langCodes[0];
  }

  function parseRoute(rawHash, locale) {
    const cleaned = String(rawHash || "").replace(/^#/, "").trim().toLowerCase();
    if (!cleaned || cleaned === "overview") {
      return { scope: "studio", doc: "overview", section: null };
    }
    const parts = cleaned.split("/").filter(Boolean);
    const first = parts[0];

    // Allow short studio aliases like #terms, #privacy, #copyright, #disclaimer.
    if (STUDIO_DOCS.includes(first) && parts.length <= 2) {
      return { scope: "studio", doc: first, section: parts[1] || null };
    }

    if (first === "studio") {
      const doc = STUDIO_DOCS.includes(parts[1]) ? parts[1] : "overview";
      return { scope: "studio", doc, section: parts[2] || null };
    }

    if (locale.apps && locale.apps[first]) {
      const doc = APP_DOCS.includes(parts[1]) ? parts[1] : "terms";
      return { scope: first, doc, section: parts[2] || null };
    }

    return { scope: "studio", doc: "overview", section: null };
  }

  function routeHash(scope, doc, section) {
    if (scope === "studio" && doc === "overview") return "#overview";
    const base = scope === "studio" ? `#studio/${doc}` : `#${scope}/${doc}`;
    return section ? `${base}/${section}` : base;
  }

  function syncMobileDisclosure() {
    const toggle = document.getElementById("dir-toggle");
    if (!toggle) return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(max-width: 860px)").matches) {
      toggle.open = false;
    } else {
      toggle.open = true;
    }
  }

  function renderHeader(locale) {
    document.documentElement.lang = locale.code;
    document.getElementById("skip-link").textContent = locale.ui.skipLink;
    document.getElementById("brand-name").textContent = locale.meta.entity;
    document.getElementById("brand-section").textContent = locale.ui.brandSection;
    document.getElementById("print-btn").textContent = locale.ui.printButton;
    document.getElementById("dir-summary").textContent = locale.ui.directoryToggle;
    document.getElementById("dir-nav").setAttribute("aria-label", locale.ui.directoryAriaLabel);
    document.getElementById("breadcrumb").setAttribute("aria-label", locale.ui.breadcrumbAriaLabel);

    const langSwitch = document.getElementById("lang-switch");
    langSwitch.setAttribute("aria-label", locale.ui.langAriaLabel);
    clear(langSwitch);
    langCodes.forEach((code) => {
      const pack = registry[code];
      const btn = el("button", {
        type: "button",
        className: "lang-btn",
        "data-set-lang": code,
        "aria-pressed": String(code === state.lang),
        title: pack.nativeName,
        text: pack.label
      });
      btn.addEventListener("click", () => setLanguage(code, true));
      langSwitch.appendChild(btn);
    });
  }

  function renderDirectory(locale) {
    const nav = document.getElementById("dir-nav");
    clear(nav);

    // Group 1: MeoU Studio general policies
    const studioList = el("ul", { className: "dir-list" });
    STUDIO_DOCS.forEach((docId) => {
      const doc = locale.docs[docId];
      if (!doc) return;
      const active = state.scope === "studio" && state.doc === docId;
      const link = el("a", {
        className: active ? "dir-link is-active" : "dir-link",
        href: routeHash("studio", docId),
        "aria-current": active ? "page" : null,
        text: locale.ui.docNames[docId]
      });
      studioList.appendChild(el("li", { className: "dir-item" }, [link]));
    });
    nav.appendChild(el("div", null, [
      el("p", { className: "dir-group-label", text: locale.meta.entity }),
      studioList
    ]));

    // Group 2: Individual Applications (each completely separated)
    const appList = el("ul", { className: "dir-list" });
    Object.values(locale.apps || {}).forEach((app) => {
      const isSelectedApp = state.scope === app.id;
      const appLink = el("a", {
        className: isSelectedApp ? "dir-app-link is-active" : "dir-app-link",
        href: routeHash(app.id, "terms"),
        text: app.name
      });
      const item = el("li", { className: "dir-item" }, [appLink]);

      if (isSelectedApp) {
        const sub = el("ul", { className: "dir-sublist" });
        APP_DOCS.forEach((docId) => {
          const isCurrent = state.doc === docId;
          sub.appendChild(
            el("li", null, [
              el("a", {
                className: isCurrent ? "dir-sublink is-active" : "dir-sublink",
                href: routeHash(app.id, docId),
                "aria-current": isCurrent ? "page" : null,
                text: locale.ui.docNames[docId]
              })
            ])
          );
        });
        item.appendChild(sub);
      }

      appList.appendChild(item);
    });
    nav.appendChild(el("div", null, [
      el("p", { className: "dir-group-label", text: locale.ui.applicationsLabel }),
      appList
    ]));
  }

  function renderBreadcrumb(locale, activeApp, doc) {
    const bc = document.getElementById("breadcrumb");
    clear(bc);
    const items = [];
    if (state.scope === "studio" && state.doc === "overview") {
      items.push(el("span", { text: locale.meta.entity }));
      items.push(el("span", { className: "breadcrumb-sep", "aria-hidden": "true", text: "/" }));
      items.push(el("span", { text: locale.ui.docNames.overview }));
    } else if (state.scope === "studio") {
      items.push(el("a", { href: "#overview", text: locale.meta.entity }));
      items.push(el("span", { className: "breadcrumb-sep", "aria-hidden": "true", text: "/" }));
      items.push(el("span", { text: doc.title }));
    } else if (activeApp) {
      items.push(el("a", { href: "#overview", text: locale.meta.entity }));
      items.push(el("span", { className: "breadcrumb-sep", "aria-hidden": "true", text: "/" }));
      items.push(el("a", { href: routeHash(activeApp.id, "terms"), text: activeApp.name }));
      items.push(el("span", { className: "breadcrumb-sep", "aria-hidden": "true", text: "/" }));
      items.push(el("span", { text: locale.ui.docNames[state.doc] }));
    }
    items.forEach((node) => bc.appendChild(node));
  }

  function renderDirectoryTable(locale) {
    const rows = [];
    const buildLinks = (scope) => {
      const wrap = el("div", { className: "inline-links" });
      APP_DOCS.forEach((docId) => {
        wrap.appendChild(el("a", { href: routeHash(scope, docId), text: locale.ui.docShortNames[docId] }));
      });
      return wrap;
    };

    rows.push(
      el("tr", null, [
        el("td", null, [
          el("a", { className: "entity-name", href: "#studio/terms", text: locale.meta.entity }),
          el("span", { className: "entity-desc", text: locale.ui.studioTableDesc })
        ]),
        el("td", { className: "nowrap", text: locale.meta.effectiveDate }),
        el("td", null, [buildLinks("studio")])
      ])
    );

    Object.values(locale.apps || {}).forEach((app) => {
      rows.push(
        el("tr", null, [
          el("td", null, [
            el("a", { className: "entity-name", href: routeHash(app.id, "terms"), text: app.name }),
            el("span", { className: "entity-desc", text: app.summary })
          ]),
          el("td", { className: "nowrap", text: app.effectiveDate }),
          el("td", null, [buildLinks(app.id)])
        ])
      );
    });

    const head = el("tr", null, locale.ui.directoryHeaders.map((h) => el("th", { text: h })));
    return el("div", { className: "table-wrap" }, [
      el("table", { className: "legal-table" }, [
        el("thead", null, [head]),
        el("tbody", null, rows)
      ])
    ]);
  }

  function renderBlock(block, locale) {
    switch (block.type) {
      case "p": {
        const p = el("p");
        appendRichText(p, block.text);
        return p;
      }
      case "h3":
        return el("h3", { text: block.text });
      case "list": {
        const list = el(block.ordered ? "ol" : "ul");
        for (const item of block.items) {
          const li = el("li");
          if (typeof item === "string") {
            appendRichText(li, item);
          } else {
            if (item.lead) li.appendChild(el("strong", null, [item.lead + " "]));
            appendRichText(li, item.text);
          }
          list.appendChild(li);
        }
        return list;
      }
      case "table": {
        const head = el("tr", null, block.headers.map((h) => el("th", { text: h })));
        const bodyRows = block.rows.map((cells) =>
          el("tr", null, cells.map((cell) => {
            const td = el("td");
            appendRichText(td, cell);
            return td;
          }))
        );
        return el("div", { className: "table-wrap" }, [
          el("table", { className: "legal-table" }, [
            el("thead", null, [head]),
            el("tbody", null, bodyRows)
          ])
        ]);
      }
      case "directory-table":
        return renderDirectoryTable(locale);
      default:
        return null;
    }
  }

  function renderDocument(locale) {
    const activeApp = state.scope === "studio" ? null : locale.apps[state.scope];
    const doc = activeApp ? activeApp.docs[state.doc] : locale.docs[state.doc];
    const effectiveDate = activeApp ? activeApp.effectiveDate : locale.meta.effectiveDate;
    const version = activeApp ? activeApp.version : locale.meta.version;
    const scopeText = activeApp ? activeApp.name : locale.meta.entity;

    document.title = activeApp
      ? `${doc.title} — ${activeApp.name} | ${locale.meta.entity}`
      : (state.doc === "overview" ? locale.meta.pageTitle : `${doc.title} — ${locale.meta.entity}`);

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", doc.lead || locale.meta.description);

    renderBreadcrumb(locale, activeApp, doc);

    const container = document.getElementById("document");
    clear(container);

    const metaLine = `${locale.ui.effectiveLabel} ${effectiveDate} · ${locale.ui.versionLabel} ${version} · ${locale.ui.appliesLabel} ${scopeText}`;
    const header = el("header", { className: "doc-header" }, [
      el("h1", { className: "doc-title", text: doc.title }),
      el("p", { className: "doc-meta", text: metaLine })
    ]);
    if (doc.lead) {
      const lead = el("p", { className: "doc-lead" });
      appendRichText(lead, doc.lead);
      header.appendChild(lead);
    }
    container.appendChild(header);

    if (doc.notice) {
      const noticeP = el("p");
      appendRichText(noticeP, doc.notice);
      container.appendChild(el("div", { className: "doc-notice" }, [noticeP]));
    }

    const sections = doc.sections || [];
    if (sections.length >= 4) {
      const tocList = el("ol", { className: "toc-list" });
      sections.forEach((sec) => {
        tocList.appendChild(
          el("li", null, [
            el("a", {
              href: routeHash(state.scope, state.doc, sec.id),
              text: sec.title
            })
          ])
        );
      });
      container.appendChild(
        el("nav", { className: "toc", "aria-label": locale.ui.tocHeading }, [
          el("p", { className: "toc-heading", text: locale.ui.tocHeading }),
          tocList
        ])
      );
    }

    sections.forEach((sec) => {
      const secEl = el("section", { className: "doc-section", id: sec.id }, [
        el("h2", { text: sec.title })
      ]);
      for (const blk of sec.blocks || []) {
        const rendered = renderBlock(blk, locale);
        if (rendered) secEl.appendChild(rendered);
      }
      container.appendChild(secEl);
    });

    const docFoot = el("div", { className: "doc-footer" });
    const contactP = el("p");
    appendRichText(contactP, locale.ui.docFooterContact);
    docFoot.appendChild(contactP);
    docFoot.appendChild(el("p", { text: `${locale.meta.entity} · ${locale.meta.address}` }));
    container.appendChild(docFoot);
  }

  function renderFooter(locale) {
    const inner = document.getElementById("footer-inner");
    clear(inner);

    inner.appendChild(
      el("div", { className: "footer-meta" }, [
        el("p", { text: locale.ui.copyrightLine }),
        el("p", { text: locale.meta.address })
      ])
    );

    const links = el("nav", { className: "footer-links", "aria-label": locale.ui.footerNavAriaLabel });
    links.appendChild(el("a", { href: "mailto:" + locale.meta.email, text: locale.meta.email }));
    APP_DOCS.forEach((docId) => {
      links.appendChild(el("a", { href: routeHash("studio", docId), text: locale.ui.docShortNames[docId] }));
    });
    inner.appendChild(links);
  }

  function scrollAfterRoute(section) {
    if (section) {
      const target = document.getElementById(section);
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }
    if (window.scrollY > 0) window.scrollTo(0, 0);
  }

  function renderAll(scrollToSection) {
    const locale = getLocale();
    renderHeader(locale);
    renderDirectory(locale);
    renderDocument(locale);
    renderFooter(locale);
    if (scrollToSection) scrollAfterRoute(state.section);
  }

  function setLanguage(code, persist) {
    if (!registry[code]) return;
    state.lang = code;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Ignore restricted storage.
      }
    }
    renderAll(false);
  }

  function applyHash(scroll) {
    const locale = getLocale();
    const parsed = parseRoute(location.hash, locale);
    const sameDoc = parsed.scope === state.scope && parsed.doc === state.doc;
    state.scope = parsed.scope;
    state.doc = parsed.doc;
    state.section = parsed.section;

    if (!sameDoc) {
      renderDirectory(locale);
      renderDocument(locale);
      syncMobileDisclosure();
    }
    if (scroll) scrollAfterRoute(state.section);
  }

  document.getElementById("print-btn").addEventListener("click", () => window.print());

  window.addEventListener("hashchange", () => applyHash(true));

  // Boot
  state.lang = pickInitialLang();
  const initialLocale = getLocale();
  const initial = parseRoute(location.hash, initialLocale);
  state.scope = initial.scope;
  state.doc = initial.doc;
  state.section = initial.section;

  renderAll(Boolean(state.section));
  syncMobileDisclosure();
})();
