const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const siteHeader = document.querySelector(".site-header");
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("petcarehub-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

if (themeToggle) {
  const setThemeLabel = () => {
    themeToggle.textContent = document.body.classList.contains("dark-theme")
      ? "Light mode"
      : "Dark mode";
  };

  setThemeLabel();
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const currentTheme = document.body.classList.contains("dark-theme")
      ? "dark"
      : "light";
    localStorage.setItem("petcarehub-theme", currentTheme);
    setThemeLabel();
  });
}

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("open");
  });

  navbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("open");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

window.addEventListener("scroll", () => {
  if (!siteHeader) return;

  if (window.scrollY > 10) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
});

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const citySelect = document.getElementById("citySelect");
const priceFilters = document.getElementById("priceFilters");
const groomingPriceList = document.getElementById("groomingPriceList");
const vetPriceList = document.getElementById("vetPriceList");
const boardingPriceList = document.getElementById("boardingPriceList");
const calcCategory = document.getElementById("calcCategory");
const calcService = document.getElementById("calcService");
const calcFrequency = document.getElementById("calcFrequency");
const estimateResult = document.getElementById("estimateResult");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Thanks! Your message has been received.";
    contactForm.reset();
  });
}

const pricingData = {
  Pune: {
    grooming: [
      { service: "Basic bath grooming", price: "₹500-₹900", tier: "budget" },
      { service: "Full grooming", price: "₹1,200-₹2,500", tier: "standard" },
      { service: "Premium breed styling", price: "₹2,500-₹5,000", tier: "premium" },
      { service: "Nail trimming", price: "₹200-₹500", tier: "budget" },
      { service: "Spa grooming", price: "₹800-₹2,000", tier: "standard" }
    ],
    vet: [
      { service: "General consultation", price: "₹300-₹800", tier: "budget" },
      { service: "Emergency consultation", price: "₹1,000-₹3,000", tier: "premium" },
      { service: "Vaccination", price: "₹700-₹2,500", tier: "standard" },
      { service: "Surgery", price: "₹5,000-₹50,000+", tier: "premium" },
      { service: "Home vet visit", price: "₹1,000-₹3,500", tier: "standard" }
    ],
    boarding: [
      { service: "Standard boarding", price: "₹800-₹1,500/day", tier: "standard" },
      { service: "Luxury boarding", price: "₹2,000-₹5,000/day", tier: "premium" },
      { service: "Cat boarding", price: "₹500-₹1,200/day", tier: "budget" },
      { service: "Daycare", price: "₹300-₹1,000/day", tier: "budget" }
    ]
  },
  Mumbai: {
    grooming: [
      { service: "Basic bath grooming", price: "₹700-₹1,200", tier: "budget" },
      { service: "Full grooming", price: "₹1,500-₹3,000", tier: "standard" },
      { service: "Premium breed styling", price: "₹3,000-₹6,000", tier: "premium" },
      { service: "Nail trimming", price: "₹300-₹700", tier: "budget" },
      { service: "Spa grooming", price: "₹1,000-₹2,500", tier: "standard" }
    ],
    vet: [
      { service: "General consultation", price: "₹500-₹1,200", tier: "standard" },
      { service: "Emergency consultation", price: "₹1,500-₹4,000", tier: "premium" },
      { service: "Vaccination", price: "₹900-₹3,000", tier: "standard" },
      { service: "Surgery", price: "₹7,000-₹70,000+", tier: "premium" },
      { service: "Home vet visit", price: "₹1,500-₹4,500", tier: "premium" }
    ],
    boarding: [
      { service: "Standard boarding", price: "₹1,000-₹2,000/day", tier: "standard" },
      { service: "Luxury boarding", price: "₹2,500-₹6,000/day", tier: "premium" },
      { service: "Cat boarding", price: "₹700-₹1,500/day", tier: "budget" },
      { service: "Daycare", price: "₹500-₹1,500/day", tier: "standard" }
    ]
  },
  Bengaluru: {
    grooming: [
      { service: "Basic bath grooming", price: "₹600-₹1,100", tier: "budget" },
      { service: "Full grooming", price: "₹1,400-₹2,800", tier: "standard" },
      { service: "Premium breed styling", price: "₹2,800-₹5,500", tier: "premium" },
      { service: "Nail trimming", price: "₹250-₹600", tier: "budget" },
      { service: "Spa grooming", price: "₹900-₹2,200", tier: "standard" }
    ],
    vet: [
      { service: "General consultation", price: "₹400-₹1,000", tier: "standard" },
      { service: "Emergency consultation", price: "₹1,200-₹3,500", tier: "premium" },
      { service: "Vaccination", price: "₹800-₹2,800", tier: "standard" },
      { service: "Surgery", price: "₹6,000-₹60,000+", tier: "premium" },
      { service: "Home vet visit", price: "₹1,200-₹3,800", tier: "standard" }
    ],
    boarding: [
      { service: "Standard boarding", price: "₹900-₹1,800/day", tier: "standard" },
      { service: "Luxury boarding", price: "₹2,200-₹5,200/day", tier: "premium" },
      { service: "Cat boarding", price: "₹600-₹1,300/day", tier: "budget" },
      { service: "Daycare", price: "₹400-₹1,200/day", tier: "budget" }
    ]
  }
};

