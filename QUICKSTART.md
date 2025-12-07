# Quick Start Guide

Get up and running with Upsync Frontend in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js 20+ installed
- [ ] Backend API running on `http://localhost:8080`
- [ ] Backend has CORS enabled (see below)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Backend CORS

In your backend project `/mnt/b359b76a-f3e1-490f-98a0-166d0d40b1a0/Projects/upsync`:

1. Install CORS package:
```bash
cd /mnt/b359b76a-f3e1-490f-98a0-166d0d40b1a0/Projects/upsync
go get github.com/gin-contrib/cors
```

2. Add CORS to `cmd/api/main.go`:
```go
import "github.com/gin-contrib/cors"

// Add this before your routes:
router.Use(cors.New(cors.Config{
    AllowOrigins:     []string{"http://localhost:3000"},
    AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
    AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
    AllowCredentials: true,
}))
```

3. Restart your backend:
```bash
go run cmd/api/main.go
```

## Step 3: Start Frontend

```bash
npm run dev
```

## Step 4: Test It Out

1. Open [http://localhost:3000](http://localhost:3000) in your browser
2. Click "Create account"
3. Enter an email and password (min 8 characters)
4. You'll be redirected to the dashboard after successful registration
5. Try logging out and logging back in

## Troubleshooting

### "Network error occurred"
- Check that the backend is running on port 8080
- Verify CORS is properly configured

### "CORS error" in console
- Make sure you added the CORS middleware to the backend
- Restart the backend after adding CORS

### Can't register/login
- Check browser console (F12) for errors
- Verify the backend API endpoints are working (use Postman or curl)
- Check that `.env.local` has the correct API URL

## What's Next?

- Read the full [README.md](./README.md) for detailed documentation
- Explore the code structure in `/lib` and `/app` directories
- Check the backend's `FRONTEND_INTEGRATION.md` for API details
- Add more features to the dashboard!

## Common Development Tasks

### View logs
```bash
# Frontend logs are in the terminal where you ran `npm run dev`
# Check browser console (F12) for client-side errors
```

### Clear authentication
```bash
# Open browser DevTools (F12)
# Go to Application > Local Storage > http://localhost:3000
# Delete `access_token` and `refresh_token`
```

### Test build
```bash
npm run build
```

### Check for errors
```bash
npm run lint
```

## API Endpoints Being Used

- `POST /api/v1/auth/register` - Create new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/refresh` - Refresh token
- `GET /api/v1/users/me` - Get user profile

All endpoints are defined in the backend's `FRONTEND_INTEGRATION.md`.
