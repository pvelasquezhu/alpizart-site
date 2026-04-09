const collectionData = {
  acrilicos: {
    label: "Acrílicos",
    subtitle: "",
    title: "Color that arrives all at once.",
    description: "",
    rotation: "0deg",
    type: "image",
    items: [
      "assets/library/acrilicos/0cb23d6f-405c-4548-9d3d-72f03cb867b4.jpg",
      "assets/library/acrilicos/1000071546.jpg",
      "assets/library/acrilicos/1000077038.jpg",
      "assets/library/acrilicos/1000077039.jpg",
      "assets/library/acrilicos/1000077056.jpg",
      "assets/library/acrilicos/1000077144.webp",
      "assets/library/acrilicos/1000112073.jpg",
      "assets/library/acrilicos/1000112406.jpg",
      "assets/library/acrilicos/1000112407.jpg",
      "assets/library/acrilicos/1000129245.jpg",
      "assets/library/acrilicos/1000134239.jpg",
      "assets/library/acrilicos/1000153168.jpg",
      "assets/library/acrilicos/1a83136e-7621-4e4d-9dab-5384a00e9753.jpg",
      "assets/library/acrilicos/30e05bff-429c-4e54-8a4e-080931300713.jpg",
      "assets/library/acrilicos/34c95671-ec27-4256-9493-e0a10222668e.jpg",
      "assets/library/acrilicos/c83da0c5-e43a-4bfc-b941-38b8fa3c4828.jpg",
      "assets/library/acrilicos/camscanner-10-3-25-22.42_1.jpg",
      "assets/library/acrilicos/db2b1ed4-174a-47af-aae2-bb8e0c95bdc9.jpg",
      "assets/library/acrilicos/f2ed5675-b18f-4fee-bf69-1dea8e488f68.jpg",
      "assets/library/acrilicos/fffb516a-b9d0-463b-a11a-f61e5c6b1826.jpg",
      "assets/library/acrilicos/img_1371.png",
      "assets/library/acrilicos/img_2745.png",
      "assets/library/acrilicos/img_3340.png",
      "assets/library/acrilicos/img_3816.png",
      "assets/library/acrilicos/img_6460.png",
      "assets/library/acrilicos/img_6825.jpg",
      "assets/library/acrilicos/img_6967.png",
      "assets/library/acrilicos/img_7080.jpg",
      "assets/library/acrilicos/img_7085.png",
      "assets/library/acrilicos/img_7209.jpg",
      "assets/library/acrilicos/img_8427.png",
      "assets/library/acrilicos/img_8435.png",
      "assets/library/acrilicos/img_9030.png",
      "assets/library/acrilicos/instories_94e66764-495b-4332-9a4c-980cde4c174c.png"
    ]
  },
  oleo: {
    label: "Óleo",
    subtitle: "",
    title: "Heavier shadow, slower depth.",
    description: "",
    rotation: "-120deg",
    type: "image",
    items: [
      "assets/library/oleo/1000071459.jpg",
      "assets/library/oleo/1000071537.jpg",
      "assets/library/oleo/1000129022.jpg"
    ]
  },
  sketches: {
    label: "Sketches",
    subtitle: "",
    title: "The motion before the finished piece.",
    description: "",
    rotation: "-240deg",
    type: "video",
    items: [
      "assets/library/sketches/Sketches-20260409T011519Z-3-001--856fc26e-5a26-4ad7-be18-9298af713d99.mp4",
      "assets/library/sketches/Sketches-20260409T011519Z-3-006--856fc26e-5a26-4ad7-be18-9298af713d99-1.mp4",
      "assets/library/sketches/Sketches-20260409T011519Z-3-006--f4c386c9-dff9-49b4-bec8-23bdebc57f1e.mp4",
      "assets/library/sketches/Sketches-20260409T011519Z-3-010--4933c339-10fb-4b0a-b78a-f85df75e2d5f.mp4",
      "assets/library/sketches/Sketches-20260409T011519Z-3-011--v09044g40000d4emhdvog65hg9ps4dvg.mp4"
    ]
  }
};

const mosaicClasses = [
  "wide",
  "square",
  "tall",
  "square",
  "square",
  "wide",
  "square",
  "tall",
  "square",
  "square",
  "wide",
  "square"
];

