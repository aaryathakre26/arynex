const categoryNames = [
  'APIs (Active Ingredients)',
  'Excipients & Polymers',
  'Stearates & Citrates',
  'Minerals & Salts',
  'Antacids & Related',
  'Others',
  'Machinery & Packaging Solutions',
];

const catalogue = [];
function add(category, rows) {
  rows.forEach(([name, image, aliases = [], alsoIn = []]) => {
    catalogue.push({ name, image, category, alsoIn, aliases });
  });
}

add(categoryNames[0], [
  ['Aceclofenac', 'Aceclofenac.jpg', ['Aceclofenac Na/K', 'Aceclofenac Sodium Potassium']],
  ['Aceclofenac Sodium', 'Aceclofenac Sodium.jpg', ['Aceclofenac Na', 'Aceclofenac (Na/K)']],
  ['Aceclofenac Potassium', 'Aceclofenac Potassium.jpg', ['Aceclofenac K', 'Aceclofenac (Na/K)']],
  ['Albendazole', 'Albendazole.jpg'],
  ['Amlodipine Besylate', 'Amlodipine Besylate.jpg'],
  ['Atorvastatin', 'Atorvastatin.jpg'],
  ['Cefixime', 'Cefixime.jpg'],
  ['Losartan', 'Losartan.jpg'],
  ['Pioglitazone', 'Pioglitazone.jpg'],
  ['Sitagliptin', 'Sitagliptin.jpg'],
  ['Valsartan', 'Valsartan.jpg'],
]);

add(categoryNames[1], [
  ['Microcrystalline Cellulose 101', 'Microcrystalline Cellulose 101.jpg', ['MCC 101', 'MCC']],
  ['Microcrystalline Cellulose 102', 'Microcrystalline Cellulose 102.jpg', ['MCC 102', 'MCC']],
  ['Microcrystalline Cellulose 112', 'Microcrystalline Cellulose 112.jpg', ['MCC 112', 'MCC']],
  ['Microcrystalline Cellulose 200', 'Microcrystalline Cellulose 200.jpg', ['MCC 200', 'MCC']],
  ['Microcrystalline Cellulose 591', 'Microcrystalline Cellulose 591.jpg', ['MCC 591', 'MCC']],
  ['Microcrystalline Cellulose 581', 'Microcrystalline Cellulose 581.jpg', ['MCC 581', 'MCC']],
  ['HPMC E5', 'HPMC E5.jpg', ['Hydroxypropyl Methylcellulose E5', 'HPMC']],
  ['HPMC E15', 'HPMC E15.jpg', ['Hydroxypropyl Methylcellulose E15', 'HPMC']],
  ['HPMC E4', 'HPMC E4.jpg', ['Hydroxypropyl Methylcellulose E4', 'HPMC']],
  ['HPMC E6', 'HPMC E6.jpg', ['Hydroxypropyl Methylcellulose E6', 'HPMC']],
  ['HPMC K100', 'HPMC K100.jpg', ['Hydroxypropyl Methylcellulose K100', 'HPMC']],
  ['Cross-Carmellose Sodium', 'Cross-Carmellose Sodium.jpg', ['Croscarmellose Sodium']],
  ['CMC Sodium', 'CMC Sodium.jpg', ['Sodium Carboxymethyl Cellulose', 'CMC Sodium grade']],
  ['CMC Calcium', 'CMC Calcium.jpg', ['Calcium Carboxymethyl Cellulose', 'CMC Calcium grade']],
  ['PVP K-25', 'PVP K-25.jpg', ['Polyvinylpyrrolidone K-25', 'Povidone']],
  ['PVP K-30', 'PVP K-30.jpg', ['Polyvinylpyrrolidone K-30', 'Povidone']],
  ['PVP K-90', 'PVP K-90.jpg', ['Polyvinylpyrrolidone K-90', 'Povidone']],
  ['Colloidal Silica', 'Colloidal Silica.jpg', ['Colloidal Silicon Dioxide', 'Silica']],
  ['Fumed Silica', 'Fumed Silica.jpg', ['Fumed Silicon Dioxide', 'Silica']],
  ['Lactose', 'Lactose.jpg'],
  ['Mannitol', 'Mannitol Excipient.jpg', [], ['Others']],
  ['Talc', 'Talc.jpg'],
]);

