# LeetCode Clone - Admin Panel Roadmap 👨‍💼

## Overview
Admin panel for managing problems, users, submissions, and platform analytics.

---

## Phase 1: Admin Authentication & Authorization

### Update Auth System
- Check user role in authentication
- Create admin-only routes
- Add role-based middleware

### Admin Guard Component
- Create AdminRoute wrapper
- Check if user has ADMIN role
- Redirect to 403 page if not admin

### Admin Login Page (Optional)
- Separate admin login page at /admin/login
- Or reuse main login with role check

---

## Phase 2: Admin Layout & Navigation

### Design Admin Layout
- Different layout from main app
- Sidebar navigation (always visible)
- Top bar with admin user info
- Breadcrumb navigation

### Create Admin Sidebar
- Dashboard link
- Problems management
- Users management
- Submissions monitoring
- Tags/Companies/Topics management
- Analytics
- Settings

### Admin Top Bar
- Platform name/logo
- Search bar (global search)
- Notifications icon
- Admin profile dropdown
- Back to main site link

---

## Phase 3: Admin Dashboard

### Create Dashboard Page
- Overview statistics cards
- Total problems (by difficulty)
- Total users (by role)
- Total submissions (today, this week, this month)
- System health indicators

### Create Stats Cards Component
- Count with icon
- Trend indicator (up/down)
- Link to detailed view
- Color-coded by type

### Create Charts Section
- Submissions over time (line chart)
- Problems by difficulty (pie chart)
- User registrations over time (bar chart)
- Top solved problems (horizontal bar)

### Create Recent Activity Feed
- Recent submissions
- New user registrations
- Recently added problems
- Failed submissions (errors)

---

## Phase 4: Problem Management

### Problem List Page
- Table view of all problems
- Columns: Title, Difficulty, Status, Acceptance Rate, Actions
- Filters: Difficulty, Status (Draft/Published)
- Search by title
- Pagination
- Bulk actions (publish, delete)

### Create Problem Button
- Opens problem creation modal/page
- Navigate to problem form

### Problem Form Page (Create/Edit)
- Multi-step form or long form

**Step 1: Basic Information**
- Title input
- Description editor (rich text or markdown)
- Difficulty selector
- Status selector

**Step 2: Constraints & Format**
- Constraints textarea
- Input format textarea
- Output format textarea

**Step 3: Code Templates**
- Language tabs (JavaScript, Python, C++, Java)
- Code editor for each language template
- Add/remove language support

**Step 4: Test Cases**
- Table of test cases
- Add test case button
- Input, output, explanation fields
- Hidden checkbox
- Reorder functionality
- Delete test case

**Step 5: Tags & Metadata**
- Tag selector (multi-select, create new)
- Company selector (multi-select, create new)
- Topic selector (multi-select, create new)
- Time limit input
- Memory limit input

**Step 6: Solution & Editorial**
- Solution code editor
- Editorial content editor
- Video solution URL

### Test Case Manager Component
- Modal to add/edit test case
- Input textarea
- Expected output textarea
- Explanation textarea
- Is hidden checkbox
- Validate test case before saving

### Preview Problem Component
- Show how problem will look to users
- Test problem link functionality

### Problem Actions
- Edit button (navigate to edit form)
- Delete button (with confirmation)
- Publish/Unpublish toggle
- Duplicate problem
- View submissions for problem

---

## Phase 5: User Management

### User List Page
- Table view of all users
- Columns: Username, Email, Role, Problems Solved, Registration Date, Actions
- Filters: Role, Account status
- Search by username/email
- Pagination
- Bulk actions (ban, promote to admin)

### User Detail Modal/Page
- User profile information
- Statistics overview
- Recent submissions
- Created playlists
- Edit user button

### User Actions
- View full profile
- Edit user role
- Ban/Unban user
- Delete user (with confirmation)
- Reset user password
- Send email notification

### Edit User Modal
- Update role (USER/ADMIN)
- Update status (active/banned)
- Reset statistics

---

## Phase 6: Submission Monitoring

### Submission List Page
- Table view of all submissions
- Columns: User, Problem, Language, Status, Runtime, Memory, Timestamp
- Filters: Status, Language, Date range, User, Problem
- Real-time updates (optional)
- Export submissions data

### Submission Detail Modal
- Full submission information
- Code view with syntax highlighting
- Test results breakdown
- Execution metrics
- User information
- Problem information
- Delete submission option

### Failed Submissions Dashboard
- Filter submissions with errors
- Group by error type
- Investigate compilation errors
- Check time limit exceeded submissions

---

## Phase 7: Tag, Company, Topic Management

### Tags Management Page
- List all tags
- Add new tag form
- Edit tag inline
- Delete tag (check if used in problems)
- Show problem count per tag

### Companies Management Page
- List all companies
- Add new company form (name, logo URL)
- Edit company
- Delete company
- Show problem count per company

### Topics Management Page
- List all topics
- Add new topic form (name, description)
- Edit topic
- Delete topic
- Show problem count per topic

