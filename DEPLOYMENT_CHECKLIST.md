# Production Deployment Checklist

Use this checklist before deploying Upsync Frontend to production.

## Pre-Deployment Checklist

### Security

- [ ] **Move refresh tokens to httpOnly cookies**
  - Update backend to set cookies instead of sending tokens in response
  - Update frontend to remove refresh_token from localStorage
  - Prevents XSS attacks from stealing refresh tokens

- [ ] **Enable HTTPS only**
  - Configure SSL certificates
  - Force HTTPS redirects
  - Update CORS to accept only HTTPS origins

- [ ] **Add CSRF protection**
  - Implement CSRF token generation on backend
  - Add CSRF token to all state-changing requests
  - Validate CSRF tokens on backend

- [ ] **Update CORS configuration**
  - Replace `http://localhost:3000` with production domain
  - Remove wildcard origins
  - Enable credentials only for trusted origins

- [ ] **Add security headers**
  ```typescript
  // In next.config.ts
  headers: [
    {
      key: 'X-Content-Type-Options',
      value: 'nosniff'
    },
    {
      key: 'X-Frame-Options',
      value: 'DENY'
    },
    {
      key: 'X-XSS-Protection',
      value: '1; mode=block'
    }
  ]
  ```

- [ ] **Implement rate limiting**
  - Add rate limiting on backend API
  - Protect login/register endpoints
  - Consider Vercel Edge rate limiting

- [ ] **Review error messages**
  - Ensure no sensitive info in error messages
  - Generic messages for authentication failures
  - Log detailed errors server-side only

- [ ] **Add Content Security Policy**
  - Define allowed sources for scripts, styles, images
  - Prevent inline script execution
  - Whitelist trusted CDNs only

### Environment Configuration

- [ ] **Set production environment variables**
  ```bash
  NEXT_PUBLIC_API_URL=https://api.yourdomain.com
  ```

- [ ] **Remove development configs**
  - No localhost URLs
  - No debug flags
  - No development API keys

- [ ] **Configure backend URL**
  - Point to production backend
  - Verify SSL certificate
  - Test connectivity

### Code Quality

- [ ] **Run full build**
  ```bash
  npm run build
  ```

- [ ] **Fix all TypeScript errors**
  ```bash
  npm run type-check
  ```

- [ ] **Run linter**
  ```bash
  npm run lint
  ```

- [ ] **Remove console.log statements**
  - Search codebase for console.log
  - Remove or replace with proper logging

- [ ] **Review TODO comments**
  - Address all critical TODOs
  - Document or remove non-critical ones

### Performance

- [ ] **Optimize images**
  - Use Next.js Image component
  - Compress images
  - Use appropriate formats (WebP)

- [ ] **Enable compression**
  - Gzip/Brotli compression
  - Minify CSS/JS (Next.js does this automatically)

- [ ] **Add caching strategy**
  - Configure cache headers
  - Use CDN for static assets
  - Consider SWR or React Query

- [ ] **Code splitting**
  - Lazy load heavy components
  - Dynamic imports for routes
  - Tree shaking enabled

- [ ] **Analyze bundle size**
  ```bash
  npm run build
  # Check .next/analyze for bundle report
  ```

### Monitoring & Analytics

- [ ] **Set up error tracking**
  - Integrate Sentry or similar
  - Track JavaScript errors
  - Monitor API failures

- [ ] **Add analytics**
  - Google Analytics or Plausible
  - Track user flows
  - Monitor conversion rates

- [ ] **Set up logging**
  - Structured logging
  - Error logs
  - Performance metrics

- [ ] **Configure alerts**
  - High error rates
  - API downtime
  - Slow response times

### Testing

- [ ] **Test authentication flow**
  - Register new account
  - Login with credentials
  - Access dashboard
  - Logout

- [ ] **Test token refresh**
  - Wait for token to expire
  - Verify automatic refresh
  - Test refresh failure handling

- [ ] **Test error scenarios**
  - Wrong password
  - Network error
  - Backend down
  - Invalid token

- [ ] **Cross-browser testing**
  - Chrome
  - Firefox
  - Safari
  - Edge

- [ ] **Mobile testing**
  - iOS Safari
  - Android Chrome
  - Responsive design
  - Touch interactions

- [ ] **Accessibility testing**
  - Screen reader compatibility
  - Keyboard navigation
  - ARIA labels
  - Color contrast

### Deployment Platform Setup

#### Vercel (Recommended for Next.js)

- [ ] **Create Vercel project**
  ```bash
  npm install -g vercel
  vercel
  ```

- [ ] **Configure environment variables in Vercel**
  - Add NEXT_PUBLIC_API_URL
  - Add any secrets

- [ ] **Set up custom domain**
  - Configure DNS
  - Add domain in Vercel
  - Enable SSL

