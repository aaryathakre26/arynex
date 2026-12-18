
(() => {
  const pageSize = 20;
  const searchInput = document.querySelector('#finish-search');
  const clearButton = document.querySelector('#finish-clear');
  const dosageFilter = document.querySelector('#dosage-filter');
  const tableBody = document.querySelector('#finish-table-body');
  const resultsCount = document.querySelector('#finish-results-count');
  const pagination = document.querySelector('#finish-pagination');
  const emptyState = document.querySelector('#finish-empty');
  const tableWrap = document.querySelector('.finish-table-wrap');
  const resetButton = document.querySelector('#finish-reset');
  let products = [];
  let filteredProducts = [];
  let currentPage = 1;

  const normalize = value => String(value ?? '').toLocaleLowerCase().normalize('NFKD').replace(/[\\u0300-\\u036f]/g, '').trim();

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }

  function populateDosageTypes() {
    const types = [...new Set(products.map(product => product.dosageType).filter(Boolean))].sort((a,b) => a.localeCompare(b));
    types.forEach(type => {
      const option = document.createElement('option');
      option.value = type;
      option.textContent = type;
      dosageFilter.append(option);
    });
  }

  function applyFilters() {
    const query = normalize(searchInput.value);
    const selectedDosage = dosageFilter.value;
    filteredProducts = products.filter(product => {
      const searchable = normalize([product.productName, product.dosageType, product.therapeuticUse, product.packing, product.srNo].join(' '));
      return (!query || searchable.includes(query)) && (!selectedDosage || product.dosageType === selectedDosage);
    });
    currentPage = 1;
    render();
  }

  function addPageButton(label, page, disabled = false, current = false, ariaLabel = label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.disabled = disabled;
    button.classList.toggle('current', current);
    if (current) button.setAttribute('aria-current', 'page');
    button.setAttribute('aria-label', ariaLabel);
    button.addEventListener('click', () => {
      currentPage = page;
      render();
      document.querySelector('.finish-table-wrap').scrollIntoView({behavior:'smooth',block:'start'});
    });
    pagination.append(button);
  }

  function renderPagination(totalPages) {
    pagination.replaceChildren();
    if (totalPages <= 1) return;
    addPageButton('First', 1, currentPage === 1, false, 'First page');
    addPageButton('Previous', currentPage - 1, currentPage === 1, false, 'Previous page');
    const pages = new Set([1, totalPages]);
    for (let page = Math.max(1, currentPage - 2); page <= Math.min(totalPages, currentPage + 2); page++) pages.add(page);
    const ordered = [...pages].sort((a,b) => a-b);
    let previous = 0;
    ordered.forEach(page => {
      if (previous && page - previous > 1) {
        const ellipsis = document.createElement('span');
        ellipsis.className = 'page-ellipsis';
        ellipsis.textContent = '...';
        pagination.append(ellipsis);
      }
      addPageButton(String(page), page, false, page === currentPage, `Page ${page}`);
      previous = page;
    });
    addPageButton('Next', currentPage + 1, currentPage === totalPages, false, 'Next page');
    addPageButton('Last', totalPages, currentPage === totalPages, false, 'Last page');
  }

  function render() {
    const total = filteredProducts.length;
    const totalPages = Math.ceil(total / pageSize);
    if (totalPages && currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * pageSize;
    const pageItems = filteredProducts.slice(start, start + pageSize);
    tableBody.replaceChildren();
    pageItems.forEach(product => {
      const row = document.createElement('tr');
      row.innerHTML = `<td>${escapeHtml(product.srNo)}</td><td>${escapeHtml(product.productName)}</td><td>${escapeHtml(product.dosageType)}</td><td>${escapeHtml(product.therapeuticUse)}</td><td>${escapeHtml(product.packing)}</td>`;
      tableBody.append(row);
    });
    const first = total ? start + 1 : 0;
    const last = Math.min(start + pageSize, total);
    resultsCount.textContent = `Showing ${first}–${last} of ${total} products`;
    clearButton.hidden = !searchInput.value;
    emptyState.hidden = total > 0;
    tableWrap.hidden = total === 0;
    renderPagination(totalPages);
  }

  function resetFilters() {
    searchInput.value = '';
    dosageFilter.value = '';
    applyFilters();
    searchInput.focus();
  }

  searchInput.addEventListener('input', applyFilters);
  dosageFilter.addEventListener('change', applyFilters);
  clearButton.addEventListener('click', () => { searchInput.value = ''; applyFilters(); searchInput.focus(); });
  resetButton.addEventListener('click', resetFilters);
  document.querySelector('#finish-empty-reset').addEventListener('click', resetFilters);

  // Product data is loaded from a local JavaScript file. This also works when
  // the page is opened directly from Windows Explorer using the file:// protocol.
  try {
    if (!Array.isArray(window.FINISH_FORMULATION_PRODUCTS)) {
      throw new Error('Product data is missing. Make sure finish-formulation-data.js is beside this page.');
    }
    products = window.FINISH_FORMULATION_PRODUCTS;
    document.querySelector('#total-products').textContent = products.length;
    populateDosageTypes();
    applyFilters();
  } catch (error) {
    console.error(error);
    resultsCount.textContent = 'The product list could not be loaded. Check that finish-formulation-data.js is in the same folder.';
    tableWrap.hidden = true;
    pagination.hidden = true;
  }
})();