const shopItems = [
  {
    id: "piece-01",
    ref: "Acrylic 01",
    image: "assets/library/acrilicos/1000112407.jpg",
    medium: "Acrílico",
    size: "24 x 30 in",
    price: 850
  },
  {
    id: "piece-02",
    ref: "Oil 01",
    image: "assets/library/oleo/1000071537.jpg",
    medium: "Óleo",
    size: "20 x 28 in",
    price: 920
  },
  {
    id: "piece-03",
    ref: "Acrylic 02",
    image: "assets/library/acrilicos/img_7085.png",
    medium: "Acrílico",
    size: "18 x 24 in",
    price: 160
  },
  {
    id: "piece-04",
    ref: "Acrylic 03",
    image: "assets/library/acrilicos/1000077056.jpg",
    medium: "Acrílico",
    size: "30 x 40 in",
    price: 1150
  },
  {
    id: "piece-05",
    ref: "Oil 02",
    image: "assets/library/oleo/1000071459.jpg",
    medium: "Óleo",
    size: "18 x 24 in",
    price: 760
  },
  {
    id: "piece-06",
    ref: "Acrylic 04",
    image: "assets/library/acrilicos/img_9030.png",
    medium: "Acrílico",
    size: "16 x 20 in",
    price: 180
  }
];

const stage = document.getElementById("category-stage");
const stageKicker = document.getElementById("category-kicker");
const stageTitle = document.getElementById("category-title");
const stageDescription = document.getElementById("category-description");
const categoryPanel = document.getElementById("category-panel");
const radialShell = document.getElementById("radial-menu-shell");
const orbitActiveLabel = document.getElementById("orbit-active-label");
const orbitActiveSubtitle = document.getElementById("orbit-active-subtitle");
const categoryButtons = document.querySelectorAll(".radial-node");
const shopGrid = document.getElementById("shop-grid");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");
const modal = document.getElementById("art-modal");
const modalImage = document.getElementById("modal-image");
const menuButton = document.querySelector(".menu-button");
const siteNav = document.getElementById("site-nav");
const contactForm = document.getElementById("contact-form");
const yearNode = document.getElementById("year");
const collectionControl = document.querySelector(".collection-control");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const radialTransitionLayer = document.createElement("div");
radialTransitionLayer.className = "radial-transition-layer";
radialTransitionLayer.setAttribute("aria-hidden", "true");

if (document.body && radialShell) {
  document.body.append(radialTransitionLayer);
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const cartState = loadCart();
let activeCategory = "acrilicos";
let switchTimeout = null;
let spinTimeout = null;
let isCategoryTransitioning = false;

function loadCart() {
  try {
    const raw = window.localStorage.getItem("alpiz-cart");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  window.localStorage.setItem("alpiz-cart", JSON.stringify(cartState));
}

function renderImagePanel(items) {
  return `
    <div class="category-grid">
      ${items
        .map((src, index) => {
          const layout = mosaicClasses[index % mosaicClasses.length];
          return `
            <button
              class="art-card ${layout}"
              type="button"
              data-preview-src="${src}"
              data-preview-alt="Artwork preview ${index + 1}"
              style="--i:${index}"
            >
              <img src="${src}" alt="Artwork preview ${index + 1}" loading="lazy">
            </button>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderVideoPanel(items) {
  return `
    <div class="process-grid">
      ${items
        .map(
          (src, index) => `
            <figure class="process-card" style="--i:${index}">
              <video autoplay muted loop playsinline preload="metadata" src="${src}" aria-label="Sketch process clip ${index + 1}"></video>
            </figure>
          `
        )
        .join("")}
    </div>
  `;
}

function setActiveButton(category, scope = radialShell) {
  scope?.querySelectorAll(".radial-node").forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute("data-category") === category);
  });
}

function syncRadialShell(scope, category) {
  const data = collectionData[category];
  if (!scope || !data) {
    return;
  }

  scope.dataset.active = category;
  scope.style.setProperty("--menu-rotation", data.rotation);
  setActiveButton(category, scope);

  const labelNode = scope.querySelector(".radial-core strong");
  const subtitleNode = scope.querySelector(".radial-core small");

  if (labelNode) {
    labelNode.textContent = data.label;
  }

  if (subtitleNode) {
    subtitleNode.textContent = data.subtitle;
    subtitleNode.hidden = !data.subtitle;
  }
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function nextFrame() {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(resolve);
    });
  });
}

