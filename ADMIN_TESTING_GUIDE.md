# Admin Panel Testing & Quick Start Guide

## 🚀 Current Setup Status

### Services Running:
```
✅ Backend API:    http://localhost:5001
✅ Frontend App:   http://localhost:5173
✅ Admin Panel:    http://localhost:5175
✅ MongoDB:        Connected (movibooking database)
```

### Ports Used:
- Frontend: **5173** (React with Vite)
- Admin: **5175** (React with Vite)
- Backend: **5001** (Express + Node.js)
- MongoDB: **Atlas Cloud** (mlab.com connection)

---

## 📋 Admin Panel Features

### 1. **ADD MOVIES** (Home Page)
**URL**: `http://localhost:5175/`

**Supported Movie Types**:
- ✅ **Normal** - Regular movie with poster, cast, director, etc.
- ✅ **Featured** - Highlighted movie on homepage
- ✅ **Coming Soon** - Movie announcement for future release
- ✅ **Latest Trailers** - New trailer section

**What You Can Add**:
- Movie title & categories
- Poster image
- Trailer URL
- Video URL
- Duration (hours & minutes)
- Rating
- Seat prices (Standard & Recliner)
- Show slots (Date, Time, Auditorium)
- Cast (name + role + photo)
- Directors & Producers
- Movie story/description

---

### 2. **LIST MOVIES** (Movie Management)
**URL**: `http://localhost:5175/listmovies`

**Features**:
- 📺 View all movies from database
- 🔍 Search by movie name
- 🎬 Filter by type (All, Normal, Featured, Coming Soon, Trailers)
- 👁️ View detailed movie information
- ⏱️ See showtimes and availability
- 💰 View ticket prices
- 👥 See cast & crew details

**What's Displayed**:
- Movie poster
- Title & genres
- Duration & rating
- Available showtimes
- Seat prices
- Full cast/crew info

---

### 3. **DASHBOARD** (Analytics)
**URL**: `http://localhost:5175/dashboard`

**Metrics Shown**:
- 💵 **Total Revenue** - Sum of all paid bookings
- 🎬 **Total Movies** - Count of all movies in system
- 👥 **Total Users** - Count of registered users
- 🎟️ **Total Bookings** - Count of all confirmed bookings
- 📊 **Breakdown by Movie** - Revenue per movie
- 📋 **Booking Summary** - List of top bookings

**Data Calculated From**:
- Movies collection
- Users collection
- Bookings collection (paid only)

---

### 4. **BOOKINGS** (Reservation Management)
**URL**: `http://localhost:5175/bookings`

**Features**:
- 🎟️ View all customer bookings
- 🎬 Filter by movie
- 💺 See booked seats
- 💰 Check payment amount
- 👤 Customer information
- ⏰ Booking timestamp

**Booking Information Shown**:
- Booking ID
- Customer name
- Movie name
- Show timing (Date & Time)
- Seats booked
- Auditorium
- Amount paid (in INR)

---

## 🧪 Testing Workflow

### Test Scenario 1: Add a Movie
```
1. Go to: http://localhost:5175
2. Click "Normal" movie type
3. Fill form:
   - Title: "Test Movie 123"
   - Category: Action
   - Upload test poster image
   - Duration: 2h 15m
   - Rating: 8.5
   - Seat prices: Standard ₹200, Recliner ₹350
   - Add a showtime slot
   - Add cast members
4. Click "Add Movie"
5. Should see: "Movie added successfully!"
6. Go to /listmovies and verify movie appears
```

### Test Scenario 2: Check Dashboard
```
1. Go to: http://localhost:5175/dashboard
2. Should see:
   - Total Revenue (₹ amount)
   - Total Movies count
   - Total Users count
   - Total Bookings count
3. Verify numbers are non-zero (if data exists)
4. Movies breakdown table should show revenue per film
```

### Test Scenario 3: Check Bookings
```
1. Go to: http://localhost:5175/bookings
2. Should see list of all bookings if any exist
3. Try filter by movie dropdown
4. Should show:
   - Customer name
   - Movie name
   - Show time
   - Seats
   - Amount paid
```