add(categoryNames[2], [
  ['Magnesium Stearate', 'Magnesium Stearate.jpg'],
  ['Calcium Stearate', 'Calcium Stearate.jpg'],
  ['Zinc Stearate', 'Zinc Stearate.jpg'],
  ['Sodium Stearate', 'Sodium Stearate.jpg'],
  ['Stearic Acid', 'Stearic Acid.jpg'],
  ['Sodium Stearyl Fumarate', 'Sodium Stearyl Fumarate.jpg', ['SSF']],
  ['Sodium Citrate', 'Sodium Citrate.jpg'],
  ['Calcium Citrate', 'Calcium Citrate.jpg'],
  ['Calcium Maleate', 'Calcium Maleate.jpg'],
  ['Citric Acid Monohydrate', 'Citric Acid Monohydrate.jpg', ['Citric Acid Mono']],
  ['Citric Acid Anhydrous', 'Citric Acid Anhydrous.jpg'],
  ['Magnesium Citrate Maleate', 'Magnesium Citrate Maleate.jpg'],
]);

add(categoryNames[3], [
  ['Ferric Carboxymaltose', 'Ferric Carboxymaltose.jpg'],
  ['Iron Polymaltose', 'Iron Polymaltose.jpg'],
  ['Iron Isomaltoside', 'Iron Isomaltoside.jpg'],
  ['Ferrous Ascorbate', 'Ferrous Ascorbate.jpg'],
  ['Ferrous Bisglycinate', 'Ferrous Bisglycinate.jpg'],
  ['Ferrous Fumarate', 'Ferrous Fumarate.jpg'],
  ['Ferric Citrate', 'Ferric Citrate.jpg'],
  ['Ferric Orthophosphate', 'Ferric Orthophosphate.jpg'],
  ['Ferric Pyrophosphate', 'Ferric Pyrophosphate.jpg'],
  ['Calcium Carbonate', 'Calcium Carbonate.jpg'],
  ['Calcium Gluconate', 'Calcium Gluconate.jpg'],
  ['Calcium Phosphate', 'Calcium Phosphate.jpg'],
  ['Zinc Oxide', 'Zinc Oxide.jpg'],
  ['Zinc Sulphate', 'Zinc Sulphate.jpg'],
]);

add(categoryNames[4], [
  ['Simethicone 30%', 'Simethicone 30%.jpg', ['Simethicone']],
  ['Simethicone 50%', 'Simethicone 50%.jpg', ['Simethicone']],
  ['Simethicone 100%', 'Simethicone 100%.jpg', ['Simethicone']],
  ['Magnesium Hydroxide', 'Magnesium Hydroxide.jpg'],
  ['Magnesium Oxide', 'Magnesium Oxide.jpg'],
  ['Magnesium Trisilicate', 'Magnesium Trisilicate.jpg'],
  ['Aluminium Hydroxide', 'Aluminium Hydroxide.jpg'],
  ['Aluminium Silicate', 'Aluminium Silicate.jpg'],
  ['Magaldrate', 'Magaldrate.jpg'],
  ['Sucralfate', 'Sucralfate.jpg'],
]);

add(categoryNames[5], [
  ['Titanium Dioxide', 'Titanium Dioxide.jpg'],
  ['Polysorbate', 'Polysorbate.jpg'],
  ['Glycerine', 'Glycerine.jpg'],
  ['Sucralose', 'Sucralose.jpg'],
  ['Lactulose', 'Lactulose.jpg'],
  ['Methyl Paraben', 'Methyl Paraben.jpg', ['Methylparaben', 'Parabens']],
  ['Propyl Paraben', 'Propyl Paraben.jpg', ['Propylparaben', 'Parabens']],
  ['Kaolin', 'Kaolin.jpg', ['Kaoline']],
  ['Calamine', 'Calamine.jpg'],
  ['Psyllium Husk', 'Psyllium Husk.jpg'],
]);