async function playRadialSelectionTransition(category) {
  if (!radialShell || prefersReducedMotion.matches) {
    return;
  }

  const startRect = radialShell.getBoundingClientRect();
  const targetSize = Math.min(
    Math.max(startRect.width + 96, 320),
    window.innerWidth * 0.72,
    window.innerHeight * 0.72,
    460
  );
  const endRect = {
    left: (window.innerWidth - targetSize) / 2,
    top: (window.innerHeight - targetSize) / 2,
    width: targetSize,
    height: targetSize
  };
  const clone = radialShell.cloneNode(true);

  clone.removeAttribute("id");
  clone.classList.add("radial-transition-shell");
  clone.classList.remove("is-spinning", "is-cloaked");
  clone.querySelectorAll("[id]").forEach((node) => {
    node.removeAttribute("id");
  });
  clone.querySelectorAll(".radial-node").forEach((button) => {
    button.disabled = true;
    button.tabIndex = -1;
  });

  syncRadialShell(clone, activeCategory);

  clone.style.left = `${startRect.left}px`;
  clone.style.top = `${startRect.top}px`;
  clone.style.width = `${startRect.width}px`;
  clone.style.height = `${startRect.height}px`;

  radialTransitionLayer.replaceChildren(clone);
  radialTransitionLayer.classList.add("is-active");
  radialTransitionLayer.setAttribute("aria-hidden", "false");
  radialShell.classList.add("is-cloaked");
  collectionControl?.classList.add("is-transitioning");
  document.body.classList.add("radial-transition-active");

  try {
    await nextFrame();
    clone.classList.add("is-centered");
    clone.style.left = `${endRect.left}px`;
    clone.style.top = `${endRect.top}px`;
    clone.style.width = `${endRect.width}px`;
    clone.style.height = `${endRect.height}px`;

    await wait(420);
    clone.classList.add("is-spinning");
    syncRadialShell(clone, category);

    await wait(560);
    clone.classList.remove("is-spinning");
    syncRadialShell(radialShell, category);
    clone.classList.remove("is-centered");
    clone.style.left = `${startRect.left}px`;
    clone.style.top = `${startRect.top}px`;
    clone.style.width = `${startRect.width}px`;
    clone.style.height = `${startRect.height}px`;

    await wait(420);
  } finally {
    radialTransitionLayer.classList.remove("is-active");
    radialTransitionLayer.setAttribute("aria-hidden", "true");
    radialTransitionLayer.replaceChildren();
    radialShell.classList.remove("is-cloaked");
    collectionControl?.classList.remove("is-transitioning");
    document.body.classList.remove("radial-transition-active");
  }
}

