# MongoDB & Deployment Setup Guide

## 📋 Overview

Your Valentine's Day website now uses MongoDB Atlas (free tier) instead of local JSON files. This allows:
- Multiple users to submit couple names from anywhere
- Persistent data storage in the cloud
- Easy deployment to production

---

## 🚀 Step 1: Set Up MongoDB Atlas (Free Tier)

### Create a MongoDB Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **Sign Up** and create a free account
3. Complete email verification

### Create a Cluster
1. After signing in, click **Create** (or the green button)
2. Select **M0 Cluster** (free, always free tier)
3. Choose your preferred cloud provider and region (AWS recommended)
4. Click **Create Cluster** and wait 3-5 minutes for provisioning

### Create Database User
1. In the left sidebar, click **Database Access**
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Set **Username** (e.g., `valentine_user`)
5. Set **Password** (strong password, save it!)
6. Click **Add User**

### Add IP Address to Network Access
1. In the left sidebar, click **Network Access**
2. Click **Add IP Address**
3. Select **Allow Access from Anywhere** (for development)
4. Click **Confirm**

> ⚠️ **Security Note:** For production, replace "Allow Access from Anywhere" with your actual server IP address (Render will provide this)

### Get Connection String
1. Click **Database** in the left sidebar
2. Next to your cluster, click **Connect**
3. Choose **Drivers** (Node.js)
4. Copy the connection string that looks like:
   ```
   mongodb+srv://valentine_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/valentine-couples?retryWrites=true&w=majority
   ```

---

## 🔧 Step 2: Configure Local Environment

### Create `.env` file
1. In your project root, create a file named `.env` (not `.env.example`)
2. Add your MongoDB URI:
```env
MONGODB_URI=mongodb+srv://valentine_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/valentine-couples?retryWrites=true&w=majority
PORT=5000
HOST=0.0.0.0
NODE_ENV=development
VITE_API_URL=http://localhost:5000
```

### Install Dependencies
```bash
npm install
```

### Test Locally
```bash
# Terminal 1: Start backend
npm run server

# Terminal 2: Start frontend (in another terminal)
npm run dev
```

Visit `http://localhost:5173` and test submitting a couple name. Check MongoDB Atlas **Browse Collections** to verify data is being saved.

---

## 🌐 Step 3: Deploy Backend to Render

### Sign Up for Render
1. Go to [render.com](https://render.com)
2. Click **Sign Up** (use GitHub for easier deployment)

### Create Web Service
1. Click **+ New** → **Web Service**
2. Connect your GitHub repository (requires GitHub account)
3. Select your repository from the list
4. Configure:
   - **Name:** `valentine-backend` (or similar)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** `Free` (if available, otherwise Starter)

### Add Environment Variables
In the Render dashboard:
1. Go to your service **Environment**
2. Click **Add Environment Variable**
3. Add:
   - **Key:** `MONGODB_URI`
   - **Value:** Your full MongoDB connection string
4. Click **Save**
5. Deploy automatically triggers.

### Get Backend URL
After deployment completes, your backend URL will be like:
```
https://valentine-backend.onrender.com
```

### Update MongoDB Network Access (Important!)
1. Back in MongoDB Atlas, go to **Network Access**
2. Edit the "Allow Access from Anywhere" rule
3. **Replace** with your Render server's static IP (if available)
   - Or keep "Allow Access from Anywhere" for simplicity (less secure)

---

## 🎨 Step 4: Deploy Frontend to Netlify/Vercel

### Option A: Deploy to Netlify

#### Sign Up
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub

#### Connect Repository
1. Click **Add new site** → **Import an existing project**
2. Select GitHub and authorize
3. Choose your repository
4. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

#### Add Environment Variables
1. Go to **Site Settings** → **Build & Deploy** → **Environment**
2. Click **Edit variables**
3. Add:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://valentine-backend.onrender.com` (your Render URL)
4. Save and redeploy

#### Deploy
Click **Deploy site** and wait for completion.

Your frontend URL will be like: `https://valentine-week.netlify.app`

---

### Option B: Deploy to Vercel

#### Sign Up
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

#### Import Project
1. Click **Add New...** → **Project**
2. Import your GitHub repository
3. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

#### Add Environment Variables
1. In project settings, go to **Environment Variables**
2. Add:
   - **Name:** `VITE_API_URL`
   - **Value:** `https://valentine-backend.onrender.com`
3. Redeploy

Your frontend URL will be like: `https://valentine-week.vercel.app`

---

## ✅ Verification Checklist

- [ ] MongoDB cluster created and running
- [ ] Database user credentials saved securely
- [ ] Backend deployed on Render
- [ ] Environment variables set on Render (MONGODB_URI)
- [ ] Frontend deployed on Netlify/Vercel
- [ ] Environment variables set on Netlify/Vercel (VITE_API_URL)
- [ ] Test form submission from frontend
- [ ] Verify data appears in MongoDB Atlas

---

## 🔐 Security Best Practices

1. **Never commit `.env`** – Already in `.gitignore`, but verify before pushing
2. **Use strong MongoDB password** – At least 16 characters
3. **Limit IP access in production** – Use Render's static IP instead of "Allow Anywhere"
4. **Enable HTTPS** – Both Render and Netlify/Vercel provide free SSL
5. **Rotate credentials regularly** – Change MongoDB password every 90 days

---

## 🚨 Troubleshooting

### "Cannot connect to MongoDB"
- ✅ Check MongoDB URI in `.env` is correct
- ✅ Verify database user credentials in MongoDB Atlas
- ✅ Check IP address is whitelisted in Network Access
- ✅ Ensure `NODE_ENV` is not blocking connections

### "Frontend cannot reach backend API"
- ✅ Verify `VITE_API_URL` in frontend environment
- ✅ Check CORS is enabled in `server.js` (already done)
- ✅ Test API directly: `curl https://your-backend-url.com/api/health`

### "Submitted data not appearing"
- ✅ Check browser console for errors (F12 → Console)
- ✅ Check network tab to see actual API call
- ✅ Verify MongoDB user has write permissions
- ✅ Check Render logs for backend errors

---

## 📊 Admin Access to Data

### View Submitted Couples
1. Go to MongoDB Atlas
2. Click **Database** → Your Cluster
3. Click **Browse Collections**
4. Open `valentine-couples.couples`
5. View all submitted couple names with timestamps

### Export Data
```bash
# Using MongoDB CLI (if installed)
mongoexport --uri "YOUR_MONGODB_URI" --collection couples --out couples.json
```

---

## 🎯 Next Steps

1. Complete MongoDB setup (5 minutes)
2. Test locally with `.env` file
3. Deploy backend to Render (5 minutes)
4. Deploy frontend to Netlify/Vercel (5 minutes)
5. Test live deployment
6. Celebrate! 🎉

Your Valentine's Day website is now globally accessible! 💕