add(categoryNames[6], [
  ['Pharma Process Equipment', 'Pharma Process Equipment.jpg', ['Pharmaceutical Process Equipment']],
  ['Filling & Blister Packing Unit', 'Filling and Blister Packing Unit.jpg', ['Filling and Blister Packing Unit']],
  ['Lab-Scale R&D Machines', 'Lab Scale R&D Machines.jpg', ['Lab Scale R&D Machines', 'Research and Development']],
  ['HDPE Bottle Packaging', 'HDPE Bottle Packaging.jpg', ['HDPE Bottles', 'Packaging']],
  ['PET Bottle Packaging', 'PET Bottle Packaging.jpg', ['PET Bottles', 'Packaging']],
  ['Pharmaceutical Blister Pack', 'Pharmaceutical Blister Pack.jpg', ['Blister Packaging', 'Blisters']],
  ['Alu-Alu Blister Pack', 'Alu-Alu Blister Pack.jpg', ['Alu-Alu Packaging', 'Aluminium Blister Pack']],
]);

const searchInput = document.querySelector('#product-search');
const clearSearch = document.querySelector('#clear-search');
const filters = document.querySelector('#category-filters');
const productGrid = document.querySelector('#product-grid');
const portfolioCount = document.querySelector('#portfolio-count');
const resultsHeading = document.querySelector('#results-heading');
const resultsCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#no-results');
const loadMoreArea = document.querySelector('#load-more-area');
const loadMoreStatus = document.querySelector('#load-more-status');
const loadMoreSentinel = document.querySelector('#load-more-sentinel');
const loadMoreButton = document.querySelector('#load-more-button');
const batchSize = 20;
let activeCategory = 'All products';
let reverseAlphabetical = false;
let matchingProducts = [];
let shownProductCount = 0;

const categoryCounts = new Map(categoryNames.map((name) => [
  name,
  catalogue.filter((product) => product.category === name || product.alsoIn.includes(name)).length,
]));

function makeFilter(label, count) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `category-filter${activeCategory === label ? ' selected' : ''}`;
  button.setAttribute('aria-pressed', String(activeCategory === label));
  button.innerHTML = `<span>${label}</span><b>${count}</b>`;
  button.addEventListener('click', () => {
    activeCategory = label;
    renderFilters();
    renderProducts();
    productGrid.classList.remove('fade-in');
    void productGrid.offsetWidth;
    productGrid.classList.add('fade-in');
    window.clearTimeout(productGrid.fadeTimer);
    productGrid.fadeTimer = window.setTimeout(() => productGrid.classList.remove('fade-in'), 450);
  });
  return button;
}

function renderFilters() {
  filters.replaceChildren(makeFilter('All products', catalogue.length));
  categoryNames.forEach((name) => filters.append(makeFilter(name, categoryCounts.get(name))));
}

function normalize(value) {
  return value.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').trim();
}

function renderProducts() {
  const query = normalize(searchInput.value);
  clearSearch.hidden = !searchInput.value;
  matchingProducts = catalogue.filter((product) => {
    const categoryMatch = activeCategory === 'All products' || product.category === activeCategory || product.alsoIn.includes(activeCategory);
    const searchable = normalize([product.name, product.category, ...product.alsoIn, ...product.aliases].join(' '));
    return categoryMatch && searchable.includes(query);
  }).sort((a, b) => a.name.localeCompare(b.name) * (reverseAlphabetical ? -1 : 1));

  productGrid.replaceChildren();
  shownProductCount = 0;
  const categoryTotal = activeCategory === 'All products' ? catalogue.length : categoryCounts.get(activeCategory);
  portfolioCount.textContent = `${catalogue.length} product listings · ${categoryNames.length} categories`;
  resultsHeading.textContent = activeCategory;
  resultsCount.textContent = `${matchingProducts.length} of ${categoryTotal} products`;
  emptyState.hidden = matchingProducts.length > 0;
  productGrid.hidden = matchingProducts.length === 0;
  loadMoreArea.hidden = matchingProducts.length === 0;
  if (matchingProducts.length > 0) renderNextBatch();
}