async function renderCategory(category, immediate = false) {
  const data = collectionData[category];
  if (!data) {
    return;
  }

  if ((!immediate && category === activeCategory) || isCategoryTransitioning) {
    return;
  }

  const applyRender = () => {
    activeCategory = category;
    stage.dataset.category = category;
    syncRadialShell(radialShell, category);
    stageKicker.textContent = data.label;
    stageTitle.textContent = data.title;
    stageDescription.textContent = data.description;
    stageDescription.hidden = !data.description;
    orbitActiveLabel.textContent = data.label;
    orbitActiveSubtitle.textContent = data.subtitle;
    orbitActiveSubtitle.hidden = !data.subtitle;
    categoryPanel.innerHTML = data.type === "video" ? renderVideoPanel(data.items) : renderImagePanel(data.items);
    stage.classList.remove("is-switching");
    radialShell.classList.add("is-spinning");
    window.clearTimeout(spinTimeout);
    spinTimeout = window.setTimeout(() => {
      radialShell.classList.remove("is-spinning");
    }, 320);
  };

  if (immediate) {
    applyRender();
    return;
  }

  isCategoryTransitioning = true;
  stage.classList.add("is-switching");

  try {
    await playRadialSelectionTransition(category);
    applyRender();
  } finally {
    isCategoryTransitioning = false;
  }
}
function renderShop() {
  shopGrid.innerHTML = shopItems
    .map(
      (item, index) => `
        <article class="shop-card reveal" style="transition-delay:${index * 80}ms">
          <img src="${item.image}" alt="${item.ref}" loading="lazy">
          <div class="shop-copy">
            <div class="shop-meta-row">
              <span>${item.medium}</span>
              <strong>${currencyFormatter.format(item.price)}</strong>
            </div>
            <p>${item.size}</p>
            <button class="button button-secondary button-full" type="button" data-add-cart="${item.id}">
              Add to inquiry
            </button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  if (!cartState.length) {
    cartItems.innerHTML = `<p class="cart-empty">No works selected yet.</p>`;
    cartTotal.textContent = currencyFormatter.format(0);
    return;
  }

  const rows = cartState
    .map((entry) => {
      const item = shopItems.find((candidate) => candidate.id === entry.id);
      if (!item) {
        return "";
      }

      return `
        <div class="cart-row">
          <img class="cart-thumb" src="${item.image}" alt="${item.ref}">
          <div class="cart-meta">
            <strong>${item.ref}</strong>
            <small>${item.medium} / ${item.size} / ${currencyFormatter.format(item.price)}</small>
          </div>
          <button type="button" data-remove-cart="${item.id}">Remove</button>
        </div>
      `;
    })
    .join("");

  const total = cartState.reduce((sum, entry) => {
    const item = shopItems.find((candidate) => candidate.id === entry.id);
    return item ? sum + item.price : sum;
  }, 0);

  cartItems.innerHTML = rows;
  cartTotal.textContent = currencyFormatter.format(total);
}

function addToCart(itemId) {
  if (cartState.some((entry) => entry.id === itemId)) {
    return;
  }

  cartState.push({ id: itemId });
  saveCart();
  renderCart();
}

function removeFromCart(itemId) {
  const nextItems = cartState.filter((entry) => entry.id !== itemId);
  cartState.length = 0;
  cartState.push(...nextItems);
  saveCart();
  renderCart();
}

function openArtwork(src, alt) {
  modalImage.src = src;
  modalImage.alt = alt || "Artwork preview";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeArtwork() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function handleCheckout() {
  if (!cartState.length) {
    window.alert("Add at least one piece to the inquiry cart first.");
    return;
  }

  const selectedItems = cartState
    .map((entry, index) => {
      const item = shopItems.find((candidate) => candidate.id === entry.id);
      if (!item) {
        return "";
      }

      return `${index + 1}. ${item.ref} / ${item.medium} / ${item.size} / ${currencyFormatter.format(item.price)}`;
    })
    .filter(Boolean)
    .join("\n");

  const subject = encodeURIComponent("Artwork inquiry from ALPIZART website");
  const body = encodeURIComponent(
    `Hello,\n\nI am interested in the following pieces:\n${selectedItems}\n\nPlease let me know availability and next steps.\n\nThank you.`
  );
  window.location.href = `mailto:studio@alpizart.com?subject=${subject}&body=${body}`;
}

function handleContactSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  const subject = encodeURIComponent(`New inquiry from ${name || "website visitor"}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:studio@alpizart.com?subject=${subject}&body=${body}`;
}

function setupReveal() {
  const revealNodes = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

document.addEventListener("click", (event) => {
  const categoryButton = event.target.closest(".radial-node");
  if (categoryButton) {
    renderCategory(categoryButton.getAttribute("data-category"));
    return;
  }

  const addButton = event.target.closest("[data-add-cart]");
  if (addButton) {
    addToCart(addButton.getAttribute("data-add-cart"));
    return;
  }

  const removeButton = event.target.closest("[data-remove-cart]");
  if (removeButton) {
    removeFromCart(removeButton.getAttribute("data-remove-cart"));
    return;
  }

  const previewButton = event.target.closest("[data-preview-src]");
  if (previewButton) {
    openArtwork(previewButton.getAttribute("data-preview-src"), previewButton.getAttribute("data-preview-alt"));
    return;
  }

  if (event.target.closest("[data-close-modal]")) {
    closeArtwork();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeArtwork();
  }
});

checkoutButton.addEventListener("click", handleCheckout);
contactForm.addEventListener("submit", handleContactSubmit);

menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  siteNav.classList.toggle("is-open");
});

yearNode.textContent = new Date().getFullYear();

renderCategory(activeCategory, true);
renderShop();
renderCart();
setupReveal();






