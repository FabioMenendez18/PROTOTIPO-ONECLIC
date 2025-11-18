// ==========================
// Datos de propiedades (maqueta)
// ==========================
const properties = [
  {
    id: "p1",
    title: "Departamento moderno en Miraflores",
    location: "Miraflores, Lima",
    price: "US$ 180,000",
    area: "85 m²",
    beds: 3,
    baths: 2,
    type: "venta",
    zone: "miraflores",
    priceRange: 2,
    tag: "En venta",
    image:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=900&q=80",
    description:
      "Departamento de ejemplo en Miraflores, ideal para maqueta. Aquí podrás reemplazar por la descripción real del inmueble."
  },
  {
    id: "p2",
    title: "Flat con balcón en Surco",
    location: "Santiago de Surco, Lima",
    price: "US$ 155,000",
    area: "78 m²",
    beds: 3,
    baths: 2,
    type: "venta",
    zone: "surco",
    priceRange: 2,
    tag: "En venta",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    description:
      "Flat de ejemplo en Surco. Detalla aquí las ventajas de la zona, cercanía a parques, colegios, etc."
  },
  {
    id: "p3",
    title: "Loft ejecutivo",
    location: "San Isidro, Lima",
    price: "US$ 230,000",
    area: "65 m²",
    beds: 1,
    baths: 1,
    type: "venta",
    zone: "lima",
    priceRange: 3,
    tag: "En venta",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    description:
      "Loft para profesionales que buscan vivir cerca del centro financiero. Puedes indicar puntos claves aquí."
  },
  {
    id: "p4",
    title: "Casa familiar con jardín",
    location: "La Molina, Lima",
    price: "US$ 320,000",
    area: "220 m²",
    beds: 4,
    baths: 3,
    type: "venta",
    zone: "la-molina",
    priceRange: 3,
    tag: "En venta",
    image:
      "https://images.unsplash.com/photo-1600585154340-0ef3c08c0632?auto=format&fit=crop&w=900&q=80",
    description:
      "Casa de ejemplo con jardín amplio, ideal para familias. Reemplaza este texto por las características reales."
  },
  {
    id: "p5",
    title: "Mini departamento amoblado",
    location: "Barranco, Lima",
    price: "US$ 750 / mes",
    area: "45 m²",
    beds: 1,
    baths: 1,
    type: "alquiler",
    zone: "lima",
    priceRange: 1,
    tag: "En alquiler",
    image:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=900&q=80",
    description:
      "Ejemplo de alquiler amoblado en zona bohemia. Ideal para estudiantes o jóvenes profesionales."
  },
  {
    id: "p6",
    title: "Departamento cerca al mar",
    location: "Magdalena del Mar, Lima",
    price: "US$ 900 / mes",
    area: "92 m²",
    beds: 3,
    baths: 2,
    type: "alquiler",
    zone: "lima",
    priceRange: 2,
    tag: "En alquiler",
    image:
      "https://images.unsplash.com/photo-1501127122-f385ca6ddd9d?auto=format&fit=crop&w=900&q=80",
    description:
      "Departamento de ejemplo a pocas cuadras del malecón. Tú podrás ajustar los detalles reales."
  },
  {
    id: "p7",
    title: "Proyecto multifamiliar Oneclic",
    location: "Lima Metropolitana",
    price: "Desde US$ 120,000",
    area: "Desde 60 m²",
    beds: 2,
    baths: 2,
    type: "proyecto",
    zone: "lima",
    priceRange: 2,
    tag: "Proyecto",
    image:
      "https://images.unsplash.com/photo-1512914890250-353c97c9e7e2?auto=format&fit=crop&w=900&q=80",
    description:
      "Maqueta de proyecto inmobiliario que podrás reemplazar con un proyecto real gestionado por tu empresa."
  },
  {
    id: "p8",
    title: "Oficina implementada",
    location: "Centro de Lima",
    price: "US$ 1,200 / mes",
    area: "110 m²",
    beds: 0,
    baths: 2,
    type: "alquiler",
    zone: "lima",
    priceRange: 3,
    tag: "En alquiler",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    description:
      "Espacio de oficina de referencia. En el futuro podrás colocar las características reales de tu oferta."
  },
  {
    id: "p9",
    title: "Terreno para proyecto residencial",
    location: "Chiclayo, Perú",
    price: "US$ 200,000",
    area: "450 m²",
    beds: 0,
    baths: 0,
    type: "venta",
    zone: "lima",
    priceRange: 3,
    tag: "En venta",
    image:
      "https://images.unsplash.com/photo-1528744598421-b7b93e12df0b?auto=format&fit=crop&w=900&q=80",
    description:
      "Terreno de ejemplo para desarrollo. Usa este espacio para explicar el potencial del lote."
  },
  {
    id: "p10",
    title: "Suite corporativa",
    location: "San Borja, Lima",
    price: "US$ 140,000",
    area: "55 m²",
    beds: 1,
    baths: 1,
    type: "venta",
    zone: "lima",
    priceRange: 2,
    tag: "En venta",
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    description:
      "Suite de ejemplo pensada para ejecutivos. Reemplaza el contenido por el de tu propiedad real."
  }
];

