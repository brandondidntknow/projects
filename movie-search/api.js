// api practice

// main-display (parent container)
const mainDisplay = document.getElementById('main-display');

//search form and child nodes
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-button');

//selection container and child element
const selectionContainer = document.getElementById('selection-container');
const movieBtn = document.getElementById('movie-button');
const tvShowBtn = document.getElementById('tv-show-button');

// messages or status p element
const statusMessage = document.getElementById('status-message');

// movie result container 
const movieContainer = document.getElementById('movie-container');

//boolean for type of search
isMovie = true;

//end-point URLs

// movies   Type: string  Copy link to q  Enter a word or phrase to search on (Search Query)
const imdbMovieURL = 'https://imdb.iamidiotareyoutoo.com/search?';

//tv shows Type: string  Copy link to q  Enter a word or phrase to search on (Search Query)
const imdbShowURL = 'https://imdb.iamidiotareyoutoo.com/justwatch?';

//photo get (needs imdbID) as a parameter  (if there is one)
const photoGetURL = 'https://imdb.iamidiotareyoutoo.com/photo/';

// Search function to get movie or tv-show
async function searchRequest() {
    // first check if movie or tv-show
    //movie branch
    if (isMovie) {
        // get input value and trim
        const movieTerm = searchInput.value.trim();


        //get search parameter
        const movieSearchPara = new URLSearchParams({
            q:movieTerm
        });

        // prep url to fetch
        const movieFetchURL = `${imdbMovieURL}${movieSearchPara}`;

        //fetch url await for response
        const response = await fetch(movieFetchURL);

        // check response if okay
        if (!response.ok) {
            // state error 
            statusMessage.textContent = `HTTP Error status is: ${response.status}`;

            // log error
            console.log(response);
        }

        





    }
}
    



