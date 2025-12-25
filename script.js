// ============================
// CONFIG
// ============================
const API_KEY = "8c23795f0ede2e026a4305d388d87847";
const CURRENT_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

// ============================
// ELEMENTS
// ============================
const input = document.querySelector(".input");
const button = document.querySelector(".searchpart button");

const welcomeBox = document.querySelector(".welcome");
const notfoundBox = document.querySelector(".endingwelcome");

const locationPart = document.querySelector(".locationpart");
const weatherPath = document.querySelector(".weatherpath");
const detailsPart = document.querySelector(".detailspart");
const forecastPart = document.querySelector(".newtemperaturepart");

const cityName = document.querySelector(".locationsearch h3");
const dateText = document.querySelector(".datepart p");

const weatherImg = document.querySelector(".weatherpath img");
const tempText = document.querySelector(".temperaturepart h1");
const descText = document.querySelector(".temperaturepart h2");

const humidityText = document.querySelector(".humiditypart h4");
const windText = document.querySelector(".windpart h4");

// ============================
// ICON MAPPING (LOCAL FILES)
// ============================
function getWeatherIcon(condition) {
  switch (condition) {
    case "Clear":
      return "assets/weather/clear.svg";
    case "Clouds":
      return "assets/weather/clouds.svg";
    case "Rain":
      return "assets/weather/rain.svg";
    case "Drizzle":
      return "assets/weather/drizzle.svg";
    case "Thunderstorm":
      return "assets/weather/thunderstorm.svg";
    case "Snow":
      return "assets/weather/snow.svg";
    case "Mist":
    case "Haze":
    case "Fog":
    case "Smoke":
      return "assets/weather/mist.svg";
    default:
      return "assets/weather/clouds.svg";
  }
}

// ============================
// INITIAL STATE
// ============================
showWelcome();

// ============================
// EVENTS
// ============================
button.addEventListener("click", () => {
  const city = input.value.trim();
  if (city) fetchWeather(city);
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") button.click();
});

// ============================
// FETCH FUNCTIONS
// ============================
async function fetchWeather(city) {
  try {
    const res = await fetch(
      `${CURRENT_URL}?q=${city}&units=metric&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error();

    const data = await res.json();
    updateCurrentWeather(data);
    fetchForecast(city);

  } catch {
    showError();
  }
}

async function fetchForecast(city) {
  const res = await fetch(
    `${FORECAST_URL}?q=${city}&units=metric&appid=${API_KEY}`
  );
  const data = await res.json();
  updateForecast(data);
}

// ============================
// UI UPDATE
// ============================
function updateCurrentWeather(data) {
  showWeather();

  cityName.textContent = data.name;
  tempText.textContent = `${Math.round(data.main.temp)} °C`;
  descText.textContent = data.weather[0].main;

  humidityText.textContent = `${data.main.humidity}%`;
  windText.textContent = `${data.wind.speed} m/s`;

  dateText.textContent = formatDate(new Date());

  weatherImg.src = getWeatherIcon(data.weather[0].main);
}

function updateForecast(data) {
  forecastPart.innerHTML = "";

  // Start from tomorrow (skip today)
  for (let i = 8; i <= 40; i += 8) {
    const day = data.list[i];

    const div = document.createElement("div");
    div.className = "new";

    div.innerHTML = `
      <p>${formatShortDate(day.dt)}</p>
      <img src="${getWeatherIcon(day.weather[0].main)}">
      <h4>${Math.round(day.main.temp)} °C</h4>
    `;

    forecastPart.appendChild(div);
  }
}


// ============================
// VISIBILITY CONTROL
// ============================
function showWelcome() {
  welcomeBox.style.display = "block";
  notfoundBox.style.display = "none";
  hideWeather();
}

function showError() {
  notfoundBox.style.display = "block";
  welcomeBox.style.display = "none";
  hideWeather();
}

function showWeather() {
  welcomeBox.style.display = "none";
  notfoundBox.style.display = "none";

  locationPart.style.display = "flex";
  weatherPath.style.display = "flex";
  detailsPart.style.display = "flex";
  forecastPart.style.display = "flex";
}

function hideWeather() {
  locationPart.style.display = "none";
  weatherPath.style.display = "none";
  detailsPart.style.display = "none";
  forecastPart.style.display = "none";
}

// ============================
// UTILITIES
// ============================
function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    day: "2-digit",
    month: "short"
  });
}

function formatShortDate(timestamp) {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}
