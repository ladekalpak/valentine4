# Quick Start Guide

Get your Valentine Week site running with auto-save couple names in 3 minutes!

## Step 1: Install Server Dependencies
The server uses Node.js built-in modules only - no npm install needed for the server!

## Step 2: Start the Backend Server
Open a terminal and run:
```bash
npm run server
```
✅ Server running on: `http://localhost:5000`

## Step 3: Start the React App (New Terminal Window)
Open another terminal and run:
```bash
npm run dev
```
✅ App running on: `http://localhost:3000`

## Step 4: Test It
1. Open `http://localhost:3000` in your browser
2. Go to **Love Calculator** section
3. Enter two names and click "Calculate"
4. Check the `couples_data.json` file - names are saved! 😄

## View Submitted Names

### Option 1: Check the JSON file directly
- Look for `couples_data.json` in your project root
- Open it with any text editor

### Option 2: Use the API in your browser
Visit: `http://localhost:5000/api/couples`

### Option 3: From terminal
```bash
curl http://localhost:5000/api/couples
```

## Where Are Names Saved?

All couple names are saved in: **`couples_data.json`**

Each entry includes:
- Both names
- Which feature was used (Love Calculator or Wish Generator)
- Timestamp
- Visitor's IP address

## What Changed?

✨ **New Components:**
- `server.js` - Backend to collect names
- `src/utils/api.ts` - API connector
- `couples_data.json` - Data storage

✨ **Updated Components:**
- `LoveCalculator.tsx` - Now sends names to server
- `WishGenerator.tsx` - Now has 2 name fields and sends to server

## Ready to Deploy?

See [HOSTING_GUIDE.md](./HOSTING_GUIDE.md) for deployment options.

## Troubleshooting

**Server won't start?**
```bash
# Make sure Node.js is installed
node --version

# Try again
npm run server
```

**Port 5000 already in use?**
Edit `server.js` and change `const PORT = 5000` to another number like `5001`

**Front-end can't connect to server?**
- Make sure both are running
- Check the browser console (F12) for errors
- Verify API URL in `src/utils/api.ts`

Good luck! 💕
