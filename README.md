# Aditya Jewellers

Mobile-first jewellery catalogue with a protected admin workspace for managing categories and stock.

## Features

- Public catalogue with category, metal and product detail pages
- Admin login and protected dashboard
- Add, edit and delete jewellery items
- Multiple image uploads through Cloudinary
- MongoDB persistence through Mongoose
- Gold and silver rate widget

## Project structure

```text
client/     React + Vite frontend
server/     Express API and MongoDB backend
```

The root project uses npm workspaces. The frontend calls `/api` locally through the Vite proxy and uses `VITE_API_BASE_URL` in production.

## Requirements

- Node.js 18 or newer
- MongoDB Atlas or another MongoDB deployment
- Cloudinary account for image uploads

## Local setup

Install dependencies from the repository root:

```bash
npm install
```

Create `server/.env` with:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/aditya_jewellers
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters
JWT_EXPIRES_IN=8h
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Start the frontend and backend together:

```bash
npm run dev
```

Open `http://localhost:5173`. The API health check is available at `http://localhost:5000/api/health`.

## Create the first admin

Create an administrator once using the same MongoDB connection configured for the backend:

```bash
npm run seed:admin --workspace server -- admin@example.com "YourStrongPassword123!"
```

The creation script requires a password with at least 12 characters. Sign in at `/admin/login`.

## Deploy on Render

Deploy the backend and frontend as two separate Render services connected to this repository.

### Backend Web Service

Create a Render **Web Service** with:

```text
Root Directory: server
Build Command: npm install
Start Command: npm start
Health Check Path: /api/health
```

Add these environment variables:

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/aditya_jewellers
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters
JWT_EXPIRES_IN=8h
CLIENT_URL=https://YOUR-FRONTEND.onrender.com
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Test the API after deployment:

```text
https://YOUR-BACKEND.onrender.com/api/health
```

### Frontend Static Site

Create a Render **Static Site** with:

```text
Root Directory: client
Build Command: npm install && npm run build
Publish Directory: dist
```

Add this environment variable:

```env
VITE_API_BASE_URL=https://YOUR-BACKEND.onrender.com/api
```

Add a Render rewrite so React Router works when a nested page is refreshed:

```text
Source: /*
Destination: /index.html
Action: Rewrite
```

After Render creates the frontend URL, update the backend `CLIENT_URL` to that exact URL and redeploy the backend. Do not add a trailing slash.

## Add stock from a mobile phone

1. Open `https://YOUR-FRONTEND.onrender.com/admin/login`.
2. Sign in with the admin account.
3. Open **Jewellery** and select **Add Jewellery**.
4. Select photos from the phone gallery or camera.
5. Enter the item name, category, metal type and weight.
6. Submit the form and wait for the upload confirmation.

Add the admin page to the phone home screen for quick access. In Chrome use **Menu > Add to Home screen**. In Safari use **Share > Add to Home Screen**.

## Troubleshooting

### CORS error

Set the backend variable to the exact frontend origin, without a trailing slash:

```env
CLIENT_URL=https://YOUR-FRONTEND.onrender.com
```

Save the variable and redeploy the backend.

### Frontend cannot fetch data

Confirm that the frontend variable includes `/api`:

```env
VITE_API_BASE_URL=https://YOUR-BACKEND.onrender.com/api
```

Redeploy the frontend after changing it because Vite embeds environment variables during the build.

### Images do not appear

Confirm all three Cloudinary variables are configured on the backend. Existing products with missing image URLs must be uploaded again.

### Backend says route not found

Use `/api/health`, `/api/categories` or `/api/jewellery`. The backend root `/` only confirms that the service is running.

## Useful commands

```bash
npm run dev
npm run build
npm test
npm run seed:admin --workspace server -- admin@example.com "YourStrongPassword123!"
```

Never commit `.env` files or expose `JWT_SECRET` and Cloudinary secrets in frontend variables.
