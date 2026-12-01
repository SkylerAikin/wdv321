//add additional imports here (functions from ui.js)

// Create a click event handler on the "Search" button to fetch the data.
// This will NOT call the Fetch API directly, instead it will call a function defined in api.js
// Overview of what the click handler will need to do (this will be a series of function calls):
//   - Show a loading status
//   - Fetch the data
//   - Clear the loading status
//   - Render results
//   - Include Error handling - i.e. try/catch errors

import { fetchData } from './api.js';
import { showLoading, clearLoading, renderResults, renderError } from './ui.js';

const searchButton = document.getElementById('search-button');
const nameInput = document.getElementById('name');

async function handleSearch() {
  const productName = nameInput.value;

  showLoading();

  try {
    const data = await fetchData(productName);
    clearLoading();
    renderResults(data);
  } catch (error) {
    clearLoading();
    renderError(error.message);
  }
}

searchButton.addEventListener('click', handleSearch);

nameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleSearch();
  }
});