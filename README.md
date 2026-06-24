Live Link: https://inventory-backend-sage-ten.vercel.app/

# Simple Inventory Management System

A backend-only Inventory Management System built using Node.js and Express with in-memory array storage.

## Features

* Add inventory items
* Update inventory items
* Delete inventory items
* Fetch all items
* Fetch single item
* Search items by name
* Filter items by category
* Validation middleware
* Centralized error handling
* RESTful API structure
* Modular folder architecture

---

# Tech Stack

* Node.js
* Express.js
* dotenv
* cors
* nodemon

---

# Project Structure

```txt
inventory-backend/
│
├── controllers/
│   └── inventoryController.js
│
├── middleware/
│   ├── validation.js
│   └── errorHandler.js
│
├── models/
│   └── inventoryData.js
│
├── routes/
│   └── inventoryRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

# Installation

Clone the repository:

```bash
git clone <your-github-repo-link>
```

Move into the project folder:

```bash
cd inventory-backend
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
```

---

# Run the Server

```bash
npm start
```

Server will run on:

```txt
http://localhost:5000
```

---

# API Endpoints

## Get All Items

```http
GET /inventory
```

Example:

```http
GET http://localhost:5000/inventory
```

---

## Get Single Item

```http
GET /inventory/:id
```

Example:

```http
GET http://localhost:5000/inventory/1
```

---

## Add Item

```http
POST /inventory
```

Example Body:

```json
{
  "name": "Laptop",
  "category": "Electronics"
}
```

---

## Update Item

```http
PUT /inventory/:id
```

Example Body:

```json
{
  "name": "Phone",
  "category": "Electronics"
}
```

---

## Delete Item

```http
DELETE /inventory/:id
```

---

# Query Features

## Filter by Category

```http
GET /inventory?category=Electronics
```

---

## Search by Name

```http
GET /inventory?search=lap
```

---

# Sample Response

```json
{
  "count": 1,
  "data": [
    {
      "id": 1,
      "name": "Laptop",
      "category": "Electronics"
    }
  ]
}
```

---

# Error Handling

The API returns proper status codes and JSON responses for errors.

Example:

```json
{
  "success": false,
  "message": "Item not found!"
}
```

---

# Notes

* Data is stored in-memory using arrays
* No database is used
* Data resets when the server restarts

---

# Author

Sailakshmy
