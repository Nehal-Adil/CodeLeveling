# LeetCode Clone - Backend Roadmap 💻

## Tech Stack
- **Runtime:** Node.js + Express.js
- **Database:** PostgreSQL (Neon DB)
- **ORM:** Prisma
- **Code Execution:** Judge0 API
- **Authentication:** JWT

---

## Phase 0: Project Setup & Configuration

### Initialize Project
- Create backend directory and initialize npm
- Install core dependencies: express, dotenv, cors, helmet, morgan
- Install Prisma and database dependencies: @prisma/client, prisma
- Install auth dependencies: bcryptjs, jsonwebtoken, cookie-parser
- Install validation: express-validator
- Install HTTP client for Judge0: axios
- Install dev dependencies: nodemon, eslint, prettier

### Folder Structure
Create organized folder structure:
- `/src/config` - Database, Judge0, constants configuration
- `/src/controllers` - Business logic for each API module
- `/src/routes` - Route definitions
- `/src/middleware` - Authentication, authorization, validation, error handling
- `/src/services` - Judge0 service, cache service
- `/src/utils` - Helper functions, async handlers
- `/src/validators` - Input validation schemas
- `/prisma` - Prisma schema and migrations

### Environment Setup
Configure `.env` with:
- Database URL (Neon DB connection string)
- JWT secrets (access & refresh tokens)
- Judge0 API credentials
- Rate limiting configs
- CORS origin

---

## Phase 1: Database Design with Prisma

### Initialize Prisma
- Run `npx prisma init`
- Configure datasource to use PostgreSQL
- Set up Prisma Client generator

### Core Models to Design

**1. User Model**
- Basic fields: id, email, username, password, name, avatar, bio
- Role enum: USER, ADMIN
- Statistics: problemsSolved, easyCount, mediumCount, hardCount, totalSubmissions, acceptanceRate, ranking
- Social links: github, linkedin, website
- Auth tokens: refreshToken, verificationToken, resetToken
- Timestamps: createdAt, updatedAt
- Relations: submissions, solvedProblems, playlists

**2. Problem Model**
- Basic: id, title, slug, description
- Difficulty enum: EASY, MEDIUM, HARD
- Status enum: DRAFT, PUBLISHED, ARCHIVED
- Details: constraints, inputFormat, outputFormat
- Code templates as JSON for multiple languages
- Solution & editorial content
- Test case relations
- Tag, company, topic relations (many-to-many)
- Statistics: acceptanceRate, totalSubmissions, totalAccepted, likes, dislikes
- Limits: timeLimit, memoryLimit

**3. TestCase Model**
- Belongs to Problem
- Fields: input, output, explanation, isHidden, order
- Used for running submissions

**4. Submission Model**
- Relations: user, problem
- Code and language
- Status enum: ACCEPTED, WRONG_ANSWER, TIME_LIMIT_EXCEEDED, MEMORY_LIMIT_EXCEEDED, RUNTIME_ERROR, COMPILATION_ERROR, PENDING
- Execution metrics: runtime, memory, testsPassed, totalTests
- Judge0 details: token, errorMessage, output
- Visibility: isPublic

**5. UserProblem Model**
- Junction table tracking user's problem attempts
- Fields: isSolved, attempts, solvedAt
- Unique constraint on (userId, problemId)

**6. Playlist Model**
- User-created problem lists
- Fields: title, description, slug, isPublic
- Relation to PlaylistItem

**7. PlaylistItem Model**
- Junction table: playlist, problem, user
- Fields: order, notes

**8. Tag, Company, Topic Models**
- Simple models with name, slug
- Many-to-many with Problem

### Indexing Strategy
Add indexes on:
- User: email, username
- Problem: slug, difficulty, status
- Submission: userId, problemId, status, createdAt
- All slug fields for efficient lookups

### Run Migrations
- Create initial migration with `npx prisma migrate dev`
- Generate Prisma Client
- Create seed file for initial data

---

## Phase 2: Authentication System

### Design auth.controller.js

**Register Controller**
- Validate email, username, password
- Check for existing users
- Hash password with bcrypt
- Create user in database
- Generate verification token (optional)
- Return JWT access & refresh tokens

**Login Controller**
- Validate credentials
- Find user by email/username
- Compare password hash
- Generate JWT tokens
- Store refresh token in database
- Set httpOnly cookies
- Return user data & tokens

**Logout Controller**
- Clear refresh token from database
- Clear cookies
- Return success message

