// Get references to elements in the page

// Main display area
const displayArea = document.getElementById("display-area");

// City search input
const cityInput = document.getElementById("city-input");

// City search pending Status message
const statusMessage = document.getElementById("status-message");

// City search submit button
const submitButton = document.getElementById("submit-btn");

// Elements for the first forecast card
const currentDay = document.getElementById("current-day");
const currentTemp = document.getElementById("current-day-temp");
const currentRain = document.getElementById("current-day-rain");

// Elements for the second forecast card
const nextDay = document.getElementById("next-day");
const nextTemp = document.getElementById("next-temp");
const nextRain = document.getElementById("next-rain");

// Elements for the third forecast card
const day3Day = document.getElementById("day3-day");
const day3Temp = document.getElementById("day3-temp");
const day3Rain = document.getElementById("day3-rain");

// Elements for the fourth forecast card
const day4Day = document.getElementById("day4-day");
const day4Temp = document.getElementById("day4-temp");
const day4Rain = document.getElementById("day4-rain");

// Elements for the fifth forecast card
const day5Day = document.getElementById("day5-day");
const day5Temp = document.getElementById("day5-temp");
const day5Rain = document.getElementById("day5-rain");

// Placeholder forecast data shown before a city is searched
let weather = [
  { day: "current", temp: 0, rain: 50 },
  { day: "next", temp: 0, rain: 50 },
  { day: "day3", temp: 0, rain: 50 },
  { day: "day4", temp: 5, rain: 50 },
  { day: "day5", temp: 0, rain: 50 },
];
// weatherCards array and points to dom elements
const weatherCards = [
  {day: currentDay, temp: currentTemp, rain: currentRain},
  {day: nextDay, temp: nextTemp, rain: nextRain},
  {day: day3Day, temp: day3Temp, rain: day3Rain},
  {day: day4Day, temp: day4Temp, rain: day4Rain},
  {day: day5Day, temp: day5Temp, rain: day5Rain}
]

// Copy the weather array's values into the forecast cards
function renderWeather() {
  // Visit each day object and use its index to choose the matching card
  weather.forEach((dayWeather, index) => {
    const card = weatherCards[index];
    card.day.textContent = dayWeather.day;
    card.temp.textContent = `Temp: ${dayWeather.temp}°F`;
    card.rain.textContent = `Rain: ${dayWeather.rain}%`;
  });
}

// Get a reference to the search form
const citySearchForm = document.getElementById("city-search-form");

// Run a weather search when the form is submitted
citySearchForm.addEventListener("submit", async (event) => {
  // Keep the browser from reloading the page after form submission
  event.preventDefault();

  // Read the city name and remove spaces from its beginning and end
  const cityName = cityInput.value.trim();

  // Ask the user for a city if the input is empty, then stop the handler
  if (cityName === "") {
    alert("Please enter a city name");
    return;
  }
  statusMessage.textContent = "Searching for weather data...";

    // disable button while the search is in progress
    submitButton.disabled = true;

  try {
    // Fetch the current conditions and five-day forecast for this city
    const forecast = await getWeatherForCity(cityName);

    
    // Give the daily forecast array to the renderer and update the cards
    weather = forecast.forecastDays;
    renderWeather();

    // Clear the status message after the search is complete
    statusMessage.textContent = "";

    // Replace the first card's daily high with the current temperature
    currentTemp.textContent = `Temp: ${forecast.current.temperature_2m}°F`;
  } catch (error) {
    // Log the error for debugging and tell the user the search failed
    console.error(error);

    // updates the status message to indicate that the search failed
    statusMessage.textContent = `Error fetching weather data: ${error.message}`;
  }
    finally {
    // Re-enable the button after the search is complete
    submitButton.disabled = false;
  }
});

// Render the placeholder forecast when the page first loads
renderWeather();

