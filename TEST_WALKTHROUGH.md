# 🎬 TEST WALKTHROUGH - E-Learning Platform

**Duration: 5 minutes**
**Difficulty: Beginner**

---

## ⏱️ Timeline

| Step | Time | Action |
|------|------|--------|
| 1 | 0:30 | Start Backend |
| 2 | 1:00 | Start Frontend |
| 3 | 1:30 | Access Login Page |
| 4 | 2:00 | Admin Setup |
| 5 | 3:00 | Create Content |
| 6 | 4:00 | Verify Video |
| 7 | 5:00 | Complete ✅ |

---

## Step 1: Start Backend (0:00 - 0:30)

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

**Expected Output:**
```
> nodemon api/server.js
Successfully connected to mongoDB
Server running on port 5000
```

**✅ Backend Ready**

---

## Step 2: Start Frontend (0:30 - 1:00)

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
 ➜  Local:   http://localhost:5173/
```

**Ouvrir navigateur:** http://localhost:5173

**✅ Frontend Ready**

---

## Step 3: Access App (1:00 - 1:30)

### Vous devez voir:
```
┌─────────────────────────────────────┐
│   NeoLearn - E-Learning Platform    │
├─────────────────────────────────────┤
│  [Login Button]  [Signup Button]    │
│                                     │
│  Featured Paths / Latest Courses    │
│                                     │
│  [Path 1] [Path 2] [Path 3]        │
└─────────────────────────────────────┘
```

**✅ App Loading Successfully**

---

## Step 4: Admin Setup (1:30 - 2:00)

### 4.1 Créer un compte
```
1. Click "Signup"
2. Enter:
   - Username: admin
   - Email: admin@test.com
   - Password: admin123
3. Click "Signup"
4. ✅ Compté créé
```

### 4.2 Make Yourself Admin
**Terminal 3 - MongoDB**
```bash
# Ouvrir mongosh ou MongoDB Compass
mongosh

# Ou dans MongoDB Compass:
use elearning-db
db.users.updateOne(
  { email: "admin@test.com" },
  { $set: { isAdmin: true } }
)
```

**Verify:**
```javascript
db.users.findOne({ email: "admin@test.com" })
// Should show: "isAdmin": true
```

**✅ Admin Status Confirmed**

### 4.3 Login
```
1. Click "Login"
2. Enter:
   - Email: admin@test.com
   - Password: admin123
3. Click "Login"
4. ✅ Logged in
```

---

## Step 5: Create Content (2:00 - 4:00)

### 5.1 Create Learning Path

**Navigate to:** Admin → Learning Paths → Create New

**Fill form:**
```
Category: web-development
Subcategory: frontend
Description: Learn Modern Web Development
Technologies:
  - React
  - JavaScript
  - CSS
