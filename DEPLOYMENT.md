# Deployment Guide for Resume Builder Application

This guide covers deploying the Resume Builder application to production using Render (backend) and Vercel (frontend).

## Prerequisites

1. GitHub account with your code pushed
2. MongoDB Atlas account (free tier available)
3. Render account (free tier available)
4. Vercel account (free tier available)

---

## Part 1: Setting Up MongoDB Atlas

### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new project

### Step 2: Create a Cluster
1. Click "Build a Database"
2. Select "FREE" tier (M0 Sandbox)
3. Choose your cloud provider and region
4. Click "Create Cluster"

### Step 3: Configure Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Create a username and password (save these!)
4. Set privileges to "Read and write to any database"
5. Click "Add User"

### Step 4: Configure Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" and click "Connect" on your cluster
2. Select "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user's password
5. Replace `<dbname>` with `resume_builder`

Example:
```
mongodb+srv://username:password@cluster.xxxxx.mongodb.net/resume_builder?retryWrites=true&w=majority
```

---

## Part 2: Deploying Backend to Render

### Step 1: Push Code to GitHub
Ensure your code is pushed to a GitHub repository.

### Step 2: Create Render Account
1. Go to [Render](https://render.com)
2. Sign up with your GitHub account

### Step 3: Create Web Service
1. Click "New" → "Web Service"
2. Connect your GitHub repository
3. Configure the service:
   - **Name**: `resume-builder-api`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

### Step 4: Add Environment Variables
Click "Advanced" → "Add Environment Variable" for each:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `5000` |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | A long random string (use a password generator) |
| `JWT_EXPIRE` | `7d` |
| `FRONTEND_URL` | `https://your-app.vercel.app` (update after Vercel deploy) |

### Step 5: Add Puppeteer Support (for PDF generation)
Add a `render.yaml` file in your backend directory or use Dockerfile.

For Render, add this environment variable:
```
PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome-stable
```

And add this to your Build Command:
```bash
npm install && apt-get update && apt-get install -y chromium
```

Or create a `render.yaml`:
```yaml
services:
  - type: web
    name: resume-builder-api
    runtime: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
```

### Step 6: Deploy
1. Click "Create Web Service"
2. Wait for the build to complete
3. Copy your service URL (e.g., `https://resume-builder-api.onrender.com`)

---

## Part 3: Deploying Frontend to Vercel

### Step 1: Create Vercel Account
1. Go to [Vercel](https://vercel.com)
2. Sign up with your GitHub account

### Step 2: Import Project
1. Click "Add New" → "Project"
2. Import your GitHub repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Step 3: Add Environment Variables
Add this environment variable:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://resume-builder-api.onrender.com/api` |

### Step 4: Deploy
1. Click "Deploy"
2. Wait for the build to complete
3. Copy your deployment URL (e.g., `https://resume-builder.vercel.app`)

### Step 5: Update Backend CORS
Go back to Render and update the `FRONTEND_URL` environment variable with your Vercel URL.

---

## Part 4: Final Configuration

### Update Environment Variables
1. In Render, update `FRONTEND_URL` to your Vercel URL
2. In Vercel, verify `VITE_API_URL` points to your Render URL

### Test the Application
1. Visit your Vercel URL
2. Create an account
3. Create a resume
4. Download as PDF

---

## Troubleshooting

### Common Issues

#### Backend won't start
- Check MongoDB connection string
- Verify all environment variables are set
- Check Render logs for errors

#### Frontend can't connect to backend
- Verify `VITE_API_URL` is correct
- Check CORS settings in backend
- Ensure backend is running

#### PDF generation fails
- Puppeteer needs Chromium installed
- On Render, use the Docker image with Chrome
- Check Puppeteer executable path

### Debug Commands

Check backend health:
```bash
curl https://your-api.onrender.com/api/health
```

### Render Docker Option (for PDF support)

If PDF generation fails, create a `Dockerfile` in the backend:

```dockerfile
FROM node:18

# Install Chrome dependencies
RUN apt-get update && apt-get install -y \
    chromium \
    --no-install-recommends \
    && rm -rf /var/lib/apt/lists/*

# Set Puppeteer env
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

EXPOSE 5000
CMD ["npm", "start"]
```

Then in Render, select "Docker" as the environment instead of "Node".

---

## Security Checklist

- [ ] Strong JWT_SECRET (32+ characters)
- [ ] MongoDB user with minimal permissions
- [ ] HTTPS enabled (automatic on Render/Vercel)
- [ ] CORS configured for your frontend domain only
- [ ] Environment variables not in code

---

## Cost Estimates (Free Tier)

| Service | Free Tier Limits |
|---------|------------------|
| MongoDB Atlas M0 | 512MB storage |
| Render Free | Spins down after 15min inactivity |
| Vercel Free | 100GB bandwidth/month |

For production use, consider upgrading to paid tiers for better performance.

---

## Next Steps

1. Add custom domain
2. Set up CI/CD pipeline
3. Add monitoring (Sentry, LogRocket)
4. Implement rate limiting
5. Add email verification
6. Set up automated backups

---

## Support

If you encounter issues:
1. Check the console logs (browser + server)
2. Review Render/Vercel deployment logs
3. Verify all environment variables
4. Test API endpoints with Postman/curl
