(() => {
  const catalog = Array.isArray(window.VELENIA_CATALOG)
    ? window.VELENIA_CATALOG
    : [];

  const gridEl = document.getElementById("catalog-grid");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("main-nav");

  const modal = document.getElementById("scent-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalWeight = document.getElementById("modal-weight");
  const modalSummary = document.getElementById("modal-summary");
  const modalTopo = document.getElementById("modal-topo");
  const modalCoracao = document.getElementById("modal-coracao");
  const modalBase = document.getElementById("modal-base");
  const modalIntensity = document.getElementById("modal-intensity");
  const modalComposition = document.getElementById("modal-composition");

  function createProductCard(item) {
    const card = document.createElement("article");
    card.className = "product-card";

    const media = document.createElement("div");
    media.className = `product-media product-media--${item.tone}`;
    media.setAttribute("aria-label", item.photoHint);

    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = item.categoryLabel;

    const code = document.createElement("span");
    code.className = "card-code";
    code.textContent = item.batchCode;

    const geo = document.createElement("div");
    geo.className = `geo-shape geo-shape--${item.shape}`;
    geo.setAttribute("aria-hidden", "true");

    const topEl = document.createElement("div");
    topEl.className = "shape-top";
    const bodyEl = document.createElement("div");
    bodyEl.className = "shape-body";
    geo.append(topEl, bodyEl);

    const slotTag = document.createElement("span");
    slotTag.className = "photo-slot-tag";
    slotTag.textContent = item.photoHint;

    media.append(badge, code, geo, slotTag);

    const body = document.createElement("div");
    body.className = "product-body";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const weight = document.createElement("p");
    weight.className = "product-weight";
    weight.textContent = item.weight;

    const summary = document.createElement("p");
    summary.className = "product-summary";
    summary.textContent = item.summary;

    const notesList = document.createElement("ul");
    notesList.className = "note-pills";
    [item.notes.topo, item.notes.coracao].forEach((noteGroup) => {
      const li = document.createElement("li");
      li.textContent = noteGroup;
      notesList.appendChild(li);
    });

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "card-detail-btn";
    detailBtn.textContent = "Ver notas olfativas →";
    detailBtn.addEventListener("click", () => openModal(item));

    body.append(title, weight, summary, notesList, detailBtn);
    card.append(media, body);
    return card;
  }

  function renderCatalog(filter) {
    if (!gridEl) return;
    const filtered =
      filter === "todos"
        ? catalog
        : catalog.filter((item) => item.category === filter);

    gridEl.replaceChildren(...filtered.map(createProductCard));
  }

  function openModal(item) {
    if (!modal) return;
    modalCategory.textContent = `${item.categoryLabel} • ${item.batchCode}`;
    modalTitle.textContent = item.name;
    modalWeight.textContent = item.weight;
    modalSummary.textContent = item.summary;
    modalTopo.textContent = item.notes.topo;
    modalCoracao.textContent = item.notes.coracao;
    modalBase.textContent = item.notes.base;
    modalComposition.textContent = item.composition;

    modalIntensity.replaceChildren();
    for (let i = 1; i <= 5; i += 1) {
      const dot = document.createElement("span");
      dot.className =
        i <= item.intensity ? "intensity-dot is-filled" : "intensity-dot";
      modalIntensity.appendChild(dot);
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "todos";
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      renderCatalog(selected);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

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

  renderCatalog("todos");
})();
