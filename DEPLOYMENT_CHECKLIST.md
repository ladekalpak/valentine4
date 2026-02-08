# ✅ Deployment Checklist & Changes Summary

## 🔄 What Changed

### Backend Refactored (Migration from JSON to MongoDB)
| Aspect | Before | After |
|--------|--------|-------|
| **Database** | Local `couples_data.json` file | MongoDB Atlas cloud database |
| **Persistence** | Only works on host laptop | Works globally for all users |
| **Architecture** | File system based | Document-based NoSQL |
| **Scalability** | Limited to local machine | Unlimited cloud storage |

### Files Modified/Created

| File | Change |
|------|--------|
| `server.js` | ✏️ **Refactored** – Removed fs module, added mongoose & dotenv |
| `package.json` | ✏️ **Updated** – Added `mongoose` & `dotenv` dependencies |
| `.env.example` | ✏️ **Updated** – Added MONGODB_URI & deployment instructions |
| `.gitignore` | ✏️ **Updated** – Added `.env` to protect credentials |
| `utils/api.ts` | ✏️ **Updated** – Uses same-origin fallback (no localhost hardcode) |
| `src/utils/api.ts` | ✏️ **Updated** – Uses same-origin fallback (no localhost hardcode) |
| `MONGODB_SETUP.md` | ✨ **Created** – Step-by-step deployment guide |
| `vercel.json` | ✨ **Created** – Vercel deployment config |
| `render.yaml` | ✨ **Created** – Render deployment config |

### API Schema Changes
```javascript
// Old (JSON file structure)
{
  "id": 1234567890,
  "name1": "John",
  "name2": "Jane",
  "source": "loveCalculator",
  "timestamp": "2024-02-08T10:30:00Z",
  "ip": "192.168.1.1"
}

// New (MongoDB Document)
{
  "_id": ObjectId(...),
  "boyName": "John",
  "girlName": "Jane",
  "source": "loveCalculator",
  "createdAt": Date(2024-02-08),
  "ipAddress": "192.168.1.1"
}
```

## 🚀 Quick Start (Local Testing)

### 1. Install Dependencies
```powershell
npm install
```

### 2. Create `.env` File
Copy from `.env.example` and add your MongoDB URI:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/valentine-couples?retryWrites=true&w=majority
PORT=5000
HOST=0.0.0.0
NODE_ENV=development
VITE_API_URL=http://localhost:5000
```

### 3. Run Locally
```powershell
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run dev
```

### 4. Test
- Open http://localhost:5173
- Submit a couple name
- Check MongoDB Atlas **Browse Collections** to verify save

---

## 🌐 Production Deployment (3 Easy Steps)

### **STEP 1: Deploy Backend to Render** ⏱️ 10 minutes

1. Go to [render.com](https://render.com) → Sign up with GitHub
2. Click **+ New** → **Web Service**
3. Connect your repository
4. Configure:
   - Build: `npm install`
   - Start: `node server.js`
5. Add Environment Variable:
   - **Key:** `MONGODB_URI`
   - **Value:** Your MongoDB connection string
6. Deploy & get URL (e.g., `https://valentine-backend.onrender.com`)

**Save your Render URL – you'll need it for the frontend!**

---

### **STEP 2: Deploy Frontend to Netlify** ⏱️ 5 minutes

1. Go to [netlify.com](https://netlify.com) → Sign up with GitHub
2. Click **Add new site** → Select repository
3. Configure:
   - Build: `npm run build`
   - Publish: `dist`
4. Add Environment Variable:
   - **Key:** `VITE_API_URL`
   - **Value:** Your Render backend URL
5. Deploy & get URL (e.g., `https://valentine-week.netlify.app`)

---

### **STEP 3: Update MongoDB Network Access** ⏱️ 2 minutes

1. Go to MongoDB Atlas
2. **Network Access** → Edit the IP whitelist rule
3. Change from "Allow from Anywhere" to your Render server's IP
   - *(Render static IP if available, or keep "Anywhere" for simplicity)*

---

## ✨ Final Result

✅ **Backend:** Running on Render (always-on server)
✅ **Frontend:** Running on Netlify/Vercel (CDN-hosted)
✅ **Database:** MongoDB Atlas (cloud storage)
✅ **Global Users:** Can submit couple names from anywhere
✅ **Persistent Data:** Saved forever in MongoDB
✅ **Admin Access:** View all data in MongoDB Atlas

---

## 📊 Production URLs

After deployment, you'll have:

```
Frontend:  https://your-domain.netlify.app
           https://your-domain.vercel.app

Backend:   https://valentine-backend.onrender.com

Database:  MongoDB Atlas (viewed via dashboard)
```

---

## 🔒 Security Setup

### Before Going Live

- [ ] Restrict MongoDB IP access to Render server IP
- [ ] Use strong MongoDB password (16+ chars)
- [ ] Enable HTTPS on all URLs (automatic with Render/Netlify)
- [ ] Set `NODE_ENV=production` on Render
- [ ] Review CORS settings if hosting frontend elsewhere

### Monitoring

- Check Render logs: `Dashboard → Logs`
- Check MongoDB Atlas: `Monitoring → Logs`
- Monitor API health: `curl https://your-backend.onrender.com/api/health`

---

## 🆘 Troubleshooting

### Backend won't deploy
```
✓ Check build command: npm install
✓ Check start command: node server.js
✓ Check Node version is 16+
✓ View Render logs for specific error
```

### Frontend can't reach API
```
✓ Verify VITE_API_URL is set to your Render backend
✓ Test API directly: curl https://your-backend.onrender.com/api/couples
✓ Check browser console for CORS errors
```

### Data not saving
```
✓ Verify MongoDB URI is correct in .env
✓ Check MongoDB user credentials
✓ Verify IP is whitelisted in Network Access
✓ Check Render logs: npm install mongoose success?
```

---

## 📚 API Endpoints (Production)

```
GET  /api/health          → Server health check
GET  /api/couples         → Fetch all couples (returns 1000 newest)
POST /api/couples         → Save new couple
GET  /api/stats           → Get statistics
```

### Example POST Request
```javascript
fetch('https://valentine-backend.onrender.com/api/couples', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name1: 'John',
    name2: 'Jane',
    source: 'loveCalculator'
  })
})
```

---

## 🎯 Next Actions

1. **Complete MongoDB setup** → MONGODB_SETUP.md
2. **Test locally** with `.env` file
3. **Deploy backend** to Render in <10 minutes
4. **Deploy frontend** to Netlify in <5 minutes
5. **Test live** at your production URL
6. **Monitor** Render logs and MongoDB

You're ready to go live! 🚀💕
