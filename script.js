const apiKey ='api.openweathermap.org/data/2.5/forecast?lat=44.34&lon=10.99&appid={API key}'
; // Replace with your OpenWeatherMap API key

const form = document.getElementById('location-form');
const cityInput = document.getElementById('city-input');
const geoBtn = document.getElementById('geo-btn');
const display = document.getElementById('weather-display');

// Fetch weather by city name
form.addEventListener('submit', function (e) {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    getWeatherByCity(city);
  }
});

// Fetch weather using Geolocation
geoBtn.addEventListener('click', function () {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      getWeatherByCoords(latitude, longitude);
    }, () => {
      alert("Unable to access your location.");
    });
  } else {
    alert("Geolocation not supported.");
  }
});

function getWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

function getWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

function fetchWeather(url) {
  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then(data => {
      display.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p><strong>${data.weather[0].main}</strong> - ${data.weather[0].description}</p>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(err => {
      display.innerHTML = `<p>Error: ${err.message}</p>`;
    });
}
