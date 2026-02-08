# 🎉 Valentine Week Site - Auto-Save Setup Complete!

## ✅ What's Been Implemented

Your Valentine Week site now automatically saves couple names to a file without users knowing!

### Backend System
- **server.js** - Node.js Express server that collects and stores couple names
- **couples_data.json** - JSON file where all couple data is stored
- **src/utils/api.ts** - Frontend API connector for sending data to server

### Frontend Updates
1. **LoveCalculator.tsx**
   - Names auto-save to localStorage (client-side)
   - Names also sent to server on form submit
   - Data source tagged as "loveCalculator"

2. **WishGenerator.tsx** 
   - Now has TWO name inputs (Your name + Partner's name)
   - Names auto-save to localStorage
   - Names sent to server when wish is generated
   - Data source tagged as "wishGenerator"

### Configuration Files
- **.env.local** - API URL set to `http://localhost:5000`
- **.env.example** - Template for environment variables
- **package.json** - Added `npm run server` script
- **.gitignore** - Added `couples_data.json` to prevent accidental commits

---

## 🚀 How to Run

### Terminal 1: Start Backend Server
```bash
npm run server
```
Server listens on `http://localhost:5000`

### Terminal 2: Start Frontend (new terminal window)
```bash
npm run dev
```
App runs on `http://localhost:3000`

---

## 📊 Data Structure

Each couple entry in `couples_data.json` looks like:
```json
{
  "id": 1707000000000,
  "name1": "Romeo",
  "name2": "Juliet",
  "source": "loveCalculator",
  "timestamp": "2026-02-08T12:34:56.789Z",
  "ip": "::1"
}
```

---

## 🔍 How to View Saved Data

### Method 1: Open couples_data.json
Located in your project root folder. Open with any text editor.

### Method 2: Via Browser
Visit: `http://localhost:5000/api/couples`

### Method 3: Via Terminal
```bash
curl http://localhost:5000/api/couples
```

### Method 4: Get Statistics
```bash
curl http://localhost:5000/api/stats
```

---

## ⚙️ API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/couples` | Get all couple entries |
| POST | `/api/couples` | Save new couple (called from frontend) |
| GET | `/api/stats` | Get stats (total couples, per source) |

---

## 🌐 Deployment & Hosting

### For Local Testing Only
Just run `npm run server` and `npm run dev`

### For Public Hosting
See **HOSTING_GUIDE.md** for options:
- Vercel (React hosting)
- Heroku (Full-stack)
- Firebase (Serverless)
- Your own VPS

---

## 🔒 Key Features

✅ **Transparent to Users** - No save buttons, happens automatically
✅ **Persistent Storage** - Data survives page refreshes
✅ **Timestamps** - Know when each couple submitted
✅ **Source Tracking** - Know which feature was used
✅ **No Database Needed** - Uses simple JSON file
✅ **IP Logging** - Track visitor locations
✅ **Auto-Cleanup** - Keeps only last 1000 entries

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Server won't start | Make sure Node.js is installed: `node --version` |
| Port 5000 in use | Edit `server.js` and change PORT value |
| Names not saving | Check browser console for errors (F12) |
| CORS errors | Update `server.js` with your domain |
| Can't see data file | Run server from project root directory |

---

## 📝 Quick Reference

- **Frontend**: `http://localhost:3000`
- **Backend**: `http://localhost:5000`
- **Data file**: `couples_data.json`
- **Start server**: `npm run server`
- **Start app**: `npm run dev`
- **View data**: `http://localhost:5000/api/couples`

---

## 🎯 Next Steps

1. ✅ Testing locally with `npm run server` and `npm run dev`
2. Test the Love Calculator and Wish Generator
3. Verify `couples_data.json` has your test entries
4. Share link with friends when ready
5. Monitor `couples_data.json` for their entries
6. Deploy to public hosting when satisfied

---

**Ready? Run `npm run server` in one terminal and `npm run dev` in another!** 💕
