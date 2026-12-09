// 1. DOM elements

// main display
const mainDisplay = document.getElementById('main-display');

//search form elements
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-button');


// status messages
const statusMessage = document.getElementById('status-message');

// book container
const bookContainer = document.getElementById('book-container');


// 2. Prep URL

//base url
const baseURL = ' https://openlibrary.org/search.json?';



// 3. search request function
async function searchRequest(event) {
// grab user input and trim\
const userInput = searchInput.value.trim();

// put user input into search parameter
 const searchURLParam = new URLSearchParams({
    q:userInput
})

// final request URL
const requestURL = `${baseURL}${searchURLParam}`

// fetch the books by title
const response = await fetch(requestURL);

// make sure response is okay
if (!response.ok) {
    console.error(error);
    statusMessage.textContent = `http status : ${response.status}`;
}

// grab the result and JSON it
const data = await response.json();
console.log(data);

// check if result is null or 0 length  (give status messages No results)
if (data.length === 0 || data === null) {
    statusMessage.textContent = "No Results";
}

// foreach loop to grab the data about the books
data.forEach(book => {
 //make a Div class name newDiv 
 const createdDiv = document.createElement('div');
 createdDiv.className = 'newDiv';


// add data content to textcontent
createdDiv.textContent = `Title: ${book.title} Author: ${book.author} book ID: ${book.id} Pages: ${book.pages}`;

// make a button  class name new Btn and textcontent = details
const createdButton = document.createElement('button');
createdButton.className = "newButton";
createdButton.textContent = "Details";

// append to container
bookContainer.append(createdDiv,createdButton)

// add event listener for new button ( add function later)
createdButton.addEventListener('click',detailSearch);
    
});
}

// 4. detail search function (for detail listener)

async function detailSearch(book) {
    // book ID
    const bookID = book.id;
    //and post added details and clear other div's
    createdDiv.textContent = `
    ${book.title}
    ${book.author}
    ${book.id}
    ${book.pages}
    ${book.publisher}
    ${book.date}`;
}

//5.  add event listener for search button with searchRequest
searchBtn.addEventListener('click',searchRequest);

//6. debug 


