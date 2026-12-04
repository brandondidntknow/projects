// grab DOM elements

//display area
const displayArea = document.getElementById("display-area");

//city input
const cityInput = document.getElementById("city-input");

//current weather elements
const currentDay = document.getElementById("current-day");
const currentTemp = document.getElementById("current-day-temp");
const currentRain = document.getElementById("current-day-rain");

//next day elements
const nextDay = document.getElementById("next-day");
const nextTemp = document.getElementById("next-temp");
const nextRain = document.getElementById("next-rain");

// day 3
const day3Day = document.getElementById("day3-day");
const day3Temp = document.getElementById("day3-temp");
const day3Rain = document.getElementById("day3-rain");

// day 4
const day4Day = document.getElementById("day4-day");
const day4Temp = document.getElementById("day4-temp");
const day4Rain = document.getElementById("day4-rain");

// day 5
const day5Day = document.getElementById("day5-day");
const day5Temp = document.getElementById("day5-temp");
const day5Rain = document.getElementById("day5-rain");

//state variables

//weather array of day objects

let weather = [
  { day: "current", temp: 0, rain: 50 },
  { day: "next", temp: 0, rain: 50 },
  { day: "day3", temp: 0, rain: 50 },
  { day: "day4", temp: 5, rain: 50 },
  { day: "day5", temp: 0, rain: 50 },
];

// render function to update the DOM with the current weather data
function renderWeather() {
  // update weather data in the DOM

  // weather for each function to update the DOM elements based on the day property
    weather.forEach((dayWeather, index) => {
      if (index === 0) {
        currentDay.textContent = dayWeather.day;
        currentTemp.textContent = `Temp: ${dayWeather.temp}°F`;
        currentRain.textContent = `Rain: ${dayWeather.rain}%`;
      }
        if (index === 1) {
        nextDay.textContent = dayWeather.day;
        nextTemp.textContent = `Temp: ${dayWeather.temp}°F`;
        nextRain.textContent = `Rain: ${dayWeather.rain}%`;
      }
      if (index === 2) {
        day3Day.textContent = dayWeather.day;
        day3Temp.textContent = `Temp: ${dayWeather.temp}°F`;
        day3Rain.textContent = `Rain: ${dayWeather.rain}%`;
      }

      if (index === 3) {
        day4Day.textContent = dayWeather.day;
        day4Temp.textContent = `Temp: ${dayWeather.temp}°F`;
        day4Rain.textContent = `Rain: ${dayWeather.rain}%`;
      }

      if (index === 4) {
        day5Day.textContent = dayWeather.day;
        day5Temp.textContent = `Temp: ${dayWeather.temp}°F`;
        day5Rain.textContent = `Rain: ${dayWeather.rain}%`;
      }
    
})
  }

// grab form and city input elements city input already defined above
const citySearchForm = document.getElementById("city-search-form");

// add listener to the form for the submit event
citySearchForm.addEventListener("submit", async (event) => {
  event.preventDefault(); // prevent the default form submission behavior 

  // call the weather function with the city name from the input field
  const cityName = cityInput.value.trim();
  try {
    const forecast = await getWeatherForCity(cityName);
    console.log(forecast[0]);
    weather = forecast;
    renderWeather();
  }
  catch (error) {
    console.error(error);
    alert("Error fetching weather data: " + error.message);
  }
});


renderWeather();

