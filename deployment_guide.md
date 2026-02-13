# Deployment Guide for AI Code Reviewer

This guide covers how to deploy the AI Code Reviewer application using **Render** for the backend and **Vercel** for the frontend.

## Prerequisites
- GitHub account
- Render account
- Vercel account
- MongoDB Atlas account (for production database)

## 1. Backend Deployment (Render)

1.  **Push code to GitHub**: Ensure your project is pushed to a GitHub repository.
2.  **Create a New Web Service**:
    - Log in to Render.
    - Click **New +** -> **Web Service**.
    - Connect your GitHub repository.
3.  **Configure Service**:
    - **Name**: `ai-code-reviewer-api`
    - **Root Directory**: `backend` (Important!)
    - **Runtime**: `Node`
    - **Build Command**: `npm install`
    - **Start Command**: `node server.js`
4.  **Environment Variables**:
    - Scroll down to "Environment Variables" and add:
        - `PORT`: `10000` (or leave default)
        - `MONGODB_URI`: Your production MongoDB connection string (from Atlas).
        - `JWT_SECRET`: A strong random string.
        - `GEMINI_API_KEY`: Your Google Gemini API Key.
5.  **Deploy**: Click **Create Web Service**. Wait for the build to finish.
6.  **Copy URL**: Once deployed, copy the backend URL (e.g., `https://ai-code-reviewer-api.onrender.com`).

## 2. Frontend Deployment (Vercel)

1.  **Import Project**:
    - Log in to Vercel.
    - Click **Add New** -> **Project**.
    - Import the same GitHub repository.
2.  **Configure Project**:
    - **Framework Preset**: Vite
    - **Root Directory**: `frontend` (Click Edit and select the frontend folder).
3.  **Environment Variables**:
    - Vercel requires build-time environment variables for Vite.
    - Create a file `.env.production` in your `frontend` folder (locally) or add variables in Vercel dashboard.
    - **Note**: Since we hardcoded the API URL in `api.js` for development, we need to update it to use an environment variable.
    
    *Update `frontend/src/services/api.js`:*
    ```javascript
    const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    const api = axios.create({ baseURL });
    ```
    
    - In Vercel, add Environment Variable:
        - `VITE_API_URL`: `https://ai-code-reviewer-api.onrender.com/api` (The URL you copied from Render).
4.  **Deploy**: Click **Deploy**.

## 3. MongoDB Atlas Setup (if not already done)

1.  Create a Cluster (Shared Tier M0 is free).
2.  Create a Database User (Username/Password).
3.  Network Access -> Add IP Address -> Allow Access from Anywhere (`0.0.0.0/0`) for Render to connect.
4.  Get Connection String calling it `MONGODB_URI`.

## 4. Final Verification
- Open your Vercel app URL.
- Try to Register a new user.
- Try to Log in.
- Try to Review Code.
- If everything works, you are live!
