// Get the coordinates of a city using the Open-Meteo Geocoding API
async function searchCity(cityName) {
  const geoParams = new URLSearchParams({ name: cityName, count: 1 });
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search";

  const response = await fetch(`${geoUrl}?${geoParams.toString()}`);

  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found");
  }

  const firstResult = data.results[0];

  if (firstResult.latitude == null || firstResult.longitude == null) {
    throw new Error("Could not read coordinates for this city");
  }

  const { latitude, longitude } = firstResult;
  return { latitude, longitude };
}

// Use the coordinates to fetch five days of daily weather data
async function getWeatherData(latitude, longitude) {
  const weatherUrl = "https://api.open-meteo.com/v1/forecast";

  const weatherParams = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    daily: "temperature_2m_max,precipitation_probability_max",
    forecast_days: "5",
    timezone: "auto"
  });

  const response = await fetch(`${weatherUrl}?${weatherParams.toString()}`);

  if (!response.ok) {
    throw new Error(`Weather request failed: ${response.status}`);
  }

  const data = await response.json();
  const forecastDays = [];

  for (let i = 0; i < data.daily.time.length; i++) {
    const date = data.daily.time[i];
    const temp = data.daily.temperature_2m_max[i];
    const rain = data.daily.precipitation_probability_max[i];

    forecastDays.push({ day: date, temp, rain });
  }

  return forecastDays;
}

// Get a city's coordinates, then return its forecast
async function getWeatherForCity(cityName) {
  const coordinates = await searchCity(cityName);
  console.log(coordinates); // Temporary debugging output

  return getWeatherData(coordinates.latitude, coordinates.longitude);
}

