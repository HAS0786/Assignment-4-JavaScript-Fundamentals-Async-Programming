# Assignment-4-JavaScript-Fundamentals-Async-Programming

# Expense Management System

A console-based Expense Management System built with **JavaScript, Node.js, and Object-Oriented Programming (OOP)**.

This project demonstrates the practical use of ES6 classes, private fields, getters, setters, array methods, and callback-based user input handling.

## Features

- Add new expenses.
- View all expenses.
- Search expenses by ID.
- Update existing expenses.
- Delete expenses.
- Calculate total expenses.
- Find the maximum expense.
- Search expenses by name.
- Sort expenses by amount.
- Validate expense amounts using a setter.

## Technologies Used

- JavaScript (ES6+)
- Node.js
- ES Modules
- Node.js Readline Module

## Project Structure

```text
Expense-Management/
│
├── Expense.js
├── Expense_class.js
├── Expense_Management.js
└── README.md
```

## OOP Concepts Implemented

### 1. Classes and Objects
Created an `Expense` class to represent individual expenses and an `ExpenseManagement` class to manage the collection of expenses.

### 2. Encapsulation
Used the private field `#amount` to protect expense amounts from direct external access.

### 3. Getters and Setters
- Getter: Provides controlled access to the private expense amount.
- Setter: Validates that an expense amount is greater than zero before updating it.

### 4. Array Methods
Used JavaScript array methods to manage expense records:

- `push()` – Add expenses.
- `map()` – Transform expense records.
- `find()` – Search by ID.
- `filter()` – Search and delete expenses.
- `reduce()` – Calculate totals and maximum expenses.
- `sort()` – Sort expenses by amount.

## How to Run

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd Expense-Management
```

**3. Run the application**

```bash
node Expense.js
```

## Current Implementation

This is a learning project focused on JavaScript OOP and console-based expense management.

- Expense records are currently stored in memory.
- Data is not persisted after the application closes.
- User interaction is handled through Node.js Readline and callbacks.

## Future Improvements

- Add input validation and more robust error handling.
- Improve handling of empty expense collections and invalid IDs.
- Add persistent data storage.
- Write automated unit tests.
- Explore asynchronous operations and API integration.

---

**Author:** Hasnat Ahmad

**Purpose:** JavaScript OOP and Node.js practical learning project.