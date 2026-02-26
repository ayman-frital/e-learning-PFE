# Admin Features Quick Start Guide

## Overview
This guide walks you through using the newly implemented admin features for managing the e-learning platform.

---

## TABLE OF CONTENTS
1. [Categories Management](#categories-management)
2. [Learning Paths (Formations)](#learning-paths-formations)
3. [Modules & Lessons](#modules--lessons)
4. [User Management](#user-management)
5. [Common Tasks](#common-tasks)

---

## CATEGORIES MANAGEMENT

### Accessing Categories
1. Log in as Admin
2. Click Admin Portal (top menu or sidebar)
3. Navigate to **Content → Categories → View All Categories**

### Creating a New Category
1. Click the **"Add New Category"** button
2. Fill in the form:
   - **Category Name** (required) - e.g., "Web Development"
   - **Icon** - Optional emoji or icon name: 💻, 📱, 🎨, etc.
   - **Color** - Click the color picker to choose a color (used in UI)
   - **Description** - Short description (optional)
   - **Order** - Number for sorting (0 appears first)
   - **Active** - Check to make category visible
3. Click **"Create Category"**
4. Category appears in the list below

### Editing a Category
1. Find the category card in the grid
2. Click the **"Edit"** button (blue)
3. Update the fields you want to change
4. Click **"Update Category"**

### Deleting a Category
1. Click the **"Delete"** button (red) on the category card
2. Confirm the deletion in the popup dialog
3. ⚠️ **Note**: You cannot delete a category that has learning paths. Delete or reassign all learning paths first.

### Example Workflow
```
1. Create Category "Frontend Development" with icon: 💻
2. Create Category "Backend Development" with icon: 🔧
3. Create Category "Mobile Development" with icon: 📱
4. These now appear when creating Learning Paths
```

---

## LEARNING PATHS (FORMATIONS)

### Accessing Learning Paths
1. Go to **Content → Learning Paths → View All Learning Paths**
2. See all your formations in a table

### Creating a New Learning Path
1. Click **"Create Learning Path"** button
2. Fill the form:
   - **Select Category** (required) - Choose from dropdown
   - **Formation Name** (required) - e.g., "React Fundamentals"
   - **Description** (required) - Detailed description of what students learn
   - **Add Technologies** - Click to add tech stack (e.g., React, Node.js)
3. Click **"Create Learning Path"**

### Adding Modules to a Formation
1. Click on a formation card
2. Click **"View Modules"** or similar button
3. Click **"Add Module"**
4. Enter:
   - Module Title - e.g., "Getting Started"
   - Description
   - Order - position in the course
5. Click **"Create Module"**

### Editing a Formation
1. Find the formation in the list
2. Click the **"Edit"** button
3. Update details (name, description, category)
4. Click **"Update"**

### Publishing a Formation
1. When editing a formation, check the **"Published"** checkbox
2. Published formations appear to students
3. Uncheck to hide from students

---

## MODULES & LESSONS

### Managing Modules
1. Go to a formation's modules page
2. **Create Module**: Click "Add Module", fill details
3. **Edit Module**: Click edit icon next to module name
4. **Delete Module**: Click delete icon (also deletes all lessons in it)
5. **Reorder**: Drag modules or edit order number

### Managing Lessons
1. Click on a module to see its lessons
2. **Create Lesson**:
   - Title (required)
   - Content - Description or notes
   - Video URL - Link to YouTube/Vimeo
   - Duration - Lesson length in minutes
   - Order - Position in module
3. **Edit Lesson**: Update any field
4. **Delete Lesson**: Remove from system
5. **Reorder Lessons**: Update order number

### Lesson Content Types
```
Option 1: Video-based
- Title: "Installing Node.js"
- Video URL: https://youtube.com/watch?v=...
- Duration: 10 minutes

Option 2: Content-based
- Title: "What is Node.js?"
- Content: Detailed explanation (markdown supported)
- Duration: 5 minutes

Option 3: Combined
- Include both video URL and content
- Students get comprehensive learning
```

---

## USER MANAGEMENT

### Accessing User Management
1. Go to **Users → User Management**
2. See a table of all users

### User Roles
- **Admin**: Full access to admin panel
- **User**: Can only participate in courses

### Changing User Role
1. Find user in the table
2. Click the **"Admin/User"** badge
3. Confirm the change
4. Badge updates immediately

### Blocking Users
1. Find user in the table
2. Look at **"Block Status"** column
3. Click the **"Active/Blocked"** badge
4. Confirm in the popup
5. **Blocked users cannot access the platform**

### Deleting Users
1. Click the **trash icon** (red) next to user
2. Confirm deletion
3. User is permanently removed
4. ⚠️ **This action cannot be undo**

### User Status Colors
- 🟢 **Active** (yellow badge) - User can access platform
- 🔴 **Blocked** (red badge) - User cannot access platform
- 🟢 **Admin** (green badge) - Has admin privileges
- ⚪ **User** (gray badge) - Regular student account

---

## COMMON TASKS

### Task 1: Set Up Your First Course
```
1. Create Category
   Name: "Web Development Bootcamp"
   Icon: 💻

2. Create Learning Path
   Category: Web Development Bootcamp
   Name: "Full Stack JavaScript"
   Description: "Learn to build modern web applications..."

3. Add Modules
   Module 1: "HTML & CSS Basics"
   Module 2: "JavaScript Fundamentals"
   Module 3: "Backend with Node.js"
   Module 4: "Databases"
   Module 5: "Deployment"

4. Add Lessons to Each Module
   - Each module has 3-5 lessons
   - Include videos and/or content

5. Publish
   - Check "Published" to make it visible to students
```

### Task 2: Reorganize Your Content
```
1. Edit Category: Change icon/color to match your branding
2. Reorder Categories: Use the order field
3. Add/Remove Modules: Keep content current
4. Reorder Lessons: Adjust learning flow
```

### Task 3: Manage Problem Users
```
Scenario 1: Student is disruptive
→ Block the user
→ They can still see content but can't post/interact

Scenario 2: Student completes course
→ Keep their account (for records)
→ Can reset progress if needed

Scenario 3: Need to promote top student
→ Give them Admin role (if trusted)
→ They can now create content
```

### Task 4: Update Course Material
```
1. Go to specific lesson
2. Click Edit
3. Update video URL or content
4. Change duration if needed
5. Reorder if sequence changed
6. Click Update
```

---

## NAVIGATION MAP

```
ADMIN PORTAL
├── CONTENT
│   ├── Manage Posts
│   ├── Categories
│   │   ├── Create Category
│   │   └── View All Categories
│   ├── Learning Paths
│   │   ├── Create Learning Path
│   │   └── View All Learning Paths
│   │       └── [Select Path → Manage Modules]
│   │           └── [Select Module → Manage Lessons]
│   └── Communities
│       ├── Create Community
│       ├── Manage Participants
│       └── View All Communities
│
└── USERS
    └── User Management
        ├── Change Admin Status
        ├── Block User
        └── Delete User
```

---

## TIPS & TRICKS

### 💡 Pro Tips
1. **Use Icons**: Assign emoji icons to categories for visual appeal
2. **Set Order**: Use the order field to control display sequence
3. **Organize Videos**: Reuse video URLs from your library
4. **Backup Content**: Document your categories before major changes
5. **Test as Student**: Log out and see platform as regular user

### ⚠️ Important Notes
- **Category Deletion**: Can't delete category if formations exist
- **Module Deletion**: Deletes all lessons in it
- **Admin Users**: Choose carefully - they access everything
- **Blocked Users**: Can still be unblocked, not permanently deleted
- **Order Field**: Lower numbers appear first (0 is first)

### 🔧 Troubleshooting
| Issue | Solution |
|-------|----------|
| Can't delete category | Check if formations exist in it, delete those first |
| Changes not appearing | Refresh page with F5 |
| Form won't submit | Check all required fields are filled |
| Users not blocked | Confirm admin role, try again |
| Video not playing | Verify URL is a direct video link |
| Page loading slow | Reduce number of items loaded, use filters |

---

## KEYBOARD SHORTCUTS

- `Tab` - Navigate form fields
- `Enter` - Submit form
- `Esc` - Close modal/dialog
- `F5` - Refresh page
- `Ctrl+S` - Save (when implemented)

---

## FAQ

**Q: Can I make a user both Admin and Student?**  
A: Yes, admins can also be students. They have full access.

**Q: What happens if I block a user?**  
A: They cannot access the platform but their account still exists.

**Q: Can I delete a category with formations?**  
A: No, you must delete/reassign formations first.

**Q: Can students see draft (unpublished) formations?**  
A: No, only published formations are visible to students.

**Q: How do I reorder lessons?**  
A: Edit each lesson and change the order number.

**Q: Can I have multiple categories?**  
A: Yes, unlimited categories! Organize your content.

**Q: What video formats are supported?**  
A: Any YouTube/Vimeo URL or direct video link works.

---

## GETTING HELP

If you encounter issues:

1. Check the troubleshooting table above
2. Review error messages (they're helpful!)
3. Try refreshing the page
4. Check browser console for errors (F12)
5. Verify all required fields are filled
6. Ensure you're logged in as admin

---

## NEXT STEPS

After setting up content, consider:
- [ ] Create at least 5 categories
- [ ] Create at least 1 complete learning path
- [ ] Add 3-5 modules per learning path
- [ ] Add 3-5 lessons per module
- [ ] Test as a student user
- [ ] Configure course descriptions
- [ ] Add instructor information
- [ ] Set up student progression tracking

---

**Version**: 1.0  
**Last Updated**: February 22, 2026  
**Status**: Complete
