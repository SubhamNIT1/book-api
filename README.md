# Book Management REST API

## Setup
```bash
npm install
npm start
```

## API Endpoints
- GET `/` → Welcome message
- GET `/books` → Get all books
- GET `/books/:id` → Get book by ID
- POST `/books` → Add new book (JSON: `{ "title": "", "author": "" }`)
- PUT `/books/:id` → Update book by ID
- DELETE `/books/:id` → Delete book by ID