- [ ] **Configure build settings**
  - Build command: `npm run build`
  - Output directory: `.next`
  - Install command: `npm install`

- [ ] **Enable deployment protection**
  - Password protect preview deployments
  - Enable Vercel Authentication if needed

#### Alternative: Netlify

- [ ] **Create Netlify project**
  ```bash
  npm install -g netlify-cli
  netlify deploy
  ```

- [ ] **Configure build settings**
  - Build command: `npm run build`
  - Publish directory: `.next`

- [ ] **Set environment variables**
  - Add in Netlify dashboard

#### Alternative: Docker + Custom Server

- [ ] **Create Dockerfile**
  ```dockerfile
  FROM node:20-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm install --production
  COPY . .
  RUN npm run build
  EXPOSE 3000
  CMD ["npm", "start"]
  ```

- [ ] **Test Docker build locally**
  ```bash
  docker build -t upsync-frontend .
  docker run -p 3000:3000 upsync-frontend
  ```

### Database & Backend

- [ ] **Verify backend is production-ready**
  - Database migrations run
  - Proper error handling
  - Rate limiting enabled
  - CORS configured for production domain

- [ ] **Test backend endpoints**
  - All endpoints returning correct data
  - Authentication working
  - Token refresh working

- [ ] **Configure database**
  - Production database setup
  - Backups configured
  - Connection pooling

### Documentation

- [ ] **Update README with production URLs**

- [ ] **Document deployment process**

- [ ] **Create runbook for common issues**

- [ ] **Document environment variables**

### Legal & Compliance

- [ ] **Add privacy policy**
  - Data collection disclosure
  - Cookie usage
  - Third-party services

- [ ] **Add terms of service**

- [ ] **GDPR compliance** (if applicable)
  - User data export
  - Account deletion
  - Cookie consent

- [ ] **Add cookie consent banner** (if needed)

### Post-Deployment

- [ ] **Smoke test production**
  - Register test account
  - Login and access dashboard
  - Test all features
  - Delete test account

- [ ] **Monitor initial traffic**
  - Check error rates
  - Monitor performance
  - Watch for unusual patterns

- [ ] **Set up backups**
  - Database backups
  - Configuration backups

- [ ] **Document rollback procedure**
  - How to revert deployment
  - Emergency contacts
  - Backup access

## Production Environment Variables

Create `.env.production` or set in deployment platform:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.yourdomain.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Error Tracking (optional)
NEXT_PUBLIC_SENTRY_DSN=https://...

# Feature Flags (optional)
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

## Deployment Commands

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy to preview
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Manual Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

## Performance Targets

- [ ] **First Contentful Paint**: < 1.8s
- [ ] **Time to Interactive**: < 3.8s
- [ ] **Lighthouse Score**: > 90
- [ ] **Bundle Size**: < 200KB (main)

## Post-Launch Monitoring

### Week 1
- [ ] Daily error rate checks
- [ ] Performance monitoring
- [ ] User feedback review
- [ ] Security scan

### Week 2-4
- [ ] Weekly analytics review
- [ ] Performance optimization
- [ ] Bug fixes
- [ ] Feature requests prioritization

### Ongoing
- [ ] Monthly security updates
- [ ] Dependency updates
- [ ] Performance audits
- [ ] User feedback implementation

## Emergency Procedures

### If site is down:
1. Check deployment status in Vercel/Netlify
2. Verify backend is running
3. Check DNS configuration
4. Review error logs
5. Rollback if necessary

### If authentication broken:
1. Check backend API status
2. Verify CORS configuration
3. Check token endpoints
4. Review recent code changes
5. Rollback authentication code

### If performance degraded:
1. Check backend response times
2. Review error logs
3. Check CDN status
4. Analyze bundle size
5. Enable performance monitoring

## Security Incident Response

1. **Identify**: Determine scope and severity
2. **Contain**: Disable affected features
3. **Notify**: Alert users if data compromised
4. **Fix**: Deploy security patch
5. **Review**: Post-mortem analysis

## Rollback Procedure

### Vercel
```bash
# List deployments
vercel ls

# Promote previous deployment to production
vercel promote [deployment-url]
```

### Manual
```bash
# Revert to previous commit
git revert HEAD
git push

# Or hard reset (dangerous!)
git reset --hard <previous-commit>
git push --force
```

## Success Criteria

- [ ] Site loads in < 2 seconds
- [ ] Error rate < 0.1%
- [ ] 99.9% uptime
- [ ] All features working
- [ ] No security vulnerabilities
- [ ] Positive user feedback

## Next Steps After Deployment

1. Monitor for 24 hours continuously
2. Gather user feedback
3. Fix critical bugs immediately
4. Plan next iteration
5. Update documentation with learnings

---

**Remember**: It's better to delay deployment than to rush and deploy with issues. Test thoroughly!
