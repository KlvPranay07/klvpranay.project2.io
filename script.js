const bikes = [
  {
    model: "Yamaha YZF-R15 V4",
    brand: "Yamaha",
    category: "sport",
    engine: "155 cc",
    power: "18.4 PS",
    speed: "~140 km/h",
    weight: "141 kg"
  },
  {
    model: "Royal Enfield Interceptor 650",
    brand: "Royal Enfield",
    category: "cruiser",
    engine: "648 cc",
    power: "47.5 PS",
    speed: "~170 km/h",
    weight: "218 kg"
  },
  {
    model: "KTM 390 Adventure",
    brand: "KTM",
    category: "adventure",
    engine: "373 cc",
    power: "43.5 PS",
    speed: "~155 km/h",
    weight: "177 kg"
  },
  {
    model: "BMW S 1000 RR",
    brand: "BMW Motorrad",
    category: "sport",
    engine: "999 cc",
    power: "210 PS",
    speed: "~303 km/h",
    weight: "197 kg"
  },
  {
    model: "Triumph Bonneville T120",
    brand: "Triumph",
    category: "cruiser",
    engine: "1200 cc",
    power: "80 PS",
    speed: "~190 km/h",
    weight: "236 kg"
  },
  {
    model: "Honda Africa Twin",
    brand: "Honda",
    category: "adventure",
    engine: "1084 cc",
    power: "101 PS",
    speed: "~200 km/h",
    weight: "226 kg"
  }
];

const bikeGrid = document.getElementById("bikeGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Modal elements
const specModal = document.getElementById("specModal");
const closeModal = document.getElementById("closeModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalBrand = document.getElementById("modalBrand");
const modalEngine = document.getElementById("modalEngine");
const modalPower = document.getElementById("modalPower");
const modalSpeed = document.getElementById("modalSpeed");
const modalWeight = document.getElementById("modalWeight");

function renderBikes(filter = "all") {
  bikeGrid.innerHTML = "";
  const filtered = filter === "all" ? bikes : bikes.filter(b => b.category === filter);

  filtered.forEach(bike => {
    const card = document.createElement("article");
    card.className = "bike-card";
    card.innerHTML = `
      <div>
        <span class="bike-tag">${bike.category}</span>
        <h3>${bike.model}</h3>
        <p>${bike.brand}</p>
      </div>
      <div class="card-footer">
        <span class="engine-badge">${bike.engine}</span>
        <button class="spec-btn" type="button">View Specs</button>
      </div>
    `;

    card.querySelector(".spec-btn").addEventListener("click", () => {
      openSpecs(bike);
    });

    bikeGrid.appendChild(card);
  });
}

function openSpecs(bike) {
  modalCategory.textContent = bike.category;
  modalTitle.textContent = bike.model;
  modalBrand.textContent = bike.brand;
  modalEngine.textContent = bike.engine;
  modalPower.textContent = bike.power;
  modalSpeed.textContent = bike.speed;
  modalWeight.textContent = bike.weight;
  specModal.classList.add("open");
}

closeModal.addEventListener("click", () => {
  specModal.classList.remove("open");
});

specModal.addEventListener("click", event => {
  if (event.target === specModal) {
    specModal.classList.remove("open");
  }
});

// Filter buttons
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderBikes(btn.dataset.filter);
  });
});

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Suggestion form (adds the bike straight to the grid!)
const suggestForm = document.getElementById("suggestForm");
const formMessage = document.getElementById("formMessage");

suggestForm.addEventListener("submit", event => {
  event.preventDefault();
  const model = document.getElementById("bikeModel").value.trim();
  const brand = document.getElementById("bikeBrand").value.trim();
  const engine = document.getElementById("bikeEngine").value.trim();
  const category = document.getElementById("categorySelect").value;

  if (!model || !brand || !engine || !category) {
    formMessage.textContent = "Please fill in all fields.";
    return;
  }

  bikes.unshift({
    model,
    brand,
    category,
    engine,
    power: "Custom",
    speed: "Varies",
    weight: "N/A"
  });

  renderBikes("all");
  filterButtons.forEach(b => b.classList.remove("active"));
  document.querySelector('[data-filter="all"]').classList.add("active");

  formMessage.textContent = `${model} has been added to the garage!`;
  suggestForm.reset();
});

// Initial render
renderBikes();