**Refresh Token Controller**
- Verify refresh token from cookie/header
- Check if token exists in database
- Generate new access token
- Optionally rotate refresh token
- Return new tokens

**Get Current User Controller**
- Extract user from JWT (via middleware)
- Fetch user details with stats
- Return user profile

**Update Profile Controller**
- Validate input fields
- Update allowed fields only
- Handle avatar upload (if implemented)
- Return updated user

**Forgot Password Controller**
- Validate email
- Generate reset token
- Store token with expiry in database
- Send reset email (optional for MVP)
- Return success message

**Reset Password Controller**
- Validate token and new password
- Check token expiry
- Hash new password
- Update user and clear reset token
- Return success message

### Design Middleware

**authenticate.js**
- Extract JWT from cookie or Authorization header
- Verify token signature
- Decode payload to get userId
- Fetch user from database
- Attach user to req.user
- Call next() or return 401

**authorize.js**
- Higher-order function accepting roles array
- Check if req.user.role is in allowed roles
- Return 403 if not authorized
- Call next() if authorized

**validate.js**
- Generic middleware to run express-validator
- Check validation results
- Return 400 with errors if validation fails
- Call next() if valid

### Design auth.routes.js
- POST /register
- POST /login
- POST /logout (protected)
- POST /refresh
- GET /me (protected)
- PUT /profile (protected)
- POST /forgot-password
- POST /reset-password/:token

---

## Phase 3: Problem Management

### Design problem.controller.js

**Get All Problems Controller**
- Accept query params: page, limit, difficulty, tags, companies, topics, search
- Build Prisma query with filters
- Include pagination
- Select only necessary fields (exclude solution for non-admin)
- Return problems array with metadata (total, pages)

**Get Single Problem Controller**
- Find by slug
- Check if published (unless admin)
- Include test cases (only non-hidden for users)
- Include tags, companies, topics
- Include code templates
- Exclude solution unless user has solved it
- Return problem details

**Create Problem Controller (Admin)**
- Validate all required fields
- Generate unique slug from title
- Create problem with nested test cases
- Connect tags, companies, topics (create if needed)
- Return created problem

**Update Problem Controller (Admin)**
- Find problem by slug
- Validate update fields
- Update problem and relations
- Handle test cases separately if needed
- Return updated problem

**Delete Problem Controller (Admin)**
- Find problem by slug
- Check for existing submissions (optional warning)
- Delete problem (cascade deletes test cases)
- Return success message

**Publish/Unpublish Controller (Admin)**
- Toggle status between DRAFT and PUBLISHED
- Update timestamp
- Return updated status

**Test Case Management Controllers (Admin)**
- Add test case to problem
- Update test case
- Delete test case
- Reorder test cases

### Design problem.routes.js

**Public Routes**
- GET /problems - List all published problems
- GET /problems/:slug - Get problem details

**Protected Routes**
- GET /problems/:slug/submissions - User's submissions for problem

**Admin Routes**
- POST /problems - Create problem
- PUT /problems/:slug - Update problem
- DELETE /problems/:slug - Delete problem
- PATCH /problems/:slug/publish - Toggle publish status
- POST /problems/:slug/test-cases - Add test case
- PUT /problems/:slug/test-cases/:id - Update test case
- DELETE /problems/:slug/test-cases/:id - Delete test case

### Design Validators

**problemValidator.js**
- Create validation rules for each field
- Title: required, 5-200 chars
- Description: required, min 20 chars
- Difficulty: enum validation
- Code templates: object validation
- Test cases: array validation with input/output
- Tags, companies: array of strings

---

## Phase 4: Code Execution with Judge0

### Design judge0.service.js

**Initialize Service**
- Store Judge0 API credentials from env
- Configure base URL for Judge0 API
- Set up axios instance with headers

**Language ID Mapping**
- Create map of language names to Judge0 language IDs
- E.g., JavaScript: 63, Python: 71, C++: 54, Java: 62

**Create Submission Method**
- Accept: code, languageId, stdin, expectedOutput (optional)
- Set CPU and memory limits
- Call Judge0 API to create submission
- Return submission token

**Get Submission Result Method**
- Accept submission token
- Poll Judge0 API for result
- Parse status, runtime, memory, output
- Return execution result

**Run Test Cases Method**
- Accept code, language, array of test cases
- Loop through test cases
- Create submission for each test case
- Collect results
- Return summary: passed/failed, details

**Helper Methods**
- Map Judge0 status codes to readable statuses
- Handle errors and timeouts
- Format output for display

