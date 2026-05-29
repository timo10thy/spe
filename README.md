# Random Quote Generator

## Overview

This project is a simple Random Quote Generator built with:

* HTML
* CSS
* TypeScript

The application fetches random quotes from a public API and displays them dynamically in the browser.

This project was created for **educational purposes** to aid in learning TypeScript, asynchronous JavaScript, DOM manipulation, API handling, and Object Type Definitions using interfaces.

---

# Features

* Fetches random quotes from an external API
* Displays quote and author dynamically
* Uses TypeScript interfaces for type safety
* Loading state while fetching data
* Disabled button during API requests
* Error handling for failed requests
* Responsive and clean UI design

---

# Technologies Used

* HTML5
* CSS3
* TypeScript
* Fetch API
* Async/Await

---

# Project Structure

```bash
project-folder/
│
├── index.html
├── app.ts
├── app.js
└── README.md
```

---

# How It Works

1. User clicks the **Get Quote** button
2. TypeScript sends a request to the quote API
3. The button changes to "Loading..."
4. The quote and author are displayed on the screen
5. The button becomes active again after the request completes

---

# API Used

```text
https://dummyjson.com/quotes/random
```

---

# TypeScript Concepts Learned

This project demonstrates:

* Interfaces
* Type Annotations
* Async Functions
* Promises
* DOM Type Assertions
* Error Handling
* Event Listeners

Example interface used:

```ts
interface Quote {
    quote: string;
    author: string;
}
```

---

# How to Run the Project

## 1. Install TypeScript

```bash
npm install -g typescript
```

---

## 2. Compile TypeScript

```bash
tsc app.ts
```

This generates:

```bash
app.js
```

---

## 3. Open the Project

Open `index.html` in your browser.

You can also use the VS Code Live Server extension.

---

# Learning Objectives

The goal of this project is to help beginners understand:

* How TypeScript improves JavaScript development
* How APIs work
* How asynchronous programming works
* How to manipulate the DOM safely with TypeScript
* How to structure small frontend projects

---

# Disclaimer

This project is strictly for educational and learning purposes.

---

# Author

Developed by Timothy Ogory for educational purposes and TypeScript practice.
