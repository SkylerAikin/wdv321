
  // Fetch data using the Fetch API, use the input value to search by product name
  // Be sure to handle errors
  //   This does not mean updating the UI with error messages
  //   Instead, throw() an error that can be captured in the calling code
  // Return the data to the calling function as a JSON object

export async function fetchData(productName) {
  if (!productName || productName.trim() === '') {
    throw new Error('Please enter a product name to search.');
  }

  const encodedQuery = encodeURIComponent(productName.trim());
  const url = `https://dummyjson.com{encodedQuery}&limit=20`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`Unable to load products: ${error.message}`);
  }
}