function renderNextBatch() {
  const nextBatch = matchingProducts.slice(shownProductCount, shownProductCount + batchSize);
  const cards = nextBatch.map((product) => {
    const imagePath = `assets/products/${encodeURIComponent(product.image)}`;
    return `<article class="catalog-card">
      <div class="catalog-card-image"><img src="${imagePath}" alt="${product.name}" loading="lazy"><span>${product.category}</span></div>
      <div class="catalog-card-copy"><h3>${product.name}</h3><button class="product-enquire" type="button" data-enquire="${product.name}" aria-label="Enquire about ${product.name}">Enquire <b>↗</b></button></div>
    </article>`;
  }).join('');
  productGrid.insertAdjacentHTML('beforeend', cards);
  shownProductCount += nextBatch.length;
  loadMoreStatus.textContent = `Showing ${shownProductCount} of ${matchingProducts.length} products`;
  loadMoreArea.hidden = shownProductCount >= matchingProducts.length;
}

searchInput.addEventListener('input', renderProducts);
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  searchInput.focus();
  renderProducts();
});
document.querySelector('#sort-toggle').addEventListener('click', (event) => {
  reverseAlphabetical = !reverseAlphabetical;
  event.currentTarget.innerHTML = `${reverseAlphabetical ? 'Z–A' : 'A–Z'} <span>↕</span>`;
  renderProducts();
});
document.querySelector('#reset-catalog').addEventListener('click', () => {
  activeCategory = 'All products';
  searchInput.value = '';
  renderFilters();
  renderProducts();
});
loadMoreButton.addEventListener('click', renderNextBatch);
if ('IntersectionObserver' in window) {
  const loadMoreObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting) && !loadMoreArea.hidden) renderNextBatch();
  }, { rootMargin: '220px 0px' });
  loadMoreObserver.observe(loadMoreSentinel);
}

const enquiryModal = document.querySelector('#enquiry-modal');
const modalForm = document.querySelector('#modal-contact-form');
const modalProduct = modalForm.querySelector('[name="product"]');
const modalTitle = document.querySelector('#modal-title');
const modalSubject = modalForm.querySelector('[name="subject"]');
productGrid.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-enquire]');
  if (!trigger) return;
  const productName = trigger.dataset.enquire;
  modalProduct.value = productName;
  modalSubject.value = `Product enquiry: ${productName}`;
  modalTitle.textContent = `Ask us about ${productName}`;
  document.querySelector('#modal-form-status').textContent = '';
  enquiryModal.showModal();
  modalForm.querySelector('[name="name"]').focus();
});

document.querySelector('#close-enquiry-modal').addEventListener('click', () => enquiryModal.close());
enquiryModal.addEventListener('click', (event) => {
  if (event.target === enquiryModal) enquiryModal.close();
});
modalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(modalForm);
  const subject = fields.get('subject').trim() || `Product enquiry: ${fields.get('product')}`;
  const body = [
    `Product: ${fields.get('product')}`,
    `Full name: ${fields.get('name')}`,
    `Email: ${fields.get('email')}`,
    `Phone no.: ${fields.get('phone') || 'Not provided'}`,
    '',
    'Message:',
    fields.get('message'),
  ].join('\n');
  document.querySelector('#modal-form-status').textContent = 'Opening your email app with this enquiry.';
  window.location.href = `mailto:enquiry@arynexpharma.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

renderFilters();
renderProducts();