### Test Scenario 4: End-to-End (Frontend → Admin)
```
STEP A: Frontend (http://localhost:5173)
1. Go to signup page
2. Create new account
3. Go to movies
4. Click on a movie
5. Select seats
6. Complete booking
7. Payment succeeds

STEP B: Admin (http://localhost:5175)
1. Go to Dashboard
2. Check total revenue increased
3. Go to Bookings
4. Look for the new booking you just made
5. Verify customer name, seats, amount match
```

---

## 🔧 Troubleshooting

### Issue: Admin page shows blank
```
Fix: 
1. Hard refresh: Cmd + Shift + R (Mac) or Ctrl + Shift + R (Windows)
2. Check browser console (F12 → Console) for errors
3. Ensure backend is running: curl http://localhost:5001/
```

### Issue: Can't see movies in ListMovies
```
Fix:
1. Check if movies were added: Go to /listmovies
2. Backend might not have movies: Add movie through /
3. Check API response: Open DevTools → Network → see API calls
```

### Issue: Dashboard shows 0 for everything
```
Fix:
1. Add test movies through /
2. Create test bookings through frontend
3. Dashboard should update in real-time
4. Check backend /api/movies, /api/users, /api/bookings endpoints
```

### Issue: File upload fails
```
Fix:
1. Check file size (should be < 10MB for images)
2. Only image files allowed (jpg, png, webp, avif)
3. Check uploads folder: backend/uploads/
```

---

## 📝 Admin API Endpoints Used

```
GET  /api/movies              → Fetch all movies
POST /api/movies              → Add new movie (multipart/form-data)
GET  /api/movies/:id          → Get single movie
PUT  /api/movies/:id          → Update movie
DELETE /api/movies/:id        → Delete movie

GET  /api/bookings            → Fetch all bookings
GET  /api/bookings/my         → Fetch my bookings
POST /api/bookings            → Create booking

GET  /api/users               → Fetch all users
POST /api/users               → Create user
GET  /api/users/:id           → Get single user
```

---

## ✨ Recent Improvements Made

### 1. **Error Handling**
- ✅ Added AdminErrorBoundary component
- ✅ Shows error fallback UI if something breaks
- ✅ Allows users to retry

### 2. **Toast Notifications**
- ✅ Centralized toast provider
- ✅ Consistent styling across all forms
- ✅ Dark theme notifications

### 3. **Code Organization**
- ✅ Created AdminAuthContext for future auth
- ✅ Created PrivateAdminRoute for route protection
- ✅ All components wrapped with error boundary

### 4. **Port Optimization**
- ✅ Moved backend from 5000 → 5001 (no port conflict)
- ✅ Updated 16 files with new API endpoint
- ✅ All frontends now properly communicate with backend

---

## 🎯 Production Checklist

Before deploying admin panel to production:

- [ ] Add proper authentication/login system
- [ ] Implement role-based access control (RBAC)
- [ ] Add audit logging for admin actions
- [ ] Set up backup for database
- [ ] Enable production-level error monitoring
- [ ] Rate limit API endpoints
- [ ] Add HTTPS/SSL certificate
- [ ] Environment-specific configuration (.env files)
- [ ] User permission validation on backend
- [ ] Test all admin functions thoroughly

---

## 📞 Quick Commands

```bash
# Start Backend
cd backend
npm start
# Runs on: http://localhost:5001

# Start Frontend
cd frontend
npm run dev
# Runs on: http://localhost:5173

# Start Admin Panel
cd admin
npm run dev
# Runs on: http://localhost:5175
```

---

## 🎬 That's It!

Your admin panel is now fully set up and ready to:
- ✅ Add movies of different types
- ✅ Manage movie listings
- ✅ Monitor bookings and revenue
- ✅ Track user data
- ✅ Handle error gracefully
- ✅ Receive toast notifications for feedback

**Enjoy managing your cinema! 🎥🍿**
