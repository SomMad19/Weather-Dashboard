document.addEventListener("DOMContentLoaded",()=>{
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "63d6766d8a7ffb3bae329ccd216673e2";

  getWeatherBtn.addEventListener("click",async()=>{
    const city = cityInput.value.trim();
    if(!city) return;

    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (error) {
      showError();
    }

  });

  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);
    if(!response.ok){
      throw new Error("City not found");
    }
    const data = await response.json();
    return data;
  }


// why .json() is awaited?
// - When you call fetch(url), you get back a Response object that represents the HTTP response.
// - That response contains the body (the actual data), but it’s not immediately available as a JavaScript object.
// - .json() is a built‑in method that reads the response body and parses it as JSON.

  function displayWeatherData(data){
    console.log(data);
    const{name, main, weather} =data;
    cityNameDisplay.textContent = name;
    temperatureDisplay.textContent = `Temprature: ${main.temp}`;
    descriptionDisplay.textContent = `Weather: ${weather[0].description}`;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }
  function showError(){
    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }
});