### Bulk Management
- Merge duplicate tags
- Reassign problems to different tag/company
- Clean up unused entries

---

## Phase 8: Analytics & Reports

### Analytics Dashboard
- Date range selector
- User growth chart
- Submission trends
- Problem difficulty distribution
- Language usage statistics
- Popular problems
- User engagement metrics

### Problem Analytics
- Most solved problems
- Least solved problems
- Problems with low acceptance rate
- Problems with high error rate
- Average time spent per problem

### User Analytics
- Active users (daily/weekly/monthly)
- User retention rate
- Average problems solved per user
- Top performers leaderboard

### Submission Analytics
- Submissions by language
- Submissions by time of day
- Average runtime per language
- Error rate by problem

### Export Reports
- Export analytics to CSV
- Generate PDF reports
- Schedule automated reports (optional)

---

## Phase 9: System Settings

### Platform Settings Page
- Platform name and description
- Logo upload
- Favicon upload
- Social media links
- Contact information

### Judge0 Configuration
- API key management
- Language configuration
- Execution limits (CPU, memory)
- Test connectivity

### Email Settings
- SMTP configuration
- Email templates
- Test email sending

### Security Settings
- Rate limiting configuration
- Session timeout
- Password policy
- IP whitelist for admin access

---

## Phase 10: Moderation & Content Management

### Content Moderation Queue
- Flagged submissions
- Reported problems
- User reports
- Review and take action

### Announcement System
- Create platform announcements
- Schedule announcements
- Dismiss/Delete announcements
- Target specific user groups

### FAQ Management
- Add/Edit/Delete FAQ entries
- Categorize FAQs
- Reorder FAQs

---

## Phase 11: Audit Logs

### Activity Log Page
- Log all admin actions
- Timestamp, admin user, action, resource
- Filter by admin, action type, date range
- Search functionality

### Track Actions
- Problem created/edited/deleted
- User role changed
- Settings modified
- Bulk operations
- Login attempts

---

## Phase 12: Advanced Features

### Bulk Problem Import
- Upload CSV/JSON file with problem data
- Map fields to problem schema
- Preview before import
- Validate data
- Import in background

### Problem Templates
- Save commonly used problem structures
- Quick create from template

### Code Playground Testing
- Test Judge0 integration
- Run sample code
- Check execution times
- Debug issues

### Database Backup
- Manual backup trigger
- Schedule automated backups
- Download backup files
- Restore from backup

---

## Phase 13: UI Components for Admin

### Create Admin-Specific Components

**DataTable Component**
- Sortable columns
- Searchable
- Filterable
- Pagination
- Row selection
- Bulk actions

**ConfirmDialog Component**
- Reusable confirmation modal
- Custom message
- Confirm/Cancel actions

**StatCard Component**
- Display metric with icon
- Trend indicator
- Link to detailed view

**RichTextEditor Component**
- For problem descriptions, editorials
- Markdown support
- Preview mode

**CodeEditor Component**
- For code templates
- Syntax highlighting
- Multiple languages

**FileUpload Component**
- Drag and drop
- Progress bar
- File validation

---

## Phase 14: Admin Security

### Additional Security Measures
- Two-factor authentication for admin
- Admin activity logging
- IP-based access restrictions
- Session timeout for admin panel
- Audit trail for all changes

### Permission Management (Future)
- Create different admin roles
- Granular permissions
- Role-based access control

---

## MVP Priority Order

**Week 1:**
1. Phase 1: Admin auth
2. Phase 2: Admin layout
3. Phase 3: Dashboard

**Week 2:**
4. Phase 4: Problem management (main feature)

**Week 3:**
5. Phase 5: User management
6. Phase 6: Submission monitoring

**Week 4:**
7. Phase 7: Tag/Company/Topic management
8. Phase 8: Basic analytics

**Optional (Post-MVP):**
9. Phase 9-12: Advanced features

---

## Design Considerations

### Responsive Design
- Admin panel works on desktop primarily
- Tablet support
- Limited mobile support (view-only)

### DaisyUI Components to Use
- Tables for data display
- Modals for forms
- Cards for dashboard
- Badges for status
- Alerts for notifications
- Dropdowns for filters

### Color Scheme
- Use distinct admin theme
- Different from main app
- Professional look

---

## Integration with Main App

### Shared Components
- Use same code editor
- Use same markdown renderer
- Use same icons library
- Use same toast notifications

### Shared Services
- Same axios configuration
- Same API endpoints (with /admin prefix)
- Same authentication flow

### Separate Routing
- All admin routes under /admin/*
- Protected with AdminRoute
- Separate layout wrapper

---

## Testing Admin Panel

### Test Scenarios
- Admin can create/edit/delete problems
- Admin can manage users
- Admin can view all submissions
- Non-admin cannot access admin panel
- Bulk actions work correctly
- Analytics display correct data

---

## Future Enhancements

- Real-time dashboard updates (WebSockets)
- Advanced search across all entities
- Custom report builder
- API rate limiting per user
- Problem version history
- A/B testing for problems
- Automated problem difficulty rating
- Machine learning insights