// Look up a city with the Open-Meteo Geocoding API and return its coordinates
async function searchCity(cityName) {
  // Add the city name to the request and ask for one matching result
  const geoParams = new URLSearchParams({ name: cityName, count: 1 });

  // Set the Geocoding API endpoint
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search";

  // Send the request with the search parameters in the URL
  const response = await fetch(`${geoUrl}?${geoParams.toString()}`);

  // Throw an error if the server reports an unsuccessful HTTP status
  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }

  // Read the response body and parse it from JSON into a JavaScript object
  const data = await response.json();

  // Stop if the API did not find a matching city
  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }

  // Use the first matching location
  const firstResult = data.results[0];

  // Make sure this result includes coordinates
  if (firstResult.latitude == null || firstResult.longitude == null) {
    throw new Error("Could not read coordinates for this city");
  }

  // Take the coordinates from the result and return them
  const { latitude, longitude } = firstResult;
  return { latitude, longitude };
}

// Use the coordinates to request current conditions and a five-day forecast
async function getWeatherData(latitude, longitude) {
  // Set the Forecast API endpoint
  const weatherUrl = "https://api.open-meteo.com/v1/forecast";

  // Set the location, requested weather variables, forecast length, timezone, and temperature unit
  const weatherParams = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    daily: "temperature_2m_max,precipitation_probability_max",
    current: "temperature_2m",
    forecast_days: "5",
    timezone: "auto",
    temperature_unit: "fahrenheit"
  });

  // Send the request with the parameters in the URL
  const response = await fetch(`${weatherUrl}?${weatherParams.toString()}`);

  // Throw an error if the server reports an unsuccessful HTTP status
  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }

  // Read and parse the API response
  const data = await response.json();

  // Create an array that will hold one object for each forecast day
  const forecastDays = [];

  // Loop through the dates returned by the API
  for (let i = 0; i < data.daily.time.length; i++) {
    // Get the date, high temperature, and rain probability for this index
    const date = data.daily.time[i];
    const temp = data.daily.temperature_2m_max[i];
    const rain = data.daily.precipitation_probability_max[i];

    // Convert the date string into a weekday name
    const dateObj = new Date(`${date}T12:00:00`);
    const options = { weekday: "long" };
    const weekdayName = dateObj.toLocaleDateString("en-US", options);

    // Add this day's values to the forecast array
    forecastDays.push({ day: weekdayName, temp, rain });
  }

  // Return the current conditions and daily forecast together
  return {
    current: data.current,
    forecastDays: forecastDays
  };
}

// Look up the city first, then use its coordinates to get the weather
async function getWeatherForCity(cityName) {
  // Wait for the city search to return its coordinates
  const coordinates = await searchCity(cityName);

  // Temporary log for checking the coordinates during debugging
  console.log(coordinates);

  // Return the current conditions and forecast for those coordinates
  return getWeatherData(coordinates.latitude, coordinates.longitude);
}