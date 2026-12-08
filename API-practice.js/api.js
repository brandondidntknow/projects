// API-practice.js/api.js
let results = {};

// results container to hold the search results
const resultsContainer = document.getElementById("results-container");

// no results container to display a message when no results are found
const noResultsContainer = document.getElementById("no-results");

// loading indicator container
const loadingIndicator = document.getElementById("loading-indicator");

// rendering the search form and results container in the HTML function 
function renderSearchForm() {

  // clear the results container before rendering new results
  resultsContainer.replaceChildren();

  // clear the no results container
  noResultsContainer.replaceChildren();
  
  // grabs products from the results object and iterates over them
  results.products.forEach(product => {
    // create a new div element for each product
    const item = document.createElement("div");
    // set the text content of the new div to the product title, description, and price
    item.textContent = `${product.title} - ${product.description} - $${product.price}`;
    // set the class name of the new div to "product"
    item.className = "product";
    //add a detail button inside the new div
    const buttonDetail = document.createElement('button')
    buttonDetail.className = 'button-detail';
    buttonDetail.textContent = "Details"

    // event listener for button Detail
    buttonDetail.addEventListener('click', () => {
      productCaller(product.id);
    })

    // append to the div
    item.appendChild(buttonDetail);

    // append the new div to the results container
    resultsContainer.appendChild(item);
});

  // check if there are no results and display a message in the no results container
  if (results.products.length === 0) {
    noResultsContainer.textContent = "No results found.";
  }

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

     // show the loading indicator while waiting for the response
    loadingIndicator.style.display = "block";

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
  finally { // finally block to hide the loading indicator after the fetch is complete
    loadingIndicator.style.display = "none";
  }
}

// function product in depth details from product.id
async function productDetailSearch(productID) {
  //base url
  const productUrl = "https://dummyjson.com/products/"
  
  // final search url
  const searchProductUrl = `${productUrl}${productID}`;

  //fetch a response 
    const response = await fetch(searchProductUrl);

    // check if response is ok
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`)
    }
    

    // parse the results
    const productResult = await response.json();

    //log results 
    console.log(productResult);
      
    //result
    return productResult;
  
}

// caller function for productDetailSearch
async function productCaller(productID) {
  
  // try search product detail search
  try {
    const productObj = await productDetailSearch(productID);

    // returns title
    console.log(productObj['title']);

    // render title
    resultsContainer.innerHTML = `ID: ${productObj.id} <br>  Title: ${productObj.title} <br> Description: ${productObj.description}`;


  }

  catch (error) {
    console.error(`error occurred ${error}`)
  }

  
}

  


// add an event listener to the search button to call the searchRequest function when clicked
const searchForm = document.getElementById("search-form");
searchForm.addEventListener("submit", searchRequest);
