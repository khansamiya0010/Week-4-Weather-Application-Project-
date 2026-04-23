export class UI {

    constructor() {
        this.currentEl = document.getElementById("currentWeather");
        this.forecastEl = document.getElementById("forecast");
        this.unit = "C";
        this.lastCurrent = null;
        this.lastForecast = null;
    }

    displayCurrent(data) {
        this.lastCurrent = data;

        const temp = this.convert(data.main.temp);

        this.currentEl.innerHTML = `
            <div class="weather-card">
                <h2>${data.name}</h2>
                <p>🌡️ ${temp}°${this.unit}</p>
                <p>${data.weather[0].description}</p>
            </div>
        `;
    }

    displayForecast(data) {
        this.lastForecast = data;

        const daily = data.list.filter(item =>
            item.dt_txt.includes("12:00:00")
        );

        let html = '<div class="forecast-container">';

        daily.slice(0, 5).forEach(day => {
            html += `
                <div class="forecast-day">
                    <p>${new Date(day.dt_txt).toDateString().slice(0,3)}</p>
                    <p>${this.convert(day.main.temp)}°</p>
                    <p>${day.weather[0].main}</p>
                </div>
            `;
        });

        html += "</div>";
        this.forecastEl.innerHTML = html;
    }

    convert(temp) {
        return this.unit === "C"
            ? Math.round(temp)
            : Math.round((temp * 9/5) + 32);
    }

    toggleUnit() {
        this.unit = this.unit === "C" ? "F" : "C";
        document.getElementById("unitToggle").textContent =
            `Switch to °${this.unit === "C" ? "F" : "C"}`;

        // 🔥 Re-render
        if (this.lastCurrent) this.displayCurrent(this.lastCurrent);
        if (this.lastForecast) this.displayForecast(this.lastForecast);
    }

    showLoading() {
        this.currentEl.innerHTML = "<p>Loading...</p>";
    }

    showError(msg) {
        this.currentEl.innerHTML = `<p>${msg}</p>`;
    }
}