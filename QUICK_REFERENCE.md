# ⚡ Quick Reference Card

## 🎬 Services Running

```
✅ Frontend:  http://localhost:5173 (npm run dev)
✅ Admin:     http://localhost:5175 (npm run dev)
✅ Backend:   http://localhost:5001 (npm start)
✅ Database:  MongoDB Atlas (Cloud)
```

---

## 🎯 Quick Links

| Feature | URL | Purpose |
|---------|-----|---------|
| **Signup** | http://localhost:5173/signup | New user registration |
| **Login** | http://localhost:5173/login | User login |
| **Movies** | http://localhost:5173/movies | Browse all movies |
| **Add Movie** | http://localhost:5175 | Admin: Add movie |
| **Manage Movies** | http://localhost:5175/listmovies | Admin: Manage movies |
| **Dashboard** | http://localhost:5175/dashboard | Admin: Analytics |
| **Bookings** | http://localhost:5175/bookings | Admin: View bookings |

---

## 🔧 Fix Status

| Issue | Status | Details |
|-------|--------|---------|
| Port Conflict | ✅ FIXED | Backend now on 5001 |
| CORS Error | ✅ FIXED | Manual headers added |
| DB Connection | ✅ FIXED | MongoDB Atlas connected |
| JSX Warning | ✅ FIXED | Removed jsx attributes |
| Admin Errors | ✅ FIXED | Error boundary added |

---

## 💻 Commands

```bash
# Start Backend
cd backend && npm start

# Start Frontend  
cd frontend && npm run dev

# Start Admin
cd admin && npm run dev

# Check service
curl http://localhost:5001/
curl http://localhost:5173/
curl http://localhost:5175/
```

---

## 📊 Database

```
Service:   MongoDB Atlas
DB Name:   movibooking
URI:       mongodb+srv://vp1422426_db_user:...@cluster0.fnwyemr.mongodb.net
Tables:    users, movies, bookings
Status:    ✅ Connected
```

---

## 🧪 Test Flow

```
1. Signup → http://localhost:5173/signup
2. Browse → http://localhost:5173/movies
3. Book → Select movie & seats
4. Admin Check → http://localhost:5175/dashboard
5. Verify Booking → http://localhost:5175/bookings
```

---

## ✨ Admin Improvements

✅ Error Boundary - Catches component errors
✅ Auth Context - Ready for authentication
✅ Toast Provider - Unified notifications
✅ Private Routes - Ready for protection
✅ 16 Files Updated - All use port 5001

---

## 🚨 If Something Breaks

```bash
# 1. Hard refresh browser
Cmd + Shift + R (Mac) or Ctrl + Shift + R (Windows)

# 2. Check backend running
curl http://localhost:5001/

# 3. Check console errors
Press F12 → Console tab

# 4. Restart services
Kill and run: npm start / npm run dev

# 5. Check MongoDB
Verify connection string in .env
```

---

**Everything is working! 🎉**
