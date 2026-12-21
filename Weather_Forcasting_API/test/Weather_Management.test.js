
import test from "node:test";
import assert from "node:assert";
import { WeatherManagement } from "../Weather_Management.js";

const weather = new WeatherManagement();

// Test 1: Valid city
test("City should be found", async () => {

    globalThis.fetch = async () => ({
        ok: true,
        json: async () => ({
            results: [{
                name: "Lahore",
                country: "Pakistan",
                latitude: 31.558,
                longitude: 74.35071,
                timezone: "Asia/Karachi",
                admin1: "Punjab"
            }]
        })
    });

    const result = await weather.get_city_detail("Lahore");

    assert.strictEqual(result.name, "Lahore");
    assert.strictEqual(result.country, "Pakistan");
});

// Test 2: Invalid city
test("City should not be found", async () => {

    globalThis.fetch = async () => ({
        ok: true,
        json: async () => ({
            results: null
        })
    });

    await assert.rejects(
        weather.get_city_detail("InvalidCity")
    );
});

// Test 3: Network error
test("Should handle network error", async () => {

    globalThis.fetch = async () => {
        throw new Error("Network Error");
    };

    await assert.rejects(
        weather.get_city_detail("Lahore")
    );
});

// Test 4: Weather forecast
test("Should fetch weather successfully", async () => {

    globalThis.fetch = async () => ({
        ok: true,
        json: async () => ({
            current: {
                temperature_2m: 15,
                wind_speed_10m: 8
            }
        })
    });

    const result = await weather.get_weather_forecast(31.558, 74.35071);

    assert.strictEqual(result.current.temperature_2m, 15);
    assert.strictEqual(result.current.wind_speed_10m, 8);
});

// Test 5: Missing weather data
test("Should detect missing weather data", async () => {

    globalThis.fetch = async () => ({
        ok: true,
        json: async () => ({
            latitude: 31.558,
            longitude: 74.35071
        })
    });

    await assert.rejects(
        weather.get_weather_forecast(31.558, 74.35071)
    );
});
