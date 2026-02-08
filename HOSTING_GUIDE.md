# Hosting Your Valentine Week Site

This guide explains how to host your Valentine Week site and capture couple names automatically.

## What's Been Added

✅ **Backend Server** (`server.js`) - Collects and stores couple names
✅ **API Utilities** (`src/utils/api.ts`) - Handles server communication
✅ **Auto-Save** - Names save automatically when users submit forms

## How It Works

1. When visitors use the **Love Calculator**, both names are saved to your server
2. When visitors use the **Wish Generator**, both names are saved to your server
3. Data is stored in a local JSON file (`couples_data.json`) on your server
4. You can view all submitted names anytime

## Local Setup (for testing)

### 1. Install Dependencies
The server doesn't need extra dependencies - it uses Node.js built-in modules.

### 2. Start the Server
```bash
npm run server
```
The server will run on `http://localhost:5000`

### 3. Start the React App (in another terminal)
```bash
npm run dev
```
The app will run on `http://localhost:3000`

### 4. View Saved Data
All couple names are saved in `couples_data.json` in your project folder.

To view data via API:
```bash
curl http://localhost:5000/api/couples
```

## Hosting Options

### Option 1: Deploy on Vercel (Recommended for Beginners)
Vercel is great for hosting React apps, but the free tier has limitations for file storage.

```bash
npm install -g vercel
vercel
```

For the backend, convert `server.js` to a serverless function in the `api/` folder.

### Option 2: Deploy on Heroku
```bash
heroku create your-valentine-app
heroku addons:create jawsdb:kitefin
git push heroku main
```

### Option 3: Deploy on Your Own VPS (Complete Control)
1. Get a VPS from DigitalOcean, AWS, or similar
2. Upload your code
3. Run: `npm install && npm run server`
4. Use a reverse proxy like Nginx to handle requests

### Option 4: Use Firebase (Best for beginners)
- Automatically scales
- No server management needed
- Free tier is generous

Update your frontend to use Firestore instead of the Express server.

## Environment Variables

Create a `.env` file to specify your server URL:

```
VITE_API_URL=https://your-deployed-server.com
VITE_API_URL=http://localhost:5000  # For local development
```

Update `src/utils/api.ts` to use the environment variable:
```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

## API Endpoints

### Get all couples
```bash
GET /api/couples
```
Returns all couple data with timestamps and IP addresses.

### Add a couple
```bash
POST /api/couples
Content-Type: application/json

{
  "name1": "Romeo",
  "name2": "Juliet",
  "source": "loveCalculator"
}
```

### Get statistics
```bash
GET /api/stats
```
Returns count of entries from each feature.

## File Storage

The data is stored in `couples_data.json`. The server automatically:
- Creates the file if it doesn't exist
- Keeps the last 1000 entries (prevents file from getting too large)
- Adds timestamps and IP addresses to each entry

## Security Notes

⚠️ **Important for Production:**
1. Add rate limiting to prevent spam
2. Add database authentication
3. Consider moving to a real database (MongoDB, PostgreSQL)
4. Add HTTPS/SSL certificate
5. Implement CORS properly for your domain

## Viewing Real-time Data

You can download or access the `couples_data.json` file directly:

**Via Terminal:**
```bash
cat couples_data.json
```

**Via API:**
```bash
curl http://localhost:5000/api/couples | python -m json.tool
```

**Via Browser:**
`http://localhost:5000/api/couples`

## Troubleshooting

### Server not connecting
- Make sure server is running: `npm run server`
- Check if port 5000 is available
- Check API URL in `src/utils/api.ts`

### Data not saving
- Check browser console for errors (F12)
- Verify server is receiving requests: `curl http://localhost:5000/api/couples`
- Check `couples_data.json` file exists

### CORS errors
- Update `server.js` to add your domain:
```javascript
app.use(cors({
  origin: 'https://your-domain.com'
}));
```

## Next Steps

1. Test locally first
2. Choose your hosting option
3. Deploy when ready
4. Share the link with your Valentine event attendees
5. Monitor `couples_data.json` for responses

Good luck! 💕
