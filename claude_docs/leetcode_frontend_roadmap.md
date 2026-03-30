# LeetCode Clone - Frontend Roadmap 🎨

## Tech Stack
- **Framework:** React + Vite
- **Styling:** Tailwind CSS + DaisyUI
- **State Management:** Zustand
- **Form Handling:** React Hook Form + Zod
- **Routing:** React Router DOM

---

## Phase 0: Project Setup

### Initialize Project
- Create project with Vite
- Install React Router DOM
- Install and configure Tailwind CSS
- Install DaisyUI plugin
- Install Zustand for state management
- Install React Hook Form and Zod
- Install Axios for API calls
- Install additional libraries: react-hot-toast, lucide-react

### Folder Structure
```
/src
  /components
    /common (Button, Input, Modal, etc.)
    /layout (Header, Footer, Sidebar)
    /problem (ProblemCard, ProblemList, Filters)
    /editor (CodeEditor, TestCases, Output)
    /profile (UserStats, ActivityHeatmap, ProfileCard)
    /playlist (PlaylistCard, PlaylistGrid)
  /pages
    /auth (Login, Register, ForgotPassword)
    /problems (ProblemList, ProblemDetail)
    /playground (CodePlayground)
    /profile (UserProfile, Dashboard)
    /playlists (PlaylistList, PlaylistDetail)
  /hooks (useAuth, useProblem, useSubmission)
  /store (authStore, problemStore, submissionStore)
  /services (api.js, axios config)
  /utils (helpers, formatters)
  /schemas (Zod validation schemas)
  /constants (API endpoints, language configs)
```

### Configure Tailwind & DaisyUI
- Set up tailwind.config.js
- Choose DaisyUI theme
- Configure custom colors if needed
- Set up font family

### Setup Axios Interceptors
- Create axios instance
- Add request interceptor for auth token
- Add response interceptor for error handling
- Handle token refresh logic

---

## Phase 1: Authentication UI

### Design Auth Store (Zustand)
- State: user, token, isAuthenticated, loading
- Actions: login, logout, register, refreshToken
- Persist token in localStorage
- Auto-refresh token logic

### Create Auth Pages

**Login Page**
- Design form with email/username and password
- Use React Hook Form
- Create Zod schema for validation
- Show loading state during login
- Display error messages
- Link to register and forgot password

**Register Page**
- Design form: email, username, password, confirm password
- Use React Hook Form with Zod
- Real-time validation feedback
- Password strength indicator
- Link to login

**Forgot Password Page**
- Simple email input form
- Success message after submission

**Reset Password Page**
- New password and confirm password
- Get token from URL params
- Redirect to login after success

### Create Auth Components
- AuthLayout wrapper
- ProtectedRoute component
- PublicRoute component (redirect if authenticated)

### Toast Notifications
- Set up react-hot-toast
- Create toast utility functions
- Show success/error toasts for auth actions

---

## Phase 2: Layout & Navigation

### Design Header Component
- Logo on left
- Navigation links: Problems, Playlists
- Search bar in center
- User menu on right (if authenticated)
- Login/Register buttons (if not authenticated)
- Mobile responsive hamburger menu

### Design User Dropdown Menu
- Profile link
- Dashboard link
- Settings link
- Logout button

### Design Footer Component
- Links: About, Contact, GitHub
- Copyright information

### Design Sidebar (Optional)
- Collapsible sidebar for filtering
- Used on problems page

### Create Layout Wrapper
- Combine Header, main content area, Footer
- Consistent spacing and styling

---

## Phase 3: Problem List & Filters

### Design Problem Store (Zustand)
- State: problems, filters, loading, pagination
- Actions: fetchProblems, setFilters, changePage
- Cache problems to reduce API calls

### Design Problem List Page
- Grid/List toggle view
- Pagination controls
- Loading skeletons
- Empty state

### Create Problem Card Component
- Show: title, difficulty badge, acceptance rate
- Show tags chips
- Show if user has solved (checkmark icon)
- Difficulty color coding (green/yellow/red)
- Click to navigate to problem detail

### Create Filter Sidebar/Panel
- Difficulty filter (multi-select checkboxes)
- Status filter: All, Solved, Unsolved
- Tag filter (dropdown or multi-select)
- Company filter
- Sort options: Acceptance rate, Difficulty, Latest
- Clear filters button

### Create Search Bar
- Debounced search input
- Search by problem title
- Show search icon

### Implement Pagination
- Show page numbers
- Next/Previous buttons
- Show total problems count

---

## Phase 4: Problem Detail Page

