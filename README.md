# Oodhouse

## Development

The development environment runs the Vite frontend in Docker on port `5173`.

```bash
docker compose -f docker-compose.alloy.yaml up
```

Open `http://localhost:5173`. Source changes are reflected immediately by
Vite's development server.

To verify a production bundle can be generated, run:

```bash
docker compose -f docker-compose.alloy.yaml run --rm site npm run build
```
