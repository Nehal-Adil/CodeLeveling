# LeetCode Clone - Integration & Deployment Guide 🚀

## Full-Stack Integration

### Phase 1: API Integration Setup

**Backend API Base URL Configuration**
- Development: `http://localhost:5000/api`
- Production: `https://api.yourplatform.com/api`

**Frontend API Service Setup**
- Create axios instance with base URL
- Configure request interceptors
- Configure response interceptors
- Handle token refresh automatically

**API Endpoint Organization**
```
/api/auth/*          - Authentication endpoints
/api/problems/*      - Problem management
/api/submissions/*   - Submission handling
/api/playlists/*     - Playlist management
/api/execute/*       - Code execution
/api/users/*         - User profiles
/api/admin/*         - Admin operations
```

### Phase 2: Authentication Flow Integration

**Login Flow**
1. User submits credentials from frontend
2. Frontend calls POST /api/auth/login
3. Backend validates credentials
4. Backend returns JWT access & refresh tokens
5. Frontend stores tokens in authStore
6. Frontend redirects to dashboard
7. Subsequent requests include token in header

**Token Refresh Flow**
1. Access token expires (detected by 401 response)
2. Axios interceptor catches error
3. Calls POST /api/auth/refresh with refresh token
4. Gets new access token
5. Retries original request
6. If refresh fails, logout user

**Protected Routes**
- Frontend checks authStore before rendering
- Backend validates JWT on each request
- Admin routes check role in addition to auth

### Phase 3: Problem Browsing Integration

**Problem List Flow**
1. User visits /problems page
2. Frontend fetches GET /api/problems with filters
3. Backend queries database with filters/pagination
4. Returns problem list
5. Frontend displays in ProblemCard components
6. User clicks on problem → navigate to detail page

**Problem Detail Flow**
1. Frontend fetches GET /api/problems/:slug
2. Backend returns problem with test cases
3. Frontend displays description on left
4. Frontend loads code editor on right
5. Loads initial code template based on selected language

### Phase 4: Code Execution Integration

**Run Code Flow**
1. User writes code and clicks "Run"
2. Frontend shows loading state
3. Calls POST /api/execute/run with:
   - code
   - language
   - custom input (optional)
4. Backend forwards to Judge0 API
5. Judge0 executes code and returns result
6. Backend formats response
7. Frontend displays output in console panel

**Submit Code Flow**
1. User clicks "Submit"
2. Frontend shows loading modal
3. Calls POST /api/submissions with:
   - problemId
   - code
   - language
4. Backend fetches all test cases
5. Backend runs code against each test case via Judge0
6. Backend aggregates results
7. Backend saves submission to database
8. Backend updates user/problem statistics
9. Returns results to frontend
10. Frontend shows results modal with:
    - Status (Accepted/Wrong Answer/etc)
    - Tests passed/total
    - Runtime & memory
    - Error details if any

### Phase 5: User Profile Integration

**Profile Data Flow**
1. User visits profile page
2. Frontend fetches GET /api/users/:username/profile
3. Backend returns user data with stats
4. Frontend displays:
   - User info
   - Solved problems count
   - Acceptance rate
   - Recent submissions
5. Frontend fetches GET /api/users/:username/activity
6. Backend returns submission history grouped by date
7. Frontend renders activity heatmap

**Dashboard Integration**
1. Fetch GET /api/dashboard/student
2. Backend aggregates:
   - Total enrollments
   - Problems by difficulty
   - Recent activity
   - Streak information
3. Frontend displays cards and charts

### Phase 6: Playlist Integration

**Create Playlist Flow**
1. User clicks "Create Playlist"
2. Opens modal with form
3. Submits POST /api/playlists
4. Backend creates playlist
5. Redirects to playlist detail page

**Add Problem to Playlist Flow**
1. User clicks "Add to Playlist" on problem page
2. Opens modal showing user's playlists
3. User selects playlist(s)
4. Calls POST /api/playlists/:slug/problems
5. Backend adds problem to playlist
6. Shows success toast

---

## Error Handling Strategy

