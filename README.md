# bright-falcon-5c18-api

Starter Node.js + Express API scaffold generated automatically.

## Included

- `POST /api/bright-falcon-5c18/ai` (AI mock endpoint)
- `POST /api/bright-falcon-5c18` (Create)
- `GET /api/bright-falcon-5c18` (Read all)
- `GET /api/bright-falcon-5c18/:id` (Read one)
- `PUT /api/bright-falcon-5c18/:id` (Update)
- `DELETE /api/bright-falcon-5c18/:id` (Delete)

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start server:

   ```bash
   npm run dev
   ```

3. Open health endpoint:

   ```
   http://localhost:3000/
   ```

## Example Request

```bash
curl -X POST http://localhost:3000/api/bright-falcon-5c18/ai   -H "Content-Type: application/json"   -d '{"prompt":"Write a short welcome message"}'
```
