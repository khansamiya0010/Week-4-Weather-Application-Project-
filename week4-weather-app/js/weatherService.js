import { API_KEY, BASE_URL } from "./config.js";

export class WeatherService {

    async getCurrent(city) {
        const res = await fetch(
            `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) throw new Error("City not found");
        return await res.json();
    }

    async getForecast(city) {
        const res = await fetch(
            `${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) throw new Error("Forecast error");
        return await res.json();
    }

    async getByLocation(lat, lon) {
        const res = await fetch(
            `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) throw new Error("Location error");
        return await res.json();
    }
}