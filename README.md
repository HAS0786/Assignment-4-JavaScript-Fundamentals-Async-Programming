# JavaScript Fundamentals & Asynchronous Programming

A collection of JavaScript projects developed to practice core JavaScript concepts, Object-Oriented Programming (OOP), asynchronous programming, API integration, error handling, and automated testing using Node.js.

This repository contains two practical projects:

1. **Expense Management System**
2. **Weather Forecasting API**

Both projects demonstrate the practical application of JavaScript fundamentals and modern ES6+ features.

## Projects

### 1. Expense Management System

An object-oriented expense management application that allows users to manage and track their expenses.

**Features:**
- Add new expenses.
- View all expenses.
- Search for an expense by ID.
- Search expenses by name.
- Calculate total expenses.
- Find the maximum expense.
- Manage expense records using JavaScript classes.
- Apply encapsulation using private class fields.
- Handle invalid inputs and application errors.

**Concepts Practiced:**
- JavaScript Classes and Objects.
- Constructors and Methods.
- Getters and Setters.
- Private Fields.
- Arrays and Array Methods (`map`, `filter`, `reduce`).
- Conditional Statements and Functions.
- Error Handling.

### 2. Weather Forecasting API

A command-line weather application that retrieves city information and current weather conditions using external APIs.

**Features:**
- Search for cities by name.
- Retrieve city details, including country, coordinates, and timezone.
- Fetch current weather information.
- Display temperature, humidity, feels-like temperature, and wind speed.
- Handle invalid city names.
- Handle network failures and missing API responses.
- Use asynchronous API requests.

**APIs Used:**

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Weather API](https://open-meteo.com/en/docs)

**Concepts Practiced:**
- JavaScript Classes and Objects.
- Asynchronous JavaScript.
- Promises and `async/await`.
- Fetch API.
- JSON Data Handling.
- Error Handling with `try/catch`.
- Node.js Automated Testing.

## Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript (ES6+) | Application development |
| Node.js | JavaScript runtime |
| ES Modules | Code organization and imports |
| Classes & Objects | Object-Oriented Programming |
| Promises & Async/Await | Asynchronous operations |
| Fetch API | External API requests |
| Node.js Test Runner | Automated testing |
| Node.js Assert | Test validation |

## Repository Structure

```text
Assignment-4-JavaScript-Fundamentals-Async-Programming/
│
├── Expense_Management_System/
│   ├── Expense_class.js
│   ├── Expense_Management.js
│   ├── index.js
│   └── test/
│
├── Weather_Forcasting_API/
│   ├── City.js
│   ├── Weather_Management.js
│   ├── weather.js
│   └── test/
│       ├── City.test.js
│       └── Weather_Management.test.js
│
└── README.md
```

*Note: Adjust the Expense Management filenames and folder structure to match your actual repository.*

## Installation and Execution

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your system.
- Basic knowledge of JavaScript and the command line.

### Run Expense Management System

Navigate to its project directory:

```bash
cd Expense_Management_System
```

Run the application:

```bash
node index.js
```

### Run Weather Forecasting API

Navigate to its project directory:

```bash
cd Weather_Forcasting_API
```

Run the application:

```bash
node weather.js
```

## Automated Testing

The projects use Node.js's built-in testing framework.

To execute tests, navigate to the relevant project directory and run:

```bash
node --test
```

Testing includes:
- Class functionality.
- Expected return values.
- Valid and invalid inputs.
- Error handling.
- Successful API responses.
- Network failures.
- Missing API data.

## Key Learning Outcomes

Through these projects, the following concepts were practiced:

1. Building applications using Object-Oriented Programming.
2. Implementing encapsulation and private class fields.
3. Managing data using JavaScript arrays and built-in methods.
4. Working with external REST APIs.
5. Understanding asynchronous execution using Promises and `async/await`.
6. Handling errors and unexpected situations.
7. Writing automated unit tests using Node.js.
8. Organizing JavaScript applications using ES Modules.

## Author

**Hasnat Ahmad**

GitHub: [HAS0786](https://github.com/HAS0786)

---

**Assignment:** JavaScript Fundamentals & Asynchronous Programming

**Language:** JavaScript

**Runtime:** Node.js