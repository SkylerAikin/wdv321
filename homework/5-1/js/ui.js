// This file will include the following functions:
//   1. Show Loading Status (example provided)
//   2. Show Error Messages
//   3. Clear the Loading Status
//   4. Render the fetched data results

export function showLoading() {
  const status = document.getElementById('status');
  status.textContent = 'Loading...';
  status.className = 'loading';
}


export function renderError(message) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'error';
}

export function clearLoading() {
  const status = document.getElementById('status');
  status.textContent = '';
  status.className = '';
}

export function renderResults(data) {
  const results = document.getElementById('results');
  results.innerHTML = '';

  const products = (data.products || []).slice(0, 20);

  if (products.length === 0) {
    results.innerHTML = '<p class="no-results">No products matched your search.</p>';
    return;
  }

  products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const tagsHtml = (product.tags || [])
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join('');

    card.innerHTML = `
      <div class="card-header">
        <span class="product-id">ID: #${product.id}</span>
        <span class="product-rating">★ ${product.rating}</span>
      </div>
      <img src="${product.thumbnail}" alt="${product.title}" class="product-thumb" />
      <h2 class="product-title">${product.title}</h2>
      <p class="product-description">${product.description}</p>
      <div class="product-tags">${tagsHtml}</div>
      <div class="card-footer">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <span class="product-stock">${product.availabilityStatus || ''}</span>
      </div>
    `;

    results.appendChild(card);
  });
}