### Design execution.controller.js

**Run Code Controller**
- Accept code, language, custom input
- Validate inputs
- Get language ID from mapping
- Call Judge0 service to execute
- Return output, status, runtime, memory
- Used for "Run" button in IDE

**Submit Code Controller (handled in submission)
- This will be in submission controller
- Runs against all test cases

### Design execution.routes.js
- POST /execute/run - Run code with custom input (protected)

---

## Phase 5: Submission System

### Design submission.controller.js

**Submit Solution Controller**
- Validate code, language, problemId
- Fetch problem with test cases
- Run code against all test cases using Judge0
- Calculate results: tests passed, runtime, memory
- Determine submission status
- Create submission record in database
- Update UserProblem record (attempts, isSolved)
- Update user stats if solved for first time
- Update problem stats
- Return submission result

**Get User Submissions Controller**
- Fetch submissions for current user
- Filter by problemId, status, language
- Paginate results
- Include problem details
- Return submissions list

**Get Single Submission Controller**
- Fetch submission by ID
- Check ownership (user or admin)
- Include problem details
- Return full submission details

**Get Problem Submissions Controller**
- Fetch user's submissions for specific problem
- Order by createdAt desc
- Return submissions with status

**Get All Submissions Controller (Admin)**
- Fetch all submissions across platform
- Apply filters: user, problem, status
- Paginate
- Return submissions with user/problem details

### Design submission.routes.js
- POST /submissions - Submit solution (protected)
- GET /submissions/me - User's all submissions (protected)
- GET /submissions/:id - Single submission (protected)
- GET /submissions/problem/:problemId - Problem submissions (protected)
- GET /submissions - All submissions (admin)

### Submission Flow Logic
1. Receive code submission
2. Validate and sanitize input
3. Fetch problem and test cases
4. Run visible test cases first
5. If passed, run hidden test cases
6. Aggregate results
7. Save submission with status
8. Update user/problem stats if first solve
9. Return detailed result

---

## Phase 6: Playlist System

### Design playlist.controller.js

**Create Playlist Controller**
- Validate title, description
- Generate unique slug
- Set userId to current user
- Create playlist
- Return created playlist

**Get All Playlists Controller**
- Fetch public playlists or user's playlists
- Include problem count
- Filter by userId if specified
- Paginate results
- Return playlists

**Get Single Playlist Controller**
- Find by slug
- Check if public or owned by user
- Include all playlist items with problem details
- Order by item order
- Return playlist with problems

**Update Playlist Controller**
- Check ownership
- Validate fields
- Update playlist
- Return updated playlist

**Delete Playlist Controller**
- Check ownership
- Delete playlist (cascade playlist items)
- Return success message

**Add Problem to Playlist Controller**
- Check playlist ownership
- Check if problem already in playlist
- Find highest order number
- Create playlist item
- Return updated playlist

**Remove Problem from Playlist Controller**
- Check ownership
- Find and delete playlist item
- Return success message

**Reorder Playlist Items Controller**
- Check ownership
- Accept array of {itemId, newOrder}
- Update order for all items
- Return success message

**Add Notes to Problem Controller**
- Check ownership
- Update notes field in playlist item
- Return updated item

### Design playlist.routes.js
- POST /playlists - Create playlist (protected)
- GET /playlists - Get all playlists (public/user)
- GET /playlists/:slug - Get single playlist
- PUT /playlists/:slug - Update playlist (protected)
- DELETE /playlists/:slug - Delete playlist (protected)
- POST /playlists/:slug/problems - Add problem (protected)
- DELETE /playlists/:slug/problems/:problemId - Remove problem (protected)
- PATCH /playlists/:slug/reorder - Reorder items (protected)
- PUT /playlists/:slug/problems/:problemId/notes - Update notes (protected)

---

## Phase 7: User Statistics & Dashboard

### Design Additional Controller Methods

**Get User Stats Controller**
- Fetch user with all stats
- Calculate acceptance rate
- Get recent submissions
- Get problem distribution by difficulty
- Get streak information
- Return comprehensive stats

**Get User Activity Controller**
- Fetch recent submissions with dates
- Group by date for heatmap
- Return activity calendar data

**Get User Profile Controller**
- Fetch public profile by username
- Include stats, badges
- Include recent solved problems
- Exclude sensitive information
- Return profile data

**Get Leaderboard Controller**
- Fetch users ordered by ranking/problems solved
- Paginate results
- Include minimal user info
- Return leaderboard

