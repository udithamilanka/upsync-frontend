# Upsync Frontend

Modern authentication and user management frontend built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Secure Authentication**: JWT-based authentication with automatic token refresh
- **User Registration**: Create new accounts with email and password
- **User Login**: Sign in to existing accounts
- **Protected Routes**: Client-side route protection for authenticated pages
- **User Dashboard**: View and manage user profile information
- **Responsive Design**: Mobile-friendly UI with dark mode support
- **Type-Safe**: Full TypeScript support for better developer experience

## Tech Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **React 19**: Latest React features

## Prerequisites

- Node.js 20+ installed
- Upsync backend API running on `http://localhost:8080`

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and set your API URL (default is `http://localhost:8080`):

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Backend Setup (IMPORTANT)

Before using the frontend, you need to enable CORS on the backend API. Add the following to your backend:

### Go Backend (Gin Framework)

Add to your `cmd/api/main.go`:

```go
import "github.com/gin-contrib/cors"

// In your main function, before routes:
router.Use(cors.New(cors.Config{
    AllowOrigins:     []string{"http://localhost:3000"},
    AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
    AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
    AllowCredentials: true,
}))
```

Install the CORS package:

```bash
go get github.com/gin-contrib/cors
```

## Project Structure

```
upsync-frontend/
├── app/                      # Next.js App Router pages
│   ├── dashboard/           # Protected dashboard page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── layout.tsx          # Root layout with AuthProvider
│   └── page.tsx            # Home/landing page
├── lib/
│   ├── api/
│   │   └── client.ts       # API client with token refresh
│   ├── contexts/
│   │   └── AuthContext.tsx # Authentication context provider
│   ├── services/
│   │   └── auth.ts         # Authentication service functions
│   └── types/
│       └── api.ts          # TypeScript type definitions
├── middleware.ts           # Route middleware
└── .env.local             # Environment variables
```

## Key Components

### API Client (`lib/api/client.ts`)

- Handles all HTTP requests to the backend
- Automatically adds JWT tokens to requests
- Implements token refresh logic
- Redirects to login on authentication failure

### Auth Context (`lib/contexts/AuthContext.tsx`)

- Provides authentication state throughout the app
- Exposes `login`, `register`, and `logout` functions
- Manages user state and loading states
- Handles errors

### Auth Service (`lib/services/auth.ts`)

- Wrapper around API client for auth-specific operations
- Manages token storage in localStorage
- Provides authentication status check

## Available Routes

### Public Routes

- `/` - Landing page (redirects to dashboard if authenticated)
- `/login` - Login page
- `/register` - Registration page

### Protected Routes

- `/dashboard` - User dashboard (requires authentication)

## Authentication Flow

### Registration

1. User fills in email and password
2. Frontend validates input (password min 8 chars)
3. POST request to `/api/v1/auth/register`
4. Tokens stored in localStorage
5. User redirected to dashboard

### Login

1. User enters credentials
2. POST request to `/api/v1/auth/login`
3. Tokens stored in localStorage
4. User redirected to dashboard

### Token Refresh

- Access tokens expire after 15 minutes
- When a request returns 401, the client automatically:
  1. Uses refresh token to get new tokens
  2. Retries the original request
  3. If refresh fails, redirects to login

### Logout

1. User clicks logout button
2. POST request to `/api/v1/auth/logout`
3. Tokens cleared from localStorage
4. User redirected to login page

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8080` |

## Development

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Lint Code

```bash
npm run lint
```

## API Integration

The frontend integrates with the following backend endpoints:

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `POST /api/v1/auth/refresh` - Refresh access token

### User

- `GET /api/v1/users/me` - Get current user profile

See the backend's `FRONTEND_INTEGRATION.md` for complete API documentation.

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Automatic Token Refresh**: Seamless session management
- **Protected Routes**: Client-side route guards
- **Secure Token Storage**: Tokens stored in localStorage (consider httpOnly cookies for production)
- **Input Validation**: Client-side validation before API calls

## Production Considerations

### Security Improvements

1. **Use httpOnly Cookies**: Store refresh tokens in httpOnly cookies instead of localStorage
2. **Implement CSRF Protection**: Add CSRF tokens for state-changing requests
3. **Add Rate Limiting**: Protect against brute force attacks
4. **Use HTTPS**: Always use HTTPS in production

### Performance Optimizations

1. **Enable Static Generation**: Use SSG for public pages
2. **Optimize Images**: Use Next.js Image component
3. **Add Caching**: Implement SWR or React Query for data fetching
4. **Code Splitting**: Lazy load components when needed

## Troubleshooting

### CORS Errors

If you see CORS errors in the console:

1. Ensure the backend has CORS middleware configured
2. Check that `NEXT_PUBLIC_API_URL` matches your backend URL
3. Verify the backend is running on the expected port

### Authentication Not Working

1. Check browser console for errors
2. Verify backend API is running
3. Check localStorage for tokens (DevTools > Application > Local Storage)
4. Ensure backend endpoints match the API documentation

### Token Refresh Issues

1. Check that refresh tokens are being stored correctly
2. Verify the `/api/v1/auth/refresh` endpoint is working
3. Check token expiration times in the backend

## License

MIT License
