# 🚀 How to Run the Book Inventory Management System

## Prerequisites
- Node.js installed
- MongoDB Atlas account configured
- Internet connection

---

## 📝 Quick Start Guide

### Option 1: Run Both Servers (Recommended)

**Step 1: Open TWO Terminal Windows**

**Terminal 1 - Start Backend:**
```powershell
cd "C:\Users\Student\Desktop\christo ict\backend"
npm.cmd start
```
✅ Wait for: `✅ MongoDB connected successfully`
✅ Backend runs on: http://localhost:5000

**Terminal 2 - Start Frontend:**
```powershell
cd "C:\Users\Student\Desktop\christo ict\frontend"
npm.cmd start
```
✅ Browser opens automatically at: http://localhost:3000
✅ Frontend runs on: http://localhost:3000

---

### Option 2: Run Using npm dev (if configured)

**Backend:**
```powershell
cd backend
npm.cmd run dev
```

**Frontend:**
```powershell
cd frontend
npm.cmd start
```

---

## 🛑 How to Stop the Servers

In each terminal window, press:
```
Ctrl + C
```
Then type `Y` (if asked to terminate batch job)

---

## 🔄 Restart After Stopping

Just run the same commands again:

**Backend:**
```powershell
cd backend
npm.cmd start
```

**Frontend:**
```powershell
cd frontend
npm.cmd start
```

---

## 📊 URLs to Access

- **Frontend (User Interface):** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Test:** http://localhost:5000/api/books

---

## ✅ Success Indicators

**Backend Terminal should show:**
```
🚀 Server is running on port 5000
✅ MongoDB connected successfully
```

**Frontend Terminal should show:**
```
Compiled successfully!
You can now view book-inventory-frontend in the browser.
Local:            http://localhost:3000
```

**Browser should show:**
- Book Inventory Management System interface
- Search bar, filters, and add book form
- Book list (initially empty until you add books)

---

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB Atlas is accessible
- Verify `.env` file exists in backend folder
- Run: `node backend/atlasConnectionTest.js` to test connection

### Frontend won't start
- Make sure port 3000 is not already in use
- Run: `npm.cmd install` in frontend folder if dependencies missing

### Cannot connect to backend
- Make sure backend is running (check Terminal 1)
- Backend must show "MongoDB connected successfully"
- Check browser console (F12) for errors

---

## 💡 Pro Tip

Keep both terminal windows open while using the application. You can see:
- Backend: API requests and database operations
- Frontend: Build status and compilation messages

---

## 📁 Project Structure

```
christo ict/
├── backend/          ← Terminal 1 runs here
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── frontend/         ← Terminal 2 runs here
    ├── src/
    ├── public/
    └── package.json
```
