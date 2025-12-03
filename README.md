DOM Data Fetch Project
📌 Overview
This project demonstrates how to dynamically fetch and display data from a JavaScript array using DOM manipulation. It highlights the basics of working with arrays, iterating over data, and rendering content directly into the browser.

⚙️ Features
Fetches data from a predefined JavaScript array.

Dynamically creates and appends HTML elements to the DOM.

Showcases clean separation of data and UI rendering logic.

Simple, beginner-friendly structure for learning DOM manipulation.

🛠️ Technologies Used
HTML – for the page structure

CSS – for styling the output

JavaScript (ES6) – for array handling and DOM updates

🚀 How It Works
A JavaScript array stores sample data (e.g., list of items, users, or products).

The script loops through the array using methods like forEach or map.

For each item, new DOM elements are created (div, li, p, etc.).

These elements are appended to a container in the HTML file.

📂 Example
javascript
const data = ["Apple", "Banana", "Cherry"];

const listContainer = document.getElementById("list");

data.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  listContainer.appendChild(li);
});
🎯 Learning Goals
Understand how to connect JavaScript data structures with the DOM.

Practice creating and appending elements dynamically.

Build a foundation for more advanced projects like fetching API data.