```

**Click:** Create

**Response:**
```json
{
  "success": true,
  "message": "Learning path created successfully",
  "learningPath": {
    "_id": "PATH_ID_HERE",
    "category": "web-development",
    ...
  }
}
```

**✅ Learning Path Created (save PATH_ID)**

### 5.2 Create Module

**Navigate to:** Learning Path → Add Module

**Fill form:**
```
Title: React Fundamentals
Description: Master the basics of React
Order: 0
```

**Click:** Create

**Response:**
```json
{
  "success": true,
  "message": "Module created successfully",
  "data": {
    "_id": "MODULE_ID_HERE",
    ...
  }
}
```

**✅ Module Created (save MODULE_ID)**

### 5.3 Create Lesson with Video

**Navigate to:** Module → Add Lesson

**Fill form:**
```
Title: What is React?
Description: Introduction to React basics
Content: React is a JavaScript library for building user interfaces...
Video URL: https://www.youtube.com/embed/18lZAaJXx84
Duration: 15
```

**Important:** Use YouTube embed URL format!
```
❌ WRONG: https://www.youtube.com/watch?v=VIDEO_ID
✅ CORRECT: https://www.youtube.com/embed/VIDEO_ID
```

**Click:** Create

**Response:**
```json
{
  "success": true,
  "message": "Lesson created successfully",
  "data": {
    "_id": "LESSON_ID_HERE",
    "title": "What is React?",
    "videoUrl": "https://www.youtube.com/embed/18lZAaJXx84",
    ...
  }
}
```

**✅ Lesson Created with Video**

---

## Step 6: Verify Complete Flow (4:00 - 5:00)

### 6.1 Switch to User View

**Logout:** Top right → Logout

**Or open:** Private Browser Window

### 6.2 Browse Learning Paths

**Navigate to:** http://localhost:5173

**You should see:**
```
┌───────────────────────────────────────┐
│  Learning Paths                        │
├───────────────────────────────────────┤
│                                       │
│  [web-development]                    │
│  Learn Modern Web Development         │
│  ✅ Click to explore                  │
│                                       │
└───────────────────────────────────────┘
```

**Click on path:**

**✅ You see the Learning Path**

### 6.3 Browse Modules

**Current page shows:**
```
┌───────────────────────────────────────┐
│  Modules: React Fundamentals          │
├───────────────────────────────────────┤
│                                       │
│  Module 1                             │
│  React Fundamentals                   │
│  Master the basics...                 │
│  1 lesson                             │
│  ✅ Click to view lessons             │
│                                       │
└───────────────────────────────────────┘
```

**Click on module:**

**✅ You see the Module**

### 6.4 Browse Lessons

**Current page shows:**
```
┌───────────────────────────────────────┐
│  Lessons: React Fundamentals          │
├───────────────────────────────────────┤
│                                       │
│  Lesson 1: What is React?             │
│  15 min                               │
│  [Play Button]                        │
│  ✅ Click to play                     │
│                                       │
└───────────────────────────────────────┘
```

**Click on lesson:**

**✅ You see the Lesson**

### 6.5 Watch Video

**Current page shows:**
```
┌─────────────────────────────────────┐
│  Lesson Player                       │
├─────────────────────────────────────┤
│  ┌───────────────────────────────┐ │
│  │                               │ │
│  │    ▶️  YOUTUBE VIDEO PLAYER   │ │
│  │                               │ │
│  │    [Play] [Pause] [Fullscreen]│ │
│  │    [Progress Bar ████░░░░░  │ │
│  │                               │ │
│  └───────────────────────────────┘ │
│  What is React?                      │
│  15 minutes                          │
│  [Download] [Share]                  │
└─────────────────────────────────────┘
```

**✅ VIDEO PLAYING SUCCESSFULLY!**

---

## 🧪 Additional Tests

### Test Admin Operations

#### Create Another Lesson (Still logged in as admin)
```
1. Go back to module
2. Click "Add Lesson"
3. Create "React Hooks"
4. Submit
5. ✅ Should see 2 lessons now
```

#### Edit Lesson
```
1. Click lesson
2. Click "Edit"
3. Change title to "What is React? (Updated)"
4. Submit
5. ✅ Title should change
```

#### Delete Lesson
```
1. Click lesson
2. Click "Delete"
3. Confirm
4. ✅ Should disappear from list
```

#### Reorder Modules
```
1. In module list
2. Drag to reorder
3. Submit
4. ✅ Order should change
```

---

## ✅ Verification Checklist

### Backend Tests

- [ ] Backend server started (port 5000)
- [ ] MongoDB connected
- [ ] Auth middleware working
- [ ] Admin role verified in DB

### API Tests

- [ ] `GET /api/learning-paths` returns data
- [ ] `POST /api/learning-paths` creates path
- [ ] `POST /api/path/:id/modules` creates module
- [ ] `POST /api/modules/:id/lessons` creates lesson
- [ ] All responses have `{ success, data }` format

### UI Tests

- [ ] Learn Paths page loads
- [ ] Can click to view modules
- [ ] Can click to view lessons
- [ ] Video player loads
- [ ] Video plays (check play button)

### Admin Tests

- [ ] Can create paths
- [ ] Can create modules
- [ ] Can create lessons
- [ ] Can edit content
- [ ] Can delete content

### User Tests

- [ ] Can see all paths
- [ ] Can navigate path → module → lesson
- [ ] Can watch videos
- [ ] Can share lessons
- [ ] No edit/delete buttons (user mode)

---

## 🐛 Troubleshooting

### Video Not Playing?

**Check:**
1. URL is correct format (embed, not watch)
2. Browser allows YouTube embed
3. Network not blocked

**Test with sample:**
```html
<iframe 
  width="560" 
  height="315" 
  src="https://www.youtube.com/embed/18lZAaJXx84" 
  allow="accelerometer; autoplay"></iframe>
```

### Can't Create Module?

**Check:**
1. You are admin (isAdmin: true in DB)
2. Learning Path exists (check _id)
3. Authorization header sent with token

### Module Not Showing?

**Check:**
1. Module created successfully (got response)
2. Learning Path reference correct
3. Refresh page

### 403 Admin Denied?

**Check:**
```bash
db.users.findOne({email: "your@email.com"})
# Must have: "isAdmin": true
```

---

## 📊 Expected Performance

| Operation | Expected Time |
|-----------|---------------|
| Load Learning Paths | < 1 second |
| Load Modules | < 1 second |
| Load Lessons | < 1 second |
| Load Video | < 2 seconds |
| Create Path | < 2 seconds |
| Create Module | < 2 seconds |
| Create Lesson | < 2 seconds |

---

## 🎉 Success Criteria

### ✅ Test PASSED if:

1. ✅ Backend runs without errors
2. ✅ Frontend loads on 5173
3. ✅ Can create account
4. ✅ Can make self admin
5. ✅ Can create path/module/lesson
6. ✅ Can navigate flow
7. ✅ Video plays in player
8. ✅ No console errors

### 🔴 Test FAILED if:

- ❌ Server won't start
- ❌ 403 when creating content
- ❌ Video doesn't load
- ❌ Navigation broken
- ❌ Database errors

---

## 📸 Screenshots Checklist

**Optional: Take screenshots of:**

1. [ ] Login page
2. [ ] Admin dashboard
3. [ ] Learning paths list
4. [ ] Create learning path form
5. [ ] Module creation
6. [ ] Lesson creation
7. [ ] Video player playing
8. [ ] Share/download buttons

---

## 🎬 Demo Mode

### Quick Demo (No Content Creation)

If you already have content from previous session:

```bash
1. Start backend: npm run dev
2. Start frontend: npm run dev
3. Login (if needed)
4. Navigate: Learning Paths → Modules → Lessons
5. Click lesson to watch video
6. Done! 5 minutes
```

---

## 🎓 Learning Resources

**After testing, try:**

1. Create multiple paths
2. Add multiple modules per path
3. Add multiple lessons per module
4. Test reordering
5. Test editing
6. Test deletion
7. Test switching between user/admin

---

## 📞 Getting Help

If something breaks:

1. **Check logs:**
   - Backend console
   - Browser dev console (F12)
   - MongoDB connection

2. **Check docs:**
   - QUICK_START.md
   - IMPLEMENTATION_FIXES_REPORT.md
   - Don't forget this README

3. **Verify setup:**
   - MongoDB running? Yes/No
   - Env files correct? Yes/No
   - Dependencies installed? Yes/No

---

**Ready to Test? Let's Go! 🚀**

Start with Step 1 above and you'll have a fully working e-learning platform in 5 minutes.

Good luck! ✅
