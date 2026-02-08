# Valentine Week Site Documentation

## 📚 Documentation Index

Start here to understand your setup:

1. **QUICK_START.md** ⬅️ START HERE
   - Get running in 3 minutes
   - How to view saved couple names
   - Basic troubleshooting

2. **SETUP_COMPLETE.md**
   - What was implemented
   - Data structure
   - All API endpoints
   - Feature overview

3. **HOSTING_GUIDE.md**
   - How to host publicly
   - Different hosting options
   - Production security tips
   - Environment setup

---

## 🎯 Your Site Does This:

```
Visitor Opens Site
         ↓
    Enters Names (Love Calculator or Wish Generator)
         ↓
    Clicks "Calculate" or "Generate Wish"
         ↓
 ✨ Names Automatically Saved to Server ✨
         ↓
    You Can See All Couple Names in couples_data.json
         ↓
    You Know Who Visited & When They Came
```

---

## 🚀 Get Started Now

Open terminal and run:

```bash
# Terminal 1: Start the server
npm run server

# Terminal 2: Start the React app  
npm run dev
```

Then visit: **http://localhost:3000** 💕

---

## 📊 File Structure

```
valentine-week/
├── server.js                    (Backend server - collects names)
├── couples_data.json            (Where couple names are saved)
├── src/utils/api.ts            (Frontend API connector)
├── components/
│   ├── LoveCalculator.tsx       (Updated - sends data to server)
│   ├── WishGenerator.tsx        (Updated - has 2 name fields)
│   └── ...
├── QUICK_START.md              (👈 Read this first)
├── SETUP_COMPLETE.md           (What was changed)
├── HOSTING_GUIDE.md            (How to deploy)
└── .env.local                  (API URL configuration)
```

---

## 🔑 Key Capabilities

| Feature | Details |
|---------|---------|
| **Auto-Save** | Couple names save when they submit any form |
| **No Database** | Uses simple JSON file - no setup needed |
| **Timestamps** | See when each couple visited |
| **Tracking** | Know which feature they used |
| **IP Logging** | See visitor IP addresses |
| **View Data** | Check `couples_data.json` or API endpoint |

---

## ⚡ Common Commands

```bash
# Start backend
npm run server

# Start frontend
npm run dev

# View couple data via API
curl http://localhost:5000/api/couples

# View statistics
curl http://localhost:5000/api/stats

# Build for production
npm run build
```

---

## 💡 Storage Location

All couple names are saved to: **`couples_data.json`**

Check it anytime:
- Open with text editor
- Via `http://localhost:5000/api/couples`
- Via `curl` command

---

## 🌍 When You Deploy

Your visitors will see forms, enter names, but you behind the scenes will have all their data!

They never know their names are being saved. 🤫

---

## ❓ Quick FAQ

**Q: Do I need a database?**
A: No! Everything uses a JSON file.

**Q: How do I see the couple names?**
A: Check `couples_data.json` or visit `/api/couples` endpoint.

**Q: Where does the data go?**
A: Written to `couples_data.json` in your server directory.

**Q: Can I share this link?**
A: Yes! After you deploy it publicly (see HOSTING_GUIDE.md).

**Q: Is there a limit to names saved?**
A: Last 1000 entries are kept automatically.

---

## 🚦 Status

✅ Backend server implemented
✅ API endpoints created
✅ Frontend connected to backend
✅ Auto-save working
✅ Data storage ready
⏳ Testing (you are here)
⏳ Public deployment (when ready)

---

## 📞 Need Help?

See the troubleshooting sections in:
- QUICK_START.md
- HOSTING_GUIDE.md

---

**Ready? Go to QUICK_START.md to begin!** 🎉