### Backend Error Responses
**Standard Error Format:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [...], // validation errors
  "statusCode": 400
}
```

### Frontend Error Handling

**API Error Interceptor**
- Catch all API errors
- Parse error message
- Show toast notification
- Log errors in console (dev mode)
- Special handling for 401 (refresh token)
- Special handling for 403 (redirect to home)
- Special handling for 500 (show error page)

**Component-Level Errors**
- Try-catch in async functions
- Loading states during API calls
- Error states with retry buttons
- Fallback UI for errors

---

## State Management Strategy

### Zustand Store Organization

**authStore**
- Current user
- Tokens
- Login/logout/register actions

**problemStore**
- Problem list
- Current problem
- Filters
- Fetch actions

**submissionStore**
- User submissions
- Current submission
- Submit action

**playlistStore**
- User playlists
- Current playlist
- CRUD actions

**uiStore** (optional)
- Theme (light/dark)
- Sidebar state
- Modal states

### Data Caching Strategy
- Cache problem list for 5 minutes
- Cache individual problem for 10 minutes
- Always fetch fresh submission results
- Cache user profile for 1 minute

---

## Performance Optimization

### Backend Optimizations

**Database**
- Add indexes on frequently queried fields
- Use Prisma's select to fetch only needed fields
- Implement pagination on all list endpoints
- Use database connection pooling

**Caching** (Optional - Redis)
- Cache problem list
- Cache user stats
- Cache leaderboard
- Set appropriate TTL

**Rate Limiting**
- General: 100 requests per 15 minutes
- Code execution: 10 requests per minute per user
- Authentication: 5 attempts per 15 minutes

### Frontend Optimizations

**Code Splitting**
- Lazy load code editor component
- Lazy load chart components
- Lazy load admin panel
- Split routes with React.lazy

**Image Optimization**
- Compress avatars/logos
- Use WebP format
- Lazy load images
- Implement blur placeholder

**Bundle Optimization**
- Tree-shake unused code
- Minimize bundle size
- Code splitting by route
- Use production build

---

## Testing Strategy

### Backend Testing

**Unit Tests**
- Test authentication logic
- Test Judge0 service
- Test utility functions
- Mock external APIs

**Integration Tests**
- Test API endpoints
- Test with test database
- Test authentication flow
- Test submission flow

**Test Coverage Goals**
- Critical paths: 90%+
- Controllers: 80%+
- Services: 85%+

### Frontend Testing

**Component Tests**
- Test form submissions
- Test user interactions
- Test error states
- Mock API calls

**E2E Tests** (Optional)
- Login and navigate
- Browse problems
- Submit code
- View profile

---

## Deployment Guide

### Backend Deployment

**Prepare for Production**
1. Set NODE_ENV=production
2. Configure production database URL
3. Set secure JWT secrets
4. Configure CORS for production domain
5. Enable rate limiting
6. Set up logging

**Platform Options**
- **Railway**: Easy deployment, good for MVP
- **Render**: Free tier available
- **Heroku**: Reliable but paid
- **AWS/DigitalOcean**: More control, requires setup

**Deployment Steps (Railway Example)**
1. Connect GitHub repository
2. Configure environment variables
3. Set build command: `npm install && npx prisma generate`
4. Set start command: `npm start`
5. Deploy and get public URL

**Database Setup**
- Use Neon DB (serverless Postgres)
- Or Railway's Postgres addon
- Run migrations: `npx prisma migrate deploy`
- Seed initial data

**Post-Deployment**
- Test all API endpoints
- Check database connection
- Verify Judge0 integration
- Test authentication flow
- Monitor error logs

### Frontend Deployment

**Build Configuration**
1. Update API base URL to production
2. Configure environment variables
3. Build: `npm run build`
4. Test build locally: `npm run preview`

**Platform Options**
- **Vercel**: Best for React apps, auto-deploy
- **Netlify**: Similar to Vercel
- **Cloudflare Pages**: Fast global CDN
- **AWS S3 + CloudFront**: More control

**Deployment Steps (Vercel Example)**
1. Connect GitHub repository
2. Configure build settings:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add environment variables
4. Deploy and get public URL
5. Configure custom domain (optional)

**Post-Deployment**
- Test all pages
- Verify API integration
- Check responsive design
- Test on multiple browsers
- Monitor performance

---

## Environment Variables

### Backend (.env)
```
NODE_ENV=production
PORT=5000
DATABASE_URL=your_neon_db_url
JWT_SECRET=your_secure_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d
JUDGE0_HOST=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your_rapidapi_key
CORS_ORIGIN=https://yourdomain.com
```

### Frontend (.env)
```
VITE_API_URL=https://api.yourdomain.com/api
VITE_APP_NAME=CodePlatform
```

---

## Monitoring & Maintenance

### Error Tracking
- Set up Sentry for both frontend and backend
- Configure error alerting
- Monitor error rates
- Track user feedback

### Performance Monitoring
- Monitor API response times
- Track Judge0 execution times
- Monitor database query performance
- Set up uptime monitoring

### Analytics
- Track user engagement
- Monitor popular problems
- Track submission success rates
- Measure page load times

### Regular Maintenance
- Update dependencies monthly
- Review and optimize database queries
- Clean up old submissions (optional)
- Backup database regularly
- Monitor disk space usage

---

## Security Checklist

### Backend Security
- [x] Use HTTPS in production
- [x] Validate all inputs
- [x] Use parameterized queries (Prisma handles)
- [x] Hash passwords with bcrypt
- [x] Use httpOnly cookies for tokens
- [x] Implement rate limiting
- [x] Configure CORS properly
- [x] Use helmet for security headers
- [x] Sanitize user inputs
- [x] Log security events

### Frontend Security
- [x] Sanitize user-generated content
- [x] Implement Content Security Policy
- [x] Store tokens securely
- [x] Validate all user inputs
- [x] Use HTTPS only
- [x] Implement CSRF protection
- [x] Avoid XSS vulnerabilities

---

## Launch Checklist

### Pre-Launch
- [ ] All features tested
- [ ] Security audit completed
- [ ] Performance optimized
- [ ] Error handling implemented
- [ ] Responsive design verified
- [ ] Cross-browser testing done
- [ ] Documentation complete
- [ ] Privacy policy added
- [ ] Terms of service added
- [ ] Contact/support page added

### Launch Day
- [ ] Deploy backend to production
- [ ] Deploy frontend to production
- [ ] Configure custom domain
- [ ] Set up SSL certificates
- [ ] Enable monitoring
- [ ] Test production environment
- [ ] Seed initial data
- [ ] Announce launch

### Post-Launch
- [ ] Monitor for errors
- [ ] Collect user feedback
- [ ] Fix critical bugs
- [ ] Plan feature iterations
- [ ] Optimize based on usage patterns

---

## Troubleshooting Common Issues

### CORS Errors
- Verify backend CORS origin matches frontend URL
- Check for trailing slashes
- Ensure credentials are included in requests

### JWT Token Issues
- Verify token expiry times
- Check token refresh logic
- Ensure token is sent in correct header format

### Judge0 Integration Issues
- Verify API key is correct
- Check rate limits
- Handle timeout scenarios
- Test with simple code first

### Database Connection Issues
- Verify DATABASE_URL is correct
- Check for connection pool limits
- Ensure migrations are run
- Test database connectivity

### Build/Deployment Issues
- Clear node_modules and reinstall
- Check Node.js version compatibility
- Verify environment variables
- Review build logs for errors

---

## Scaling Considerations (Future)

### When to Scale
- Response times > 2 seconds
- Database queries slow
- High error rates
- Running out of resources

### Horizontal Scaling
- Add more backend servers
- Use load balancer
- Share session across servers
- Use Redis for shared cache

### Database Scaling
- Add read replicas
- Implement caching layer
- Optimize queries
- Consider database sharding

### CDN for Assets
- Use CDN for static files
- Cache API responses at edge
- Optimize image delivery

---

## Cost Estimation (Monthly)

### MVP Costs
- Neon DB (Free tier): $0
- Railway/Render: $5-20
- Vercel (Free tier): $0
- Judge0 (RapidAPI): $0-50 depending on usage
- Domain: $10-15/year
- **Total**: ~$5-70/month

### Production Costs (1000+ users)
- Database: $20-50
- Backend hosting: $20-100
- CDN: $10-30
- Judge0 API: $50-200
- Monitoring tools: $0-50
- **Total**: ~$100-430/month

---

## Next Steps After MVP

1. Gather user feedback
2. Implement contest feature
3. Add discussion forums
4. Implement badges/achievements
5. Add collaborative coding
6. Mobile app development
7. API for third-party integrations
8. Premium subscription tier