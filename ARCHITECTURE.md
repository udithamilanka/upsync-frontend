# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    Next.js Frontend                        │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │ │
│  │  │   Pages     │  │  Contexts   │  │   Services  │       │ │
│  │  │             │  │             │  │             │       │ │
│  │  │ - Home      │  │ - Auth      │  │ - Auth      │       │ │
│  │  │ - Login     │  │   Context   │  │   Service   │       │ │
│  │  │ - Register  │  │             │  │             │       │ │
│  │  │ - Dashboard │  │             │  │ - API       │       │ │
│  │  │             │  │             │  │   Client    │       │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘       │ │
│  │         │                 │                 │             │ │
│  │         └─────────────────┼─────────────────┘             │ │
│  │                           │                               │ │
│  │                           ▼                               │ │
│  │                  ┌─────────────────┐                      │ │
│  │                  │  localStorage   │                      │ │
│  │                  │  - access_token │                      │ │
│  │                  │  - refresh_token│                      │ │
│  │                  └─────────────────┘                      │ │
│  └───────────────────────────────────────────────────────────┘ │
│                           │                                    │
│                           │ HTTP/JSON                          │
│                           ▼                                    │
└───────────────────────────────────────────────────────────────┘
                            │
                            │
                            ▼
┌───────────────────────────────────────────────────────────────┐
│                    Backend API (Go/Gin)                       │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  API Endpoints                                          │  │
│  │  - POST /api/v1/auth/register                          │  │
│  │  - POST /api/v1/auth/login                             │  │
│  │  - POST /api/v1/auth/logout                            │  │
│  │  - POST /api/v1/auth/refresh                           │  │
│  │  - GET  /api/v1/users/me                               │  │
│  └─────────────────────────────────────────────────────────┘  │
│                           │                                    │
│                           ▼                                    │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │                      Database                            │  │
│  │  - users table                                          │  │
│  │  - refresh_tokens table                                 │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
└── RootLayout (AuthProvider)
    ├── HomePage
    │   ├── useAuth hook
    │   └── Links to Login/Register
    │
    ├── LoginPage
    │   ├── useAuth hook
    │   ├── Form with validation
    │   └── Error handling
    │
    ├── RegisterPage
    │   ├── useAuth hook
    │   ├── Form with validation
    │   └── Error handling
    │
    └── DashboardPage
        ├── useAuth hook (protected)
        ├── User profile display
        └── Logout button
```

## Data Flow

### Authentication Flow

```
User Action (Login/Register)
        │
        ▼
┌───────────────┐
│  Page Component│
│  (Login/Reg)  │
└───────────────┘
        │
        │ calls auth function
        ▼
┌───────────────┐
│  AuthContext  │
│  - login()    │
│  - register() │
└───────────────┘
        │
        │ calls service
        ▼
┌───────────────┐
│  AuthService  │
│  - login()    │
│  - register() │
└───────────────┘
        │
        │ uses client
        ▼
┌───────────────┐
│  API Client   │
│  - request()  │
└───────────────┘
        │
        │ HTTP Request
        ▼
┌───────────────┐
│  Backend API  │
└───────────────┘
        │
        │ Response (tokens + user)
        ▼
┌───────────────┐
│ localStorage  │
│ + AuthContext │
│   State       │
└───────────────┘
        │
        │ state update triggers
        ▼
┌───────────────┐
│  UI Re-render │
│  (Redirect)   │
└───────────────┘
```

### Token Refresh Flow

```
API Request
    │
    ▼
┌────────────────┐
│  API Client    │
│  Makes request │
└────────────────┘
    │
    ▼
Response 401?
    │
    ├─No──► Return response
    │
    └─Yes─► ┌──────────────────┐
            │ Check if already │
            │   refreshing     │
            └──────────────────┘
                    │
            ┌───────┴────────┐
            │                │
          Yes              No
            │                │
            ▼                ▼
    ┌──────────┐    ┌────────────────┐
    │  Queue   │    │ Call /refresh  │
    │ Request  │    │   endpoint     │
    └──────────┘    └────────────────┘
            │                │
            │                ▼
            │       ┌────────────────┐
            │       │ Store new      │
            │       │ tokens         │
            │       └────────────────┘
            │                │
            │                ▼
            │       ┌────────────────┐
            │       │ Notify waiting │
            │       │ requests       │
            │       └────────────────┘
            │                │
            └────────────────┘
                    │
                    ▼
            ┌────────────────┐
            │ Retry original │
            │   request      │
            └────────────────┘
