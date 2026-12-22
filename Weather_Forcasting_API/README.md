# Weather Forecasting API

A command-line Weather Forecasting application built with **JavaScript and Node.js**, using Object-Oriented Programming (OOP) and asynchronous API handling to retrieve real-time weather information for cities.

The application uses the Open-Meteo Geocoding API to find city coordinates and the Open-Meteo Weather API to retrieve current weather conditions.

## Features

- Search for a city by name.
- Retrieve city information, including country, latitude, longitude, timezone, and administrative area.
- Fetch current weather information using geographic coordinates.
- Display temperature, humidity, feels-like temperature, and wind speed.
- Handle invalid city names and missing API data.
- Handle network and API errors.
- Use asynchronous JavaScript with `async/await` and Promises.
- Apply Object-Oriented Programming principles using JavaScript classes.
- Automated unit testing using Node.js built-in testing tools.

## Technologies Used

- **JavaScript (ES6+)** – Application development.
- **Node.js** – JavaScript runtime environment.
- **Node.js Classes** – Object-Oriented Programming.
- **Fetch API** – HTTP requests.
- **Async/Await & Promises** – Asynchronous operations.
- **Open-Meteo API** – Geocoding and weather information.
- **Node.js Test Runner (`node:test`)** – Automated testing.
- **Node.js Assert (`node:assert`)** – Test assertions.

## APIs Used

### 1. Open-Meteo Geocoding API

Used to search for a city and retrieve its geographic information.

API endpoint:

```text
https://geocoding-api.open-meteo.com/v1/search
```

### 2. Open-Meteo Weather API

Used to retrieve current weather information using latitude and longitude.

API endpoint:

```text
https://api.open-meteo.com/v1/forecast
```

Both APIs are free to use and do not require an API key for this project.

API documentation: https://open-meteo.com/

## Project Structure

```text
Weather_Forcasting_API/
│
├── City.js
│
├── Weather_Management.js
│
├── weather.js
│
└── test/
    ├── City.test.js
    └── Weather_Management.test.js
```

**File descriptions:**

| File | Responsibility |
|---|---|
| `City.js` | Defines the City class and city information. |
| `Weather_Management.js` | Handles geocoding and weather API requests. |
| `weather.js` | Provides the command-line interface and user interaction. |
| `City.test.js` | Tests City class functionality. |
| `Weather_Management.test.js` | Tests weather management methods and error handling. |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd Weather_Forcasting_API
```

### 3. Run the application

```bash
node weather.js
```

### 4. Enter a city name

When prompted, enter a city name, for example:

```text
Enter the City: Lahore
```

The application will retrieve and display the weather information.

## Sample Output

```text
Enter the City: Lahore

Weather Forecast:

{
  City: 'Lahore',
  Latitude: 31.558,
  Longitude: 74.35071,
  Temperature: '15 C',
  Humidity: 45,
  Feels_Like: 15,
  Wind: 8,
  Time: '2026-12-22T...'
}
```

*Note: Weather values are illustrative and will vary depending on the city and time of the API request.*

## Running Automated Tests

This project uses Node.js's built-in test runner.

Run all tests from the project root:

```bash
node --test
```

The test suite covers:

- Successful city search.
- Invalid city search.
- Network failure handling.
- Successful weather data retrieval.
- Missing weather data.
- City class properties.
- Error handling.

## Error Handling

The application includes error handling for:

- Empty or invalid user input.
- Cities that cannot be found.
- Network request failures.
- Unsuccessful API responses.
- Missing weather information.

## Learning Objectives

This project demonstrates practical implementation of:

1. Object-Oriented Programming using JavaScript classes.
2. Asynchronous programming with Promises and `async/await`.
3. Working with external REST APIs.
4. Handling JSON responses.
5. Implementing error handling with `try/catch`.
6. Writing automated unit tests.
7. Understanding JavaScript's asynchronous execution model.

## Future Improvements

- Add a country filter for more accurate city searches.
- Support multiple city search results.
- Add weather forecasts for upcoming days.
- Improve test isolation and coverage.
- Introduce more detailed weather conditions and descriptions.

## Author

**Hasnat Ahmad**

GitHub: https://github.com/HAS0786

---

*Developed as part of a JavaScript Fundamentals and Asynchronous Programming assignment.*