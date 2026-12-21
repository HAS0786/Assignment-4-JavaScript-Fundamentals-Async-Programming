import { City } from "./City.js";

export class WeatherManagement {
  async get_city_detail(city) {
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch city details");
      }

      const data = await response.json();
      if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please enter a valid city.");
      }
      // City class object creation
      const my_city = new City(
        data.results[0].name,
        data.results[0].country,
        data.results[0].latitude,
        data.results[0].longitude,
        data.results[0].timezone,
        data.results[0].admin1,
      );
      return my_city;

    } catch (error) {
      throw error;
    }
  }

  async get_weather_forecast(lat, lon) {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch weather forecast");
      }

      const data = await response.json();
      if (!data || !data.current) {
        throw new Error("Weather data not found");
      }
      return data;
    } catch (error) {
      throw error;
    }
  }

  async get_weather(city) {
    try {
      const city_detail = await this.get_city_detail(city);
      if (!city_detail) {
        throw Error("City not found or Invalid City Name");
      }
      const lat = city_detail.lat;
      const lon = city_detail.lon;
      const weather_response = await this.get_weather_forecast(lat, lon);
      return {
        City: city_detail.name,
        Latitude: city_detail.lat,
        Longitude: city_detail.lon,
        Temperature: `${weather_response.current.temperature_2m} C`,
        Wind: weather_response.current.wind_speed_10m,
        Time: weather_response.current.time,
      };
    } catch (error) {
        throw error;
    }
  }
}
