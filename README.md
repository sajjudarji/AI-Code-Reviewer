# AI Code Reviewer

A production-ready AI-powered code review application built with MERN stack and Google Gemini AI.

## Features
- **Authentication**: Secure JWT-based Register & Login.
- **AI Code Review**: Analyze code for errors, best practices, security issues, and get refactored versions using Google Gemini.
- **Monaco Editor**: Professional code editing experience.
- **Dashboard**: View history of past reviews.
- **Admin Panel**: Manage users and reviews.
- **Responsive Review Results**: Tabbed interface for organized feedback.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Material Tailwind, Monaco Editor, Axios.
- **Backend**: Node.js, Express, MongoDB, Mongoose.
- **AI**: Google Generative AI (Gemini).
- **Authentication**: JWT, bcryptjs.

## Getting Started

### Prerequisites
- Node.js installed.
- MongoDB installed locally or Atlas URI.
- Google Gemini API Key.

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repo-url>
    cd ai-code-reviewer
    ```

2.  **Backend Setup**
    ```bash
    cd backend
    npm install
    # Create .env file with PORT, MONGODB_URI, JWT_SECRET, GEMINI_API_KEY
    npm start
    ```

3.  **Frontend Setup**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

4.  **Navigate to** `http://localhost:5173`

## Folder Structure
- `backend/`: API Server
- `frontend/`: React Application
    - `src/components`: UI Components
    - `src/pages`: App Pages
    - `src/services`: API Integration
    - `src/context`: State Management

## Deployment
See `deployment_guide.md` for instructions on deploying to Render and Vercel.
