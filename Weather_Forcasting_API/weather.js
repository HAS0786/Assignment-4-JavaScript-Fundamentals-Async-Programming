import readline from "node:readline";
import { WeatherManagement } from "./Weather_Management.js";

const weather = new WeatherManagement();

const input_city = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

input_city.question("Enter the City (Gujranwala): ", async (city_name) => {
  city_name = city_name.trim();
  if (city_name.length === 0) {
    console.log("Please enter a city name.");
    input_city.close();
    return;
  } else {
    const pattern = /^[A-Za-z\s'-]+$/;
    const check = pattern.test(city_name);
    if (check === false) {
      console.log("Enter Valid City Name");
      input_city.close();
      return;
    } else {
      try {
        const city_weather = await weather.get_weather(city_name);
        if (!city_weather === false) {
          console.log(await city_weather);
        }
      } catch (error) {
        console.log("Error:", error.message);
      } finally {
        input_city.close();
      }
    }
  }
});