function renderPriceList(targetElement, items, selectedTier) {
  if (!targetElement) return;

  const filteredItems =
    selectedTier === "all"
      ? items
      : items.filter((item) => item.tier === selectedTier);

  if (!filteredItems.length) {
    targetElement.innerHTML = "<li class=\"empty-price\">No services in this filter.</li>";
    return;
  }

  targetElement.innerHTML = filteredItems
    .map(
      (item) =>
        `<li><span>${item.service}</span><strong>${item.price}</strong></li>`
    )
    .join("");
}

function renderPricing() {
  if (!citySelect) return;

  const selectedCity = citySelect.value;
  const selectedFilterButton = document.querySelector(".filter-btn.active");
  const selectedTier = selectedFilterButton
    ? selectedFilterButton.dataset.tier
    : "all";
  const cityPricing = pricingData[selectedCity];

  if (!cityPricing) return;

  renderPriceList(groomingPriceList, cityPricing.grooming, selectedTier);
  renderPriceList(vetPriceList, cityPricing.vet, selectedTier);
  renderPriceList(boardingPriceList, cityPricing.boarding, selectedTier);
  renderCalculatorServices();
  updateEstimate();
}

if (citySelect) {
  citySelect.addEventListener("change", renderPricing);
}

if (priceFilters) {
  priceFilters.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      priceFilters.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.remove("active");
      });
      button.classList.add("active");
      renderPricing();
    });
  });
}

renderPricing();

function getActiveTier() {
  const selectedFilterButton = document.querySelector(".filter-btn.active");
  return selectedFilterButton ? selectedFilterButton.dataset.tier : "all";
}

function getCurrentServiceList() {
  if (!citySelect || !calcCategory) return [];

  const selectedCity = citySelect.value;
  const selectedCategory = calcCategory.value;
  const tier = getActiveTier();
  const cityPricing = pricingData[selectedCity];

  if (!cityPricing || !cityPricing[selectedCategory]) return [];

  const items = cityPricing[selectedCategory];
  return tier === "all" ? items : items.filter((item) => item.tier === tier);
}

function renderCalculatorServices() {
  if (!calcService) return;

  const services = getCurrentServiceList();
  if (!services.length) {
    calcService.innerHTML = "<option value=\"\">No services available</option>";
    return;
  }

  calcService.innerHTML = services
    .map((item) => `<option value="${item.service}">${item.service}</option>`)
    .join("");
}

function parsePriceRange(priceText) {
  const cleaned = priceText.replace(/\/day/g, "").replace(/\+/g, "");
  const numbers = cleaned.match(/\d[\d,]*/g);
  if (!numbers || !numbers.length) return { min: 0, max: 0 };

  const parsed = numbers.map((value) => Number(value.replace(/,/g, "")));
  const min = parsed[0];
  const max = parsed.length > 1 ? parsed[1] : parsed[0];
  return { min, max };
}

function formatINR(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function updateEstimate() {
  if (!estimateResult || !calcService || !calcFrequency) return;

  const services = getCurrentServiceList();
  const selected = services.find((item) => item.service === calcService.value);
  if (!selected) {
    estimateResult.innerHTML = "Estimated monthly range: <strong>Not available</strong>";
    return;
  }

  const timesPerMonth = Math.max(1, Number(calcFrequency.value) || 1);
  const { min, max } = parsePriceRange(selected.price);
  const monthlyMin = min * timesPerMonth;
  const monthlyMax = max * timesPerMonth;

  estimateResult.innerHTML = `Estimated monthly range: <strong>${formatINR(monthlyMin)} - ${formatINR(monthlyMax)}</strong>`;
}

if (calcCategory) {
  calcCategory.addEventListener("change", () => {
    renderCalculatorServices();
    updateEstimate();
  });
}

if (calcService) {
  calcService.addEventListener("change", updateEstimate);
}

if (calcFrequency) {
  calcFrequency.addEventListener("input", updateEstimate);
}
