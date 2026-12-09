// 1. DOM elements
const mainDisplay = document.getElementById('main-display');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-button');
const statusMessage = document.getElementById('status-message');
const bookContainer = document.getElementById('book-container');

// 2. Prep URL
const baseURL = 'https://openlibrary.org/search.json?';

// 3. Search request function
async function searchRequest(event) {
    event.preventDefault();

    const userInput = searchInput.value.trim();

    // Stop if the input box is blank
    if (!userInput) {
        statusMessage.textContent = "Please enter a search term.";
        return;
    }

    // Clear old results and status
    bookContainer.innerHTML = '';
    statusMessage.textContent = 'Searching...';

    const searchURLParam = new URLSearchParams({
        q: userInput
    });

    const requestURL = `${baseURL}${searchURLParam}`;
    const response = await fetch(requestURL);

    if (!response.ok) {
        statusMessage.textContent = `http status : ${response.status}`;
        return console.log(response.status);
    }

    const data = await response.json();
    console.log(data);

    // Check data.docs.length instead of data.length
    if (!data.docs || data.docs.length === 0) {
        statusMessage.textContent = "No Results";
        return;
    }

    statusMessage.textContent = '';

    data.docs.forEach(book => {
        const createdDiv = document.createElement('div');
        createdDiv.className = 'newDiv';

        createdDiv.textContent = `Title: ${book.title} 
        Author: ${book.author_name} 
        book ID: ${book.key} 
        number_of_pages_median: ${book.number_of_pages_median}`;

        const createdButton = document.createElement('button');
        createdButton.className = "newButton";
        createdButton.textContent = "Details";

        bookContainer.append(createdDiv, createdButton);

        // Wrap in an arrow function so 'book' and 'createdDiv' are passed properly
        createdButton.addEventListener('click', () => detailSearch(book, createdDiv));
    });
}

// 4. Detail search function
async function detailSearch(book, createdDiv) {
    // Clear all other results from the container
    bookContainer.innerHTML = '';

    // Update the selected div with extra details (using first_publish_year)
    createdDiv.textContent = `
    Title: ${book.title}
    Author: ${book.author_name}
    Book ID: ${book.key}
    Pages: ${book.number_of_pages_median || "Not Found"}
    book publisher: ${book.publisher}
    Year: ${book.first_publish_year}`;

    // Re-add only the selected book div
    bookContainer.append(createdDiv);
}

// 5. Event listener
searchBtn.addEventListener('click', searchRequest);
