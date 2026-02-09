# 🚀 HRMS Lite - Complete Deployment Guide

This guide will walk you through deploying your HRMS Lite application step-by-step.

**Platforms Used:**
- **Backend:** Render (Free Tier)
- **Frontend:** Vercel (Free Tier)

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] A **GitHub account** ([Sign up here](https://github.com/join))
- [ ] A **Render account** ([Sign up here](https://render.com))
- [ ] A **Vercel account** ([Sign up here](https://vercel.com))
- [ ] **Git installed** on your computer ([Download here](https://git-scm.com/downloads))
- [ ] Your HRMS Lite project folder ready

---

# PART 1: PUSHING CODE TO GITHUB

## Step 1.1: Create a New GitHub Repository

1. Go to [github.com](https://github.com) and log in
2. Click the **+** icon in the top-right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name:** `HRMS-Lite`
   - **Description:** `A lightweight HRMS for employee and attendance management`
   - **Visibility:** Select **Public** (required for free deployment)
   - **DO NOT** check "Add a README file" (we already have one)
5. Click **"Create repository"**

## Step 1.2: Push Your Code to GitHub

Open your terminal/command prompt and run these commands one by one:

```bash
# Navigate to your project folder
cd D:\Ethara\HRMS-Lite

# Initialize Git (if not already done)
git init

# Add all files to Git
git add .

# Create your first commit
git commit -m "Initial commit: HRMS Lite complete project"

# Connect to your GitHub repository
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/HRMS-Lite.git

# Push the code to GitHub
git branch -M main
git push -u origin main
```

## Step 1.3: Verify Upload

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/HRMS-Lite`
2. You should see these folders:
   - `backend/`
   - `frontend/`
   - `README.md`
   - `.gitignore`

✅ **Checkpoint:** Your code is now on GitHub!

---

# PART 2: BACKEND DEPLOYMENT (RENDER)

## Step 2.1: Sign Up / Log In to Render

1. Go to [render.com](https://render.com)
2. Click **"Get Started for Free"**
3. Sign up using **GitHub** (recommended - makes deployment easier)
4. Authorize Render to access your GitHub account

## Step 2.2: Create a New Web Service

1. From the Render Dashboard, click **"New +"** button
2. Select **"Web Service"**
3. You'll see two options:
   - **Connect a repository** (choose this if you signed up with GitHub)
   - **Public Git repository** (use if you didn't connect GitHub)

### If Using GitHub Connection:
1. Find and select your **HRMS-Lite** repository
2. Click **"Connect"**

### If Using Public Git URL:
1. Enter your repository URL: `https://github.com/YOUR_USERNAME/HRMS-Lite`
2. Click **"Continue"**

## Step 2.3: Configure the Web Service

Fill in these settings **EXACTLY** as shown:

| Setting | Value |
|---------|-------|
| **Name** | `hrms-lite-backend` |
| **Region** | Select the closest to you (e.g., `Oregon (US West)` or `Frankfurt (EU)`) |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | `Python 3` |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `uvicorn main:app --host 0.0.0.0 --port $PORT` |
| **Instance Type** | `Free` |

### ⚠️ Important: Root Directory

The **Root Directory** setting is CRUCIAL. You must set it to `backend` because:
- Your repository has both `frontend/` and `backend/` folders
- Render needs to know which folder contains the Python code
- Without this, the build will fail

## Step 2.4: Environment Variables (Optional)

For basic deployment, no environment variables are needed. The defaults work fine.

However, if you want to configure CORS for your frontend domain:

1. Scroll down to **"Environment Variables"**
2. Click **"Add Environment Variable"**
3. Add:
   - **Key:** `CORS_ORIGINS`
   - **Value:** `https://your-frontend-app.vercel.app` (you'll update this later)

## Step 2.5: Deploy the Backend

1. Review all settings
2. Click **"Create Web Service"**
3. **Wait for deployment** (takes 2-5 minutes)

### What Happens During Deployment:
1. Render clones your repository
2. Navigates to the `backend` folder
3. Runs `pip install -r requirements.txt`
4. Starts the server with `uvicorn main:app --host 0.0.0.0 --port $PORT`

## Step 2.6: Get Your Backend URL

Once deployment is complete:

1. Look at the top of your service page
2. You'll see a URL like: `https://hrms-lite-backend.onrender.com`
3. **Copy this URL** - you'll need it for the frontend

## Step 2.7: Test Your Backend APIs

Open these URLs in your browser to verify:

### Health Check
```
https://hrms-lite-backend.onrender.com/health
```
**Expected Response:**
```json
{"status": "healthy", "database": "connected", "version": "1.0.0"}
```

### API Documentation (Swagger UI)
```
https://hrms-lite-backend.onrender.com/docs
```
You should see the interactive API documentation.

### Get Employees (Empty at first)
```
https://hrms-lite-backend.onrender.com/employees
```
**Expected Response:**
```json
{"employees": [], "total": 0}
```

✅ **Checkpoint:** Backend is deployed and working!

---

## 🔧 Backend Troubleshooting

### Error: "Build failed"

**Cause:** Usually missing dependencies or wrong root directory

**Fix:**
1. Check that **Root Directory** is set to `backend`
2. Verify `requirements.txt` exists in the `backend` folder
3. Check the build logs for specific errors

### Error: "Port already in use" or "Address already in use"

**Cause:** Wrong start command

**Fix:**
Make sure your start command is exactly:
```
uvicorn main:app --host 0.0.0.0 --port $PORT
```
Note: `$PORT` is a variable Render sets automatically

### Error: "Application failed to respond"

**Cause:** App is not binding to the correct host/port

**Fix:**
1. Ensure `--host 0.0.0.0` is in the start command (binds to all interfaces)
2. Ensure `--port $PORT` is used (Render assigns the port)

### Error: "Module not found"

**Cause:** Missing package in requirements.txt

**Fix:**
Add the missing package to `requirements.txt` and redeploy

### Database Resets on Redeploy

**Note:** SQLite on Render is **ephemeral** (temporary). Data is lost on redeploy.

For production, consider using:
- Render PostgreSQL (paid)
- Supabase (free tier available)
- PlanetScale (free tier available)

For demo/testing purposes, SQLite is fine.

---

# PART 3: FRONTEND DEPLOYMENT (VERCEL)

## Step 3.1: Sign Up / Log In to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Select **"Continue with GitHub"** (recommended)
4. Authorize Vercel to access your GitHub

## Step 3.2: Import Your Project

1. From the Vercel Dashboard, click **"Add New..."**
2. Select **"Project"**
3. Find your **HRMS-Lite** repository
4. Click **"Import"**

## Step 3.3: Configure the Project

### Basic Settings

Fill in these settings:

| Setting | Value |
|---------|-------|
| **Project Name** | `hrms-lite` (or any name you prefer) |
| **Framework Preset** | `Vite` (should auto-detect) |
| **Root Directory** | Click **"Edit"** → Enter `frontend` → Click **"Continue"** |

### ⚠️ Important: Root Directory

Just like Render, you MUST set the **Root Directory** to `frontend`.

Click on **"Root Directory"** → **"Edit"** → Type `frontend` → **"Continue"**

### Build & Output Settings

These should auto-detect for Vite:

| Setting | Value |
|---------|-------|
| **Build Command** | `npm run build` (default) |
| **Output Directory** | `dist` (default) |
| **Install Command** | `npm install` (default) |

## Step 3.4: Configure Environment Variables

This is the **CRITICAL STEP** to connect frontend to backend!

1. Scroll down to **"Environment Variables"**
2. Add this variable:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://hrms-lite-backend.onrender.com` |

⚠️ **Important:**
- Replace with YOUR actual Render backend URL
- Do NOT add a trailing slash (`/`) at the end
- The variable MUST start with `VITE_` for Vite to recognize it

## Step 3.5: Deploy

1. Review all settings
2. Click **"Deploy"**
3. Wait for deployment (takes 1-2 minutes)

### What Happens During Deployment:
1. Vercel clones your repository
2. Navigates to the `frontend` folder
3. Runs `npm install`
4. Runs `npm run build`
5. Deploys the `dist` folder

## Step 3.6: Get Your Frontend URL

Once deployed:

1. You'll see a success message with confetti! 🎉
2. Your URL will be something like: `https://hrms-lite.vercel.app`
3. Click **"Go to Dashboard"** to see your project

## Step 3.7: Test Your Frontend

1. Open your frontend URL in a browser
2. You should see:
   - The HRMS Lite header with navigation
   - Employee Management page
   - Add Employee form
   - Employee table (empty initially)

3. Try adding an employee:
   - Employee ID: `EMP001`
   - Full Name: `Test User`
   - Email: `test@example.com`
   - Department: `IT`
   - Click **"Add Employee"**

4. If successful, the employee appears in the table!

✅ **Checkpoint:** Frontend is deployed and connected to backend!

---

## 🔧 Frontend Troubleshooting

### Error: "Network Error" when adding employee

**Cause:** Frontend cannot connect to backend

**Fixes:**
1. Check `VITE_API_URL` is set correctly in Vercel
2. Ensure there's no trailing slash in the URL
3. Verify backend is running (check the `/health` endpoint)
4. Check for CORS errors in browser console

### Error: "CORS policy" error in browser console

**Cause:** Backend is blocking frontend requests

**Fix:**
1. Go to Render dashboard
2. Add/update environment variable:
   - **Key:** `CORS_ORIGINS`
   - **Value:** `https://your-frontend.vercel.app`
3. Redeploy the backend (click "Manual Deploy")

### Changes not showing after redeploy

**Cause:** Browser caching

**Fix:**
1. Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. Or open in incognito/private window

### Error: "Module not found" during build

**Cause:** Missing npm package

**Fix:**
1. Check all imports in your React files
2. Ensure all packages are in `package.json`
3. Redeploy

### Environment Variable Not Working

**Cause:** Variable name doesn't start with `VITE_`

**Fix:**
1. In Vercel, ensure the variable is named `VITE_API_URL` (not `API_URL`)
2. After changing environment variables, you MUST **redeploy**:
   - Go to Deployments tab
   - Click the three dots (⋮) on the latest deployment  
   - Select "Redeploy"

---

# PART 4: POST-DEPLOYMENT CONFIGURATION

## Step 4.1: Update CORS on Backend (If needed)

If you're getting CORS errors:

1. Go to **Render Dashboard**
2. Select your `hrms-lite-backend` service
3. Go to **"Environment"** tab
4. Add/Update:
   ```
   CORS_ORIGINS=https://your-frontend.vercel.app
   ```
5. The service will auto-redeploy

**Note:** Our backend currently allows all origins (`*`), so this step may not be needed.

## Step 4.2: Custom Domain (Optional)

### For Vercel (Frontend):
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### For Render (Backend):
1. Go to Service Settings
2. Add custom domain
3. Update DNS records

---

# PART 5: FINAL DEPLOYMENT CHECKLIST

Use this checklist to verify everything is working:

## Backend Checklist

- [ ] **Health endpoint works:**
  ```
  https://YOUR-BACKEND.onrender.com/health
  ```
  Returns: `{"status": "healthy", ...}`

- [ ] **Swagger docs load:**
  ```
  https://YOUR-BACKEND.onrender.com/docs
  ```
  Shows interactive API documentation

- [ ] **Employees endpoint works:**
  ```
  https://YOUR-BACKEND.onrender.com/employees
  ```
  Returns: `{"employees": [...], "total": n}`

## Frontend Checklist

- [ ] **Homepage loads** without errors
- [ ] **Shows HRMS Lite header** with navigation
- [ ] **No console errors** (press F12 → Console tab)

## Integration Checklist

- [ ] **Add Employee works:**
  1. Fill the form
  2. Click "Add Employee"
  3. Employee appears in table ✓

- [ ] **Delete Employee works:**
  1. Click "Delete" on an employee
  2. Confirm deletion
  3. Employee removed from table ✓

- [ ] **Mark Attendance works:**
  1. Go to Attendance tab
  2. Select an employee
  3. Select date and status
  4. Click "Mark Attendance"
  5. Attendance appears in records ✓

- [ ] **View Attendance works:**
  1. Go to Attendance tab
  2. Select employee in "View Attendance For"
  3. Attendance records display ✓

---

# 📝 Quick Reference Card

## Your Live URLs

| Service | URL |
|---------|-----|
| **Frontend** | `https://hrms-lite.vercel.app` |
| **Backend** | `https://hrms-lite-backend.onrender.com` |
| **API Docs** | `https://hrms-lite-backend.onrender.com/docs` |

## Important Commands

### Redeploy Backend (Render)
1. Go to Render Dashboard → Your Service
2. Click "Manual Deploy" → "Deploy latest commit"

### Redeploy Frontend (Vercel)
1. Go to Vercel Dashboard → Your Project → Deployments
2. Click ⋮ on latest → "Redeploy"

### Push Code Updates
```bash
git add .
git commit -m "Your message"
git push
```
Both Render and Vercel will auto-deploy on `git push`!

---

# 🎉 Congratulations!

You have successfully deployed your HRMS Lite application!

**Your Live Application:**
- Frontend: `https://hrms-lite.vercel.app`
- Backend API: `https://hrms-lite-backend.onrender.com`
- API Documentation: `https://hrms-lite-backend.onrender.com/docs`

---

## 📞 Need Help?

If you encounter issues:

1. **Check the logs:**
   - Render: Service → Logs tab
   - Vercel: Project → Deployments → Click deployment → View logs

2. **Common Issues:**
   - Root directory not set
   - Environment variable typos
   - CORS configuration

3. **Resources:**
   - [Render Documentation](https://render.com/docs)
   - [Vercel Documentation](https://vercel.com/docs)
   - [FastAPI Documentation](https://fastapi.tiangolo.com)