### Design User Routes
- GET /users/:username/profile - Public profile
- GET /users/:username/stats - User statistics
- GET /users/:username/activity - Activity calendar
- GET /users/leaderboard - Global leaderboard

---

## Phase 8: Additional Features

### Search & Filter

**Problem Search Controller**
- Implement full-text search on title/description
- Combine with existing filters
- Use Prisma search capabilities or implement custom
- Return matching problems

**Autocomplete Controller**
- Quick search for problem titles
- Limit to 10 results
- Return minimal data (id, title, slug)

### Problem Discussion (Optional for later)

**Discussion Model**
- Design schema: problemId, userId, content, parentId (for replies)
- Add vote count

**Discussion Controllers**
- Create discussion
- Get discussions for problem
- Reply to discussion
- Vote on discussion

### Hints System (Optional)

**Hint Model**
- Design schema: problemId, hintText, order

**Hint Controllers**
- Get hints for problem (unlock one by one)
- Track unlocked hints per user

---

## Phase 9: Middleware & Utilities

### Rate Limiting
- Install express-rate-limit
- Apply to all routes (general limit)
- Stricter limit on code execution endpoints
- Separate limit for authentication routes

### Error Handling

**Create Error Classes**
- AppError base class
- NotFoundError
- ValidationError
- UnauthorizedError
- ForbiddenError

**Global Error Handler Middleware**
- Catch all errors
- Format error response
- Log errors in production
- Send detailed errors in development
- Handle Prisma errors specifically

### Async Handler Utility
- Wrapper function to catch async errors
- Eliminates try-catch in every controller
- Passes errors to error handler

### API Response Utility
- Standard response format
- Success response helper
- Error response helper
- Pagination metadata helper

### Validation Middleware
- Create reusable validation chains
- Common validations: email, password strength, slug format
- Custom validators for business logic

---

## Phase 10: Testing & Documentation

### API Testing
- Install Jest and Supertest
- Write tests for authentication flow
- Test problem CRUD operations
- Test submission flow
- Test edge cases and error scenarios
- Mock Judge0 API calls

### API Documentation
- Install Swagger/OpenAPI tools
- Document all endpoints
- Add request/response examples
- Document authentication requirements
- Add error code documentation

---

## Phase 11: Performance & Security

### Performance Optimization
- Add database indexes on frequently queried fields
- Implement caching for problem list (Redis optional)
- Optimize Prisma queries (select specific fields)
- Paginate all list endpoints
- Add compression middleware

### Security Hardening
- Apply helmet.js for security headers
- Configure CORS properly
- Implement rate limiting
- Sanitize user inputs
- Prevent SQL injection (Prisma handles this)
- Hash passwords with bcrypt (high salt rounds)
- Use httpOnly cookies for tokens
- Implement CSRF protection
- Validate file uploads (if any)
- Add request size limits

### Logging
- Install winston or pino
- Log errors with stack traces
- Log API requests
- Log authentication attempts
- Log code execution attempts
- Separate log levels (dev/prod)

---

## Phase 12: Deployment Preparation

### Environment Configuration
- Separate dev, staging, prod configs
- Validate required environment variables on startup
- Set up proper CORS origins per environment

### Database Migration Strategy
- Test migrations on staging first
- Document migration rollback steps
- Backup database before migrations

### Health Check Endpoint
- GET /health - Return service status
- Check database connection
- Check Judge0 API availability
- Return uptime and version info

### Docker Setup (Optional)
- Create Dockerfile for backend
- Configure docker-compose with Postgres
- Set up development and production configs

---

## MVP Priority Order

**Week 1-2: Foundation**
1. Phase 0: Setup
2. Phase 1: Database design
3. Phase 2: Authentication

**Week 3-4: Core Features**
4. Phase 3: Problem management
5. Phase 4: Judge0 integration
6. Phase 5: Submission system

**Week 5: Extended Features**
7. Phase 6: Playlist system
8. Phase 7: User stats

**Week 6: Polish**
9. Phase 9: Middleware & security
10. Phase 11: Performance & security
11. Phase 12: Deployment prep

---

## Tech Stack Summary

**Core:**
- Node.js + Express.js
- PostgreSQL (Neon DB)
- Prisma ORM
- JWT Authentication
- Judge0 API

**Key Packages:**
- express-validator (input validation)
- bcryptjs (password hashing)
- axios (HTTP client)
- cookie-parser (cookie handling)
- helmet (security)
- cors (CORS handling)
- express-rate-limit (rate limiting)