### Design Problem Detail Layout
- Two-column layout (desktop)
- Problem description on left
- Code editor on right
- Responsive: stack on mobile

### Create Problem Description Component
- Show title with difficulty badge
- Show description (support markdown/HTML)
- Show constraints section
- Show input/output format
- Show example test cases with explanations
- Show tags and companies
- Show stats: acceptance rate, submissions

### Create Tabs Component
- Description tab (default)
- Editorial tab (if solved)
- Solutions tab
- Submissions tab

### Create Action Buttons
- Like/Dislike buttons with counts
- Add to playlist button
- Share button

### Create Editorial Component
- Show editorial content if user has solved
- Lock icon if not solved
- Video solution embed (optional)

---

## Phase 5: Code Editor & Playground

### Setup Code Editor
- Install Monaco Editor or CodeMirror
- Support multiple languages: JavaScript, Python, C++, Java
- Syntax highlighting
- Auto-completion
- Line numbers
- Theme toggle (light/dark)

### Create Editor Component
- Language selector dropdown
- Editor container
- Configure editor settings
- Handle code changes

### Create Code Templates
- Load initial code template based on language
- Reset code button
- Auto-save to localStorage (per problem)

### Create Console/Output Panel
- Tabbed interface: Test Cases, Test Result, Output
- Show input/output for each test case
- Show execution time and memory
- Show error messages
- Collapsible panel

### Create Action Bar
- Run button (custom input)
- Submit button
- Reset code button
- Settings dropdown (font size, theme)
- Full screen toggle

### Run Code Flow
- Show loading state on button
- Call execute API with code and custom input
- Display output in console
- Show runtime and memory
- Handle errors gracefully

### Submit Code Flow
- Show loading state
- Call submit API
- Show modal with results
- Display: status, tests passed, runtime, memory
- Update problem status (solved/unsolved)
- Option to view submission details

---

## Phase 6: Submission System

### Design Submission Store (Zustand)
- State: submissions, currentSubmission, loading
- Actions: fetchSubmissions, submitCode

### Create Submissions Tab (on problem page)
- List user's previous submissions for this problem
- Show: status, language, runtime, memory, timestamp
- Click to view full submission details
- Filter by status, language

### Create Submission Detail Modal
- Show full code
- Show test results
- Show execution metrics
- Copy code button
- Option to re-submit

### Create Submission Status Badge
- Color-coded badges for each status
- Icons for status types

---

## Phase 7: User Profile & Dashboard

### Design User Dashboard Page
- Welcome message with user name
- Stats cards: Problems solved, Acceptance rate, Ranking
- Recent submissions list
- Progress by difficulty chart
- Calendar heatmap for activity

### Create Stats Cards Component
- Count of easy/medium/hard solved
- Total submissions
- Acceptance rate with progress bar

### Create Activity Heatmap
- Install react-calendar-heatmap or similar
- Fetch user activity data
- Show contribution-style calendar
- Tooltip showing count on hover

### Create Progress Chart
- Install recharts or similar
- Pie chart for difficulty distribution
- Bar chart for submissions over time

### Create Recent Activity Component
- List of recent submissions
- Problem name, status, timestamp
- Link to problem

### Create Profile Page
- Public profile view by username
- Show user info: name, bio, avatar
- Show stats
- Show solved problems list
- Show created playlists

### Profile Edit Page
- Form to update: name, bio, avatar, social links
- Use React Hook Form + Zod
- Image upload for avatar (optional)
- Save button with loading state

---

## Phase 8: Playlist System

### Design Playlist Store (Zustand)
- State: playlists, currentPlaylist, loading
- Actions: fetchPlaylists, createPlaylist, addProblem

### Create Playlist List Page
- Grid of playlist cards
- Show public and user's playlists
- Filter: My playlists / All playlists
- Create new playlist button

### Create Playlist Card Component
- Show title, description
- Show problem count
- Show creator info
- Show if public/private
- Click to view playlist details

### Create Playlist Detail Page
- Show playlist title and description
- List of problems in order
- Drag-and-drop to reorder (if owner)
- Remove problem button (if owner)
- Add problem button (if owner)
- Problem progress indicators
- Notes section per problem

### Create Playlist Modal
- Create/Edit playlist form
- Title and description inputs
- Public/Private toggle
- Use React Hook Form + Zod

### Add to Playlist Modal
- Show user's playlists
- Checkboxes to select playlists
- Create new playlist option
- Save button

### Playlist Problem Item
- Show problem title, difficulty
- Click to navigate to problem
- Show personal notes (editable)
- Show solved status

---

## Phase 9: Additional Features

### Create Search Page
- Global search for problems
- Show results as cards
- Filter and sort results

### Create Tags Page
- List all tags with problem counts
- Click tag to see problems with that tag

### Create Companies Page
- List all companies with logos
- Click to see problems asked by that company

### Create Leaderboard Page
- Table of top users
- Show rank, username, problems solved
- Pagination

### Create About/Help Pages
- About the platform
- How to use guide
- FAQ section

---

## Phase 10: Responsive Design

### Mobile Optimization
- Hamburger menu for navigation
- Stack editor and description vertically
- Touch-friendly buttons
- Responsive cards and grids
- Mobile-friendly modals

### Tablet Optimization
- Adjust layout for medium screens
- Test all components on tablet view

### Test on Multiple Devices
- Use browser dev tools
- Test on actual devices
- Fix any layout issues

---

## Phase 11: State Management Optimization

### Optimize Zustand Stores
- Split into smaller stores if needed
- Implement selectors for better performance
- Add middleware for persistence
- Add dev tools integration

### Implement React Query (Optional)
- Better alternative for server state
- Automatic caching and refetching
- Loading and error states
- Can replace some Zustand usage

---

## Phase 12: Performance Optimization

### Code Splitting
- Lazy load routes
- Lazy load heavy components (editor, charts)
- Use React.lazy and Suspense

### Memoization
- Use React.memo for expensive components
- Use useMemo for expensive calculations
- Use useCallback for functions passed as props

### Optimize Images
- Use proper image formats
- Lazy load images
- Use placeholder/blur effect

### Debounce & Throttle
- Debounce search input
- Throttle scroll events
- Throttle resize events

---

## Phase 13: Accessibility

### Keyboard Navigation
- All interactive elements focusable
- Proper tab order
- Keyboard shortcuts for editor

### ARIA Labels
- Add aria-labels to icons
- Add aria-describedby for form fields
- Add role attributes where needed

### Color Contrast
- Ensure sufficient contrast ratios
- Test with accessibility tools
- Provide alternatives to color-only information

### Screen Reader Support
- Test with screen reader
- Add proper heading hierarchy
- Add alt text to images

---

## Phase 14: Error Handling & Loading States

### Global Error Boundary
- Create error boundary component
- Catch component errors
- Show fallback UI
- Log errors

### Loading States
- Create loading spinner component
- Skeleton screens for lists
- Button loading states
- Page loading indicators

### Empty States
- No problems found
- No submissions yet
- Empty playlist
- Friendly messages with icons

### Error Messages
- User-friendly error messages
- Retry buttons
- Link to support/help

---

## Phase 15: Testing & Documentation

### Component Testing
- Install React Testing Library
- Write tests for critical components
- Test user interactions
- Test form validations

### E2E Testing (Optional)
- Install Cypress or Playwright
- Test user flows: login, solve problem, submit
- Test edge cases

### Documentation
- Add JSDoc comments
- Create component documentation
- Document store structure
- Create README with setup instructions

---

## Phase 16: Final Polish

### Theme Customization
- Implement dark/light mode toggle
- Store preference in localStorage
- Smooth theme transitions

### Animations
- Add smooth transitions
- Animate modals and dropdowns
- Animate page transitions
- Use framer-motion (optional)

### Micro-interactions
- Hover effects on buttons
- Click feedback
- Success animations
- Loading animations

### PWA Features (Optional)
- Add manifest.json
- Add service worker
- Enable offline functionality
- Add install prompt

---

## MVP Priority Order

**Week 1: Foundation**
1. Phase 0: Setup
2. Phase 1: Authentication UI
3. Phase 2: Layout

**Week 2: Core Features**
4. Phase 3: Problem list
5. Phase 4: Problem detail
6. Phase 5: Code editor

**Week 3: Submissions & Profile**
7. Phase 6: Submission system
8. Phase 7: User profile

**Week 4: Extended Features**
9. Phase 8: Playlist system
10. Phase 9: Additional pages

**Week 5: Polish**
11. Phase 10: Responsive design
12. Phase 14: Error handling
13. Phase 16: Final polish

---

## Key Libraries Summary

**Core:**
- React + Vite
- React Router DOM
- Tailwind CSS + DaisyUI
- Zustand
- React Hook Form + Zod
- Axios

**UI & Utilities:**
- react-hot-toast (notifications)
- lucide-react (icons)
- @monaco-editor/react or @uiw/react-codemirror (code editor)
- recharts (charts)
- react-calendar-heatmap (activity heatmap)

**Optional:**
- @tanstack/react-query (server state)
- framer-motion (animations)
- react-beautiful-dnd (drag and drop)
- react-markdown (markdown rendering)