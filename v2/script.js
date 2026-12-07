(() => {
  const catalog = Array.isArray(window.VELENIA_CATALOG)
    ? window.VELENIA_CATALOG
    : [];

  const listEl = document.getElementById("noir-catalog-list");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("noir-nav");

  const inspectorEl = document.getElementById("scent-inspector");
  const insCode = document.getElementById("ins-code");
  const insCategory = document.getElementById("ins-category");
  const insArt = document.getElementById("ins-art");
  const insPhotoHint = document.getElementById("ins-photo-hint");
  const insTitle = document.getElementById("ins-title");
  const insWeight = document.getElementById("ins-weight");
  const insSummary = document.getElementById("ins-summary");
  const insTopo = document.getElementById("ins-topo");
  const insCoracao = document.getElementById("ins-coracao");
  const insBase = document.getElementById("ins-base");
  const insIntensity = document.getElementById("ins-intensity");
  const insComposition = document.getElementById("ins-composition");

  let activeFilter = "todos";
  let selectedId = catalog[0] ? catalog[0].id : null;

  function updateInspector(item) {
    if (!item || !inspectorEl) return;
    selectedId = item.id;

    insCode.textContent = item.batchCode;
    insCategory.textContent = item.categoryLabel;
    insArt.className = `ins-art ins-art--${item.shape}`;
    insPhotoHint.textContent = item.photoHint;
    insTitle.textContent = item.name;
    insWeight.textContent = item.weight;
    insSummary.textContent = item.summary;
    insTopo.textContent = item.notes.topo;
    insCoracao.textContent = item.notes.coracao;
    insBase.textContent = item.notes.base;
    insComposition.textContent = item.composition;

    insIntensity.replaceChildren();
    for (let i = 1; i <= 5; i += 1) {
      const bar = document.createElement("span");
      bar.className =
        i <= item.intensity ? "intensity-bar is-filled" : "intensity-bar";
      insIntensity.appendChild(bar);
    }

    listEl.querySelectorAll(".noir-card").forEach((card) => {
      const isSelected = card.dataset.id === item.id;
      card.classList.toggle("is-selected", isSelected);
      card.setAttribute("aria-pressed", String(isSelected));
    });
  }

  function createNoirCard(item) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      item.id === selectedId ? "noir-card is-selected" : "noir-card";
    btn.dataset.id = item.id;
    btn.setAttribute("aria-pressed", String(item.id === selectedId));

    const top = document.createElement("div");
    top.className = "noir-card-top";

    const cat = document.createElement("span");
    cat.textContent = item.categoryLabel;

    const code = document.createElement("span");
    code.className = "noir-card-code";
    code.textContent = item.batchCode;

    top.append(cat, code);

    const title = document.createElement("h3");
    title.textContent = item.name;

    const weight = document.createElement("p");
    weight.className = "noir-card-weight";
    weight.textContent = item.weight;

    const summary = document.createElement("p");
    summary.className = "noir-card-summary";
    summary.textContent = item.summary;

    const cta = document.createElement("span");
    cta.className = "noir-card-cta";
    cta.textContent = "Inspecionar perfil olfativo →";

    btn.append(top, title, weight, summary, cta);

    btn.addEventListener("click", () => {
      updateInspector(item);
      if (window.innerWidth <= 960 && inspectorEl) {
        inspectorEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    return btn;
  }

  function renderList() {
    if (!listEl) return;
    const filtered =
      activeFilter === "todos"
        ? catalog
        : catalog.filter((item) => item.category === activeFilter);

    if (
      filtered.length > 0 &&
      !filtered.some((item) => item.id === selectedId)
    ) {
      selectedId = filtered[0].id;
    }

    listEl.replaceChildren(...filtered.map(createNoirCard));

    const currentItem =
      filtered.find((item) => item.id === selectedId) || filtered[0];
    if (currentItem) {
      updateInspector(currentItem);
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "todos";
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      renderList();
    });
  });

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  renderList();
})();
