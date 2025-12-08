Title

Retail Sales Dashboard Frontend
(React, Vite, Tailwind CSS)

Overview

This frontend application delivers a functional Retail Sales Dashboard based on the Figma design provided in the assignment. Users can interact with retail sales data using search, filtering, sorting, and pagination functionalities.

The interface includes:

Sidebar navigation
Top search bar
Filter row
Statistics summary cards
Sales data table
Pagination controls

Requirements:

Node.js (v18 or later)
NPM (v8 or later)
Modern browser (Chrome recommended)
Backend server running locally or deployed

Tech Stack:

React.js (Vite)
Tailwind CSS
ShadCN components
Vite bundler
Fetch API

Dependencies
The project uses:

react
react-dom
vite
@tailwindcss/vite
tailwindcss
classnames

Install all dependencies:

npm install

Project Structure
The frontend follows the required structure from the assignment:

frontend/
src/
components/
navbar/
sidebar/
filters/
stats/
table/
pagination/
pages/
Dashboard.jsx
services/
api.js
utils/
hooks/
styles/
style.css
App.jsx
main.jsx
public/
vite.config.js
tailwind.config.js
package.json
README.md

Tailwind Configuration
Tailwind is enabled via Vite plugin.

vite.config.js must contain:

import tailwindcss from "@tailwindcss/vite"

export default {
plugins: [tailwindcss()]
}

style.css requires:

@import "tailwindcss";

Running the Development Server

npm run dev

This starts the Vite development server at:

http://localhost:5173

Building for Production

npm run build
npm run preview

API Configuration
The frontend communicates with the backend using:

http://localhost:4000/api/sales

You can update the API base URL inside:

src/services/api.js

Usage
Open the dashboard in the browser.
The following UI modules are available:

Sidebar Navigation
Includes Dashboard and placeholder menu items.

Search Bar
Allows searching by customer name and phone number.

Filter Bar
Supports region, gender, age range, product category, tags, payment method, and date range.

Statistics Cards
Displays total units sold, total amount, and total discount.

Sales Table
Displays all required columns including transaction ID, customer details, product details, and financial data.

Pagination
Allows movement between pages while preserving filters and sorting states.

Tags
Allows Filtering through tags  like organic,portable,fashion,unisex,skincare,smart,etc...,