```

## File Structure & Responsibilities

### Pages Layer (`app/`)
**Responsibility**: UI Components and User Interaction

- `page.tsx` - Landing page, routing logic
- `login/page.tsx` - Login form, validation, error display
- `register/page.tsx` - Registration form, validation, error display
- `dashboard/page.tsx` - Protected content, user info display
- `layout.tsx` - App wrapper, provides AuthContext

### Context Layer (`lib/contexts/`)
**Responsibility**: Global State Management

- `AuthContext.tsx` - User state, loading state, auth methods
  - Provides: `user`, `loading`, `error`, `login`, `register`, `logout`
  - Used by: All pages via `useAuth()` hook

### Service Layer (`lib/services/`)
**Responsibility**: Business Logic

- `auth.ts` - Authentication operations
  - `register()` - Create account
  - `login()` - Authenticate user
  - `logout()` - End session
  - `getProfile()` - Fetch user data
  - `isAuthenticated()` - Check auth status

### API Layer (`lib/api/`)
**Responsibility**: HTTP Communication

- `client.ts` - HTTP client
  - `request()` - Generic API call
  - Token injection
  - Token refresh logic
  - Error handling
  - Request queueing

### Type Layer (`lib/types/`)
**Responsibility**: Type Definitions

- `api.ts` - TypeScript interfaces
  - Request types
  - Response types
  - Error types
  - Enums

## State Management

### AuthContext State

```typescript
{
  user: User | null,           // Current user or null if not logged in
  loading: boolean,            // True during API calls
  error: string | null,        // Error message or null
  login: Function,             // Login method
  register: Function,          // Register method
  logout: Function,            // Logout method
  clearError: Function         // Clear error state
}
```

### Local Storage

```typescript
{
  access_token: string,        // JWT access token (15 min)
  refresh_token: string        // UUID refresh token (7 days)
}
```

## Security Architecture

### Token Security
1. **Access Token**: Short-lived (15 min), used for API authentication
2. **Refresh Token**: Long-lived (7 days), used to get new access tokens
3. **Automatic Refresh**: Client automatically refreshes before showing errors
4. **Token Revocation**: Backend invalidates refresh tokens on logout

### Request Flow Security
1. All API requests include `Authorization: Bearer <token>` header
2. 401 responses trigger automatic token refresh
3. Failed refresh → clear tokens → redirect to login
4. CORS protection (must be configured on backend)

### Client-Side Protection
1. Protected routes redirect to login if no token
2. Public routes (login/register) redirect to dashboard if authenticated
3. Form validation before API calls
4. Error messages don't expose sensitive info

## Performance Considerations

### Optimization Strategies
1. **Token Storage**: localStorage for quick access
2. **State Management**: React Context for minimal re-renders
3. **Request Queueing**: Multiple requests wait for single refresh
4. **Client-Side Validation**: Reduce unnecessary API calls
5. **Auto-redirect**: Immediate navigation on auth state change

### Future Optimizations
1. **SWR/React Query**: Cache user profile data
2. **Lazy Loading**: Code split components
3. **Service Worker**: Offline support
4. **CDN**: Static asset delivery
5. **Image Optimization**: Next.js Image component

## Error Handling Architecture

### Error Flow
```
API Error
    │
    ▼
API Client catches
    │
    ▼
Check error type
    │
    ├─ 401 → Token refresh flow
    │
    ├─ 4xx → Return error to caller
    │
    └─ 5xx → Network error
        │
        ▼
Service Layer
    │
    │ throws error
    ▼
Context Layer
    │
    │ sets error state
    ▼
Component Layer
    │
    │ displays error to user
    ▼
User sees error message
```

## Extension Points

### Adding New Features

1. **New API Endpoint**:
   - Add type in `lib/types/api.ts`
   - Add service method in `lib/services/`
   - Use in components via service

2. **New Protected Page**:
   - Create page in `app/`
   - Use `useAuth()` hook
   - Check `user` state
   - Redirect if not authenticated

3. **New Public Page**:
   - Create page in `app/`
   - No auth required

4. **New Context**:
   - Create in `lib/contexts/`
   - Add to `app/layout.tsx`
   - Use via custom hook

## Testing Strategy

### Unit Tests (Future)
- API client request/response handling
- Token refresh logic
- Service layer methods
- Form validation

### Integration Tests (Future)
- Full auth flow (register → login → dashboard)
- Token refresh during active session
- Logout and state clearing

### E2E Tests (Future)
- User journey from landing to dashboard
- Error handling scenarios
- Cross-browser compatibility

## Deployment Architecture

### Development
```
localhost:3000 (Frontend) → localhost:8080 (Backend)
```

### Production
```
yourdomain.com → Vercel/Netlify (Frontend)
                      ↓
              api.yourdomain.com (Backend)
```

## Summary

This architecture provides:
- ✅ Clean separation of concerns
- ✅ Type safety throughout
- ✅ Scalable structure
- ✅ Easy to test
- ✅ Easy to extend
- ✅ Production-ready