// ==========================
// Utilidades
// ==========================

function getCurrentPage() {
  const body = document.body;
  return body ? body.getAttribute("data-page") : null;
}

// Marcar link activo según página
function highlightActiveNav() {
  const page = getCurrentPage();
  const links = document.querySelectorAll(".nav-link");

  links.forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.classList.remove("active");

    if (
      (page === "inicio" && href.includes("index.html")) ||
      (page === "propiedades" && href.includes("propiedades.html")) ||
      (page === "propiedad" && href.includes("propiedades.html")) ||
      (page === "staff" && href.includes("staff.html")) ||
      (page === "contacto" && href.includes("contacto.html"))
    ) {
      link.classList.add("active");
    }
  });
}

// ==========================
// Menú responsive
// ==========================

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // Cerrar al hacer click en un link
  nav.addEventListener("click", (e) => {
    if (e.target.matches(".nav-link")) {
      nav.classList.remove("open");
    }
  });
}

// ==========================
// Scroll reveal con IntersectionObserver
// ==========================

function setupScrollReveal() {
  // solo elementos que aún no fueron revelados
  const revealElements = document.querySelectorAll(
    ".reveal:not(.reveal-visible)"
  );
  if (!("IntersectionObserver" in window) || revealElements.length === 0) {
    revealElements.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

// ==========================
// Hero slider (Inicio)
// ==========================

function setupHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");

  if (slides.length === 0 || dots.length === 0) return;

  let current = 0;
  let intervalId;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
      dots[i].classList.toggle("active", i === index);
    });
    current = index;
  }

  function nextSlide() {
    let next = current + 1;
    if (next >= slides.length) next = 0;
    showSlide(next);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      resetInterval();
    });
  });

  function resetInterval() {
    clearInterval(intervalId);
    intervalId = setInterval(nextSlide, 6000);
  }

  intervalId = setInterval(nextSlide, 6000);
}

// ==========================
// Propiedades destacadas (Inicio)
// ==========================

function renderFeaturedProperties() {
  const container = document.getElementById("featured-properties");
  if (!container) return;

  const featured = properties.slice(0, 3);
  container.innerHTML = featured
    .map(
      (prop) => `
      <article class="property-card reveal">
        <div class="property-media" style="background-image:url('${prop.image}')">
          <span class="property-tag">${prop.tag}</span>
        </div>
        <div class="property-body">
          <h3 class="property-title">${prop.title}</h3>
          <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${prop.location}</p>
          <p class="property-price">${prop.price}</p>
          <div class="property-meta">
            <span><i class="fa-solid fa-ruler-combined"></i> ${prop.area}</span>
            <span><i class="fa-solid fa-bed"></i> ${prop.beds || 0} hab.</span>
            <span><i class="fa-solid fa-bath"></i> ${prop.baths || 0} baños</span>
          </div>
        </div>
        <div class="property-footer">
          <a href="propiedad.html?id=${prop.id}" class="property-link">
            Ver detalle <i class="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </article>`
    )
    .join("");

  // volver a registrar los elementos para el efecto de aparición
  setupScrollReveal();
}

