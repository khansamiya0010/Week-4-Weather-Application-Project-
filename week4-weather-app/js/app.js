import { WeatherService } from "./weatherService.js";
import { UI } from "./ui.js";
import { Storage } from "./storage.js";

const service = new WeatherService();
const ui = new UI();

const searchBtn = document.getElementById("searchBtn");
const input = document.getElementById("searchInput");
const toggleBtn = document.getElementById("unitToggle");
const locationBtn = document.getElementById("locationBtn");

async function getWeather(city) {
    try {
        ui.showLoading();

        const current = await service.getCurrent(city);
        const forecast = await service.getForecast(city);

        ui.displayCurrent(current);
        ui.displayForecast(forecast);

        Storage.save(city);

    } catch (e) {
        ui.showError(e.message);
    }
}

// 🔍 Search
searchBtn.onclick = () => {
    if (input.value) getWeather(input.value);
};

// 🌡️ Toggle
toggleBtn.onclick = () => ui.toggleUnit();

// 📍 Location
locationBtn.onclick = () => {
    navigator.geolocation.getCurrentPosition(async pos => {
        const data = await service.getByLocation(
            pos.coords.latitude,
            pos.coords.longitude
        );
        ui.displayCurrent(data);
    });
};

// 🔄 Load last city
window.onload = () => {
    const city = Storage.get();
    if (city) getWeather(city);
};