# Assignment 3: Static File & Custom Header Server in Node.js

HTTP server built using the built-in Node.js `http.createServer()` module (zero external dependencies).

## Setup & Run

```bash
npm start
```

Server starts at `http://localhost:3000`.

## Routes

| Method | Route | Status | Content-Type | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | `200` | `text/plain` | Plain text greeting |
| `GET` | `/about` | `200` | `text/html` | HTML page with custom headers |
| `GET` | `/info` | `200` | `application/json` | Server & request metadata |
| `ANY` | `/*` | `404` | `application/json` | Not Found error message |