// ==========================
// Lista de propiedades (Nuestras propiedades)
// ==========================

function filterProperties(props) {
  const typeSelect = document.getElementById("filter-type");
  const locSelect = document.getElementById("filter-location");
  const priceSelect = document.getElementById("filter-price");

  let filtered = [...props];

  if (typeSelect && typeSelect.value !== "all") {
    filtered = filtered.filter((p) => p.type === typeSelect.value);
  }

  if (locSelect && locSelect.value !== "all") {
    filtered = filtered.filter(
      (p) =>
        p.zone === locSelect.value ||
        p.location.toLowerCase().includes(locSelect.value)
    );
  }

  if (priceSelect && priceSelect.value !== "all") {
    const selectedRange = parseInt(priceSelect.value, 10);
    filtered = filtered.filter((p) => p.priceRange === selectedRange);
  }

  return filtered;
}

function renderPropertyList() {
  const container = document.getElementById("property-list");
  if (!container) return;

  const props = filterProperties(properties);

  if (props.length === 0) {
    container.innerHTML =
      "<p>No se encontraron propiedades con los filtros seleccionados.</p>";
    return;
  }

  container.innerHTML = props
    .map(
      (prop) => `
      <article class="property-card reveal">
        <div class="property-media" style="background-image:url('${prop.image}')">
          <span class="property-tag">${prop.tag}</span>
        </div>
        <div class="property-body">
          <h3 class="property-title">${prop.title}</h3>
          <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${prop.location}</p>
          <p class="property-price">${prop.price}</p>
          <div class="property-meta">
            <span><i class="fa-solid fa-ruler-combined"></i> ${prop.area}</span>
            <span><i class="fa-solid fa-bed"></i> ${prop.beds || 0} hab.</span>
            <span><i class="fa-solid fa-bath"></i> ${prop.baths || 0} baños</span>
          </div>
        </div>
        <div class="property-footer">
          <a href="propiedad.html?id=${prop.id}" class="btn btn-primary" style="font-size:0.8rem;">
            Ver detalle
          </a>
          <a href="https://wa.me/51999999999?text=Hola%20Oneclic%2C%20me%20interesa%20la%20propiedad%20${encodeURIComponent(
            prop.title
          )}" target="_blank" class="property-link">
            <i class="fab fa-whatsapp"></i> WhatsApp
          </a>
        </div>
      </article>`
    )
    .join("");

  setupScrollReveal();
}

function setupPropertyFilters() {
  const typeSelect = document.getElementById("filter-type");
  const locSelect = document.getElementById("filter-location");
  const priceSelect = document.getElementById("filter-price");
  if (!typeSelect || !locSelect || !priceSelect) return;

  [typeSelect, locSelect, priceSelect].forEach((select) => {
    select.addEventListener("change", () => {
      renderPropertyList();
    });
  });
}

// ==========================
// Detalle de propiedad
// ==========================

