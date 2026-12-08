// API-practice.js/api.js
let results = {};

// results container to hold the search results
const resultsContainer = document.getElementById("results-container");



// rendering the search form and results container in the HTML function 
function renderSearchForm() {

  // clear the results container before rendering new results
  resultsContainer.innerHTML = "";
  
  // grabs products from the results object and iterates over them
  results.products.forEach(product => {
    // create a new div element for each product
    const item = document.createElement("div");
    // set the text content of the new div to the product title, description, and price
    item.textContent = `${product.title} - ${product.description} - $${product.price}`;
    // set the class name of the new div to "product"
    item.className = "product";
    // append the new div to the results container
    resultsContainer.appendChild(item);
});
}

// function to fetch data from the API
async function searchRequest(event) {
    //prevents refreshing the page when the search button is clicked
  event.preventDefault();

  // setting the base url for the API
  const baseurl = "https://dummyjson.com/products/search?";

  // user search input
  const searchInput = document.getElementById("search-input");
  const searchTerm = searchInput.value.trim();

  // setting search parameters for the API request
  const params = new URLSearchParams({
    q: searchTerm
  });

  // search url
  const searchUrl = `${baseurl}${params.toString()}`;

  // try to fetch data from the API and handle errors
  try {
    // send the request to the API and wait for the response
    const response = await fetch(searchUrl);

    // check if the response is successful, if not throw an error
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    // parse the response as JSON and log the results to the console
    results = await response.json();
    console.log(results);
    console.log(results.products);

    // checks if the results are empty and logs a message to the console
    if (results.products.length === 0) {
      console.log("No results found.");
    }

    // display the results in the HTML
    renderSearchForm();

    // return the results to the caller
    console.log(results.products);

  } 
  catch (error) { // catch any errors that occur during the fetch and log them to the console
    console.error(`Error fetching data: ${error}`);
  }
}

// add an event listener to the search button to call the searchRequest function when clicked
const searchForm = document.getElementById("search-form");
searchForm.addEventListener("submit", searchRequest);
