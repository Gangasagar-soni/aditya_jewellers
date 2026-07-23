# Aditya Jewellers

A mobile-first public jewellery catalogue and a private administrator workspace. It contains no customer account, basket, or payment feature.

## Architecture

```text
client/     React + Vite public catalogue and protected admin interface
server/     Express API, MongoDB models, controllers, services and middleware
```

The root is an npm workspace. The browser communicates only with `/api`; Vite proxies this route locally and a reverse proxy should forward it in production.

## Local setup

1. Copy [server/.env.example](server/.env.example) to `server/.env` and set MongoDB, JWT and Cloudinary credentials.
2. Optionally copy [client/.env.example](client/.env.example) to `client/.env`.
3. Run `npm install` from the repository root.
4. Create the first administrator: `npm run seed:admin --workspace server -- admin@example.com a-strong-password`.
5. Start both services: `npm run dev`.

Client: `http://localhost:5173` · API: `http://localhost:5000/api/health`.

## Deployment checklist

- Use MongoDB Atlas or a managed MongoDB deployment with restricted network access.
- Set a unique 32+ character `JWT_SECRET`, `NODE_ENV=production`, and an exact comma-separated `CLIENT_URL` allowlist.
- Configure Cloudinary before enabling catalogue uploads.
- Serve the `client/dist` output through HTTPS and proxy `/api` to the Express process.
- Replace the placeholder values in [client/src/lib/site.js](client/src/lib/site.js).
- Configure `METAL_RATES_API_URL` and map its response in `server/src/services/rateService.js` for your chosen Indian rate provider. The fallback is intentionally marked and must not be treated as a live market quote.

## Security model

Only `/admin/login` is an authentication screen. Public routes contain no account flow. Admin passwords are bcrypt hashes; protected API routes require a short-lived Bearer JWT. Request validation, security headers, origin allowlisting, compression, rate limits, upload bounds, and centralized error handling are included.
