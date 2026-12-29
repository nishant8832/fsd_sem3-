# Assignment 1: Product Management REST API

Complete CRUD REST API built using **Node.js** and **Express.js**.

## Setup & Run

```bash
npm install
npm start
```

Server starts at `http://localhost:3000`.

## API Routes

| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | Display all products |
| `GET` | `/products/:id` | Display a particular product |
| `POST` | `/products` | Add a new product |
| `PUT` | `/products/:id` | Update an existing product |
| `DELETE` | `/products/:id` | Delete a product |
| `GET` | `/products/category/:category` | Filter products by category |

## Sample POST Body

```json
{
  "name": "Mechanical Keyboard",
  "category": "Electronics",
  "price": 4500,
  "quantity": 12
}
```