function renderPropertyDetail() {
  const container = document.getElementById("property-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const property = properties.find((p) => p.id === id);

  if (!property) {
    container.innerHTML =
      "<p>No se encontró la propiedad solicitada. Vuelve a la lista de propiedades.</p><p><a class='property-link' href='propiedades.html'>← Volver a propiedades</a></p>";
    return;
  }

  const whatsappLink = `https://wa.me/51999999999?text=${encodeURIComponent(
    `Hola Oneclic, me interesa la propiedad "${property.title}" (${property.location}).`
  )}`;

  container.innerHTML = `
    <div>
      <div class="property-gallery-main" style="background-image:url('${property.image}')"></div>
      <div class="property-gallery-thumbs">
        <div style="background-image:url('${property.image}')"></div>
        <div style="background-image:url('${property.image}')"></div>
        <div style="background-image:url('${property.image}')"></div>
      </div>
    </div>
    <div>
      <div class="property-detail-header">
        <h1>${property.title}</h1>
        <p class="property-detail-location"><i class="fa-solid fa-location-dot"></i> ${property.location}</p>
        <p class="property-detail-price">${property.price}</p>
        <div class="property-detail-meta">
          <span><i class="fa-solid fa-ruler-combined"></i> ${property.area}</span>
          <span><i class="fa-solid fa-bed"></i> ${property.beds || 0} hab.</span>
          <span><i class="fa-solid fa-bath"></i> ${property.baths || 0} baños</span>
          <span><i class="fa-solid fa-tag"></i> ${property.tag}</span>
        </div>
      </div>

      <div class="property-detail-description">
        <p>${property.description}</p>
        <p>
          Aquí puedes añadir información más detallada: año de construcción, mantenimiento, áreas comunes,
          vista, estacionamientos, etc.
        </p>
      </div>

      <div class="property-detail-form">
        <h3>¿Te interesa esta propiedad?</h3>
        <form id="property-contact-form">
          <div class="form-group">
            <label for="pc-name">Nombre completo</label>
            <input type="text" id="pc-name" name="pc-name" required />
          </div>
          <div class="form-group">
            <label for="pc-email">Correo electrónico</label>
            <input type="email" id="pc-email" name="pc-email" required />
          </div>
          <div class="form-group">
            <label for="pc-phone">Teléfono</label>
            <input type="tel" id="pc-phone" name="pc-phone" />
          </div>
          <div class="form-group">
            <label for="pc-message">Mensaje</label>
            <textarea id="pc-message" name="pc-message" rows="3" required>
Estoy interesado/a en la propiedad "${property.title}" ubicada en ${property.location}. Me gustaría recibir más información.
            </textarea>
          </div>
          <button type="submit" class="btn btn-primary">Enviar consulta</button>
          <a href="${whatsappLink}" target="_blank" class="btn btn-outline" style="margin-left:0.4rem;">
            <i class="fab fa-whatsapp"></i> Consultar por WhatsApp
          </a>
        </form>
        <p class="form-note">*Formulario de ejemplo. Más adelante podrás conectarlo a tu sistema real.</p>
      </div>

      <p style="margin-top:1rem;">
        <a href="propiedades.html" class="property-link">← Volver a la lista de propiedades</a>
      </p>
    </div>
  `;

  const form = document.getElementById("property-contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert(
        "Esta es una maqueta. Aquí luego podrás enviar el formulario a tu correo o sistema."
      );
      form.reset();
    });
  }

  setupScrollReveal();
}

// ==========================
// Formularios (contacto general)
// ==========================

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Formulario de maqueta enviado. Aquí luego podrás integrar tu backend.");
    form.reset();
  });
}

// ==========================
// Año dinámico en footer
// ==========================

function setCurrentYear() {
  const yearSpans = document.querySelectorAll("#year");
  const year = new Date().getFullYear();
  yearSpans.forEach((span) => (span.textContent = year));
}

// ==========================
// Inicialización general
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNav();
  setupNavToggle();
  setupScrollReveal();
  setCurrentYear();

  const page = getCurrentPage();

  if (page === "inicio") {
    setupHeroSlider();
    renderFeaturedProperties();
  }

  if (page === "propiedades") {
    setupPropertyFilters();
    renderPropertyList();
  }

  if (page === "propiedad") {
    renderPropertyDetail();
  }

  if (page === "contacto") {
    setupContactForm();
  }
});
