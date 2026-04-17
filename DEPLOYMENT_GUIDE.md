# Deployment Guide - Render

This guide will help you deploy the Student Attendance System to Render.

## Prerequisites

- GitHub account with your code pushed to a repository
- Render account (free tier available)
- MongoDB Atlas account (already set up)

## Backend Deployment on Render

### Step 1: Prepare Your Code
1. Push your code to GitHub
2. Make sure `.env.example` exists in the backend folder (it already does)
3. Do NOT commit `.env` file (it's private!)

### Step 2: Create Backend Web Service
1. Go to https://render.com
2. Click "New" → "Web Service"
3. Connect your GitHub account
4. Select your repository
5. Choose "Render" from the provider options

### Step 3: Configure Backend Service
- **Name:** `attendance-backend`
- **Branch:** `main` (or your default branch)
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Plan:** Free

### Step 4: Add Environment Variables
In the "Environment" section, add:
```
MONGODB_URI=mongodb+srv://puttavamsikrishna07_db_user:x40yANsz4kx8ipxl@cluster0.j9urq0v.mongodb.net/attendance?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=render_production_secret_key_change_this
NODE_ENV=production
```

### Step 5: Deploy
Click "Create Web Service" and wait for deployment to complete.

**Your backend URL will be:** `https://attendance-backend-xxxxx.onrender.com`

---

## Frontend Deployment on Render

### Step 1: Prepare Frontend Code
1. Update frontend `.env` file:
   ```
   VITE_API_URL=https://attendance-backend-xxxxx.onrender.com/api
   ```
   Replace `xxxxx` with your actual Render service ID

2. Commit and push to GitHub

### Step 2: Create Frontend Static Site
1. Go to https://render.com
2. Click "New" → "Static Site"
3. Connect your GitHub account
4. Select your repository

### Step 3: Configure Frontend Service
- **Name:** `attendance-frontend`
- **Branch:** `main`
- **Build Command:** `cd frontend && npm install && npm run build`
- **Publish Directory:** `frontend/dist`

### Step 4: Add Environment Variables (if needed)
```
VITE_API_URL=https://attendance-backend-xxxxx.onrender.com/api
```

### Step 5: Deploy
Click "Create Static Site" and wait for deployment.

**Your frontend URL will be:** `https://attendance-frontend-xxxxx.onrender.com`

---

## Update MongoDB Atlas Network Access

If you haven't already, whitelist Render's IP addresses in MongoDB Atlas:

1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Add `0.0.0.0/0` (allows all IPs - or be more specific with Render IPs)

---

## Testing Deployed Application

1. Open your deployed frontend URL
2. Register a new teacher account
3. Add students
4. Mark attendance
5. Verify data persists in MongoDB Atlas

---

## Troubleshooting

### Backend not connecting to MongoDB
- Check MONGODB_URI in Render environment variables
- Verify MongoDB Atlas allows the connection
- Check Render logs: Service → Logs

### Frontend not connecting to backend
- Verify VITE_API_URL is correct
- Check browser console for CORS errors
- Ensure backend is running and accessible

### Build failures
- Check the build logs in Render
- Ensure all dependencies are installed
- Verify `npm run build` works locally first

---

## Cost Considerations

- **Render Free Tier:** 
  - Web Services sleep after 15 minutes of inactivity
  - Static Sites are always free and active
  - $7/month for always-on web services

- **MongoDB Atlas:**
  - Free tier includes 512MB storage
  - Free forever for learning/testing

---

## Next Steps

After deployment:
1. Test all features on production
2. Share the URL with teachers
3. Monitor Render logs for errors
4. Set up error monitoring (optional)

For more information:
- Render Docs: https://render.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
