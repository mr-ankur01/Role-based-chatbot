# AI Chatbot with Knowledge Base

This is a full-stack application featuring a Role-Based AI Chatbot. It uses a **Node.js/Express** backend with MongoDB and a **React/Vite** frontend.

The chatbot works in two modes:
1.  **AI Mode**: Uses Google Gemini to answer questions based on the internal Knowledge Base.
2.  **Mock Mode**: If no API key is provided, it falls back to basic canned responses.

## Features

*   **Role-Based Access Control (RBAC)**: 'User' and 'Admin' roles.
*   **Authentication**: Secure Email/Password login with JWT.
*   **Admin Dashboard**: Manage Knowledge Base entries (Create, Read, Update, Delete).
*   **AI Chat**: Retrieval-Augmented Generation (RAG) using Google Gemini.
*   **Chat History**: Persistent chat history for users.

## Structure

*   `server/`: Backend Logic (Express, Mongoose)
*   `client/`: Frontend Application (React, Vite, CSS Modules)

## Getting Started

### Prerequisites

*   Node.js installed (v18+)

### 1. Backend Setup

1.  Navigate to the `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    Create a `.env` file in the `server` directory with the following content:

    ```env
    PORT=5000
    NODE_ENV=development
    MONGODB_URI=your_mongodb_atlas_connection_string
    JWT_SECRET=your_super_secret_jwt_key_here
    GEMINI_API_KEY=your_google_gemini_api_key_here
    ```
    > **Note**: Get your `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/).

4.  **Create Admin User** (Optional but recommended):
    Run the script to create an initial admin account:
    ```bash
    npm run create-admin -- admin@example.com admin123
    ```

5.  Start the server:
    ```bash
    npm run dev
    ```
    Server will run on `http://localhost:5000`.

### 2. Frontend Setup

1.  Navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    App will run on `http://localhost:5173`.

### 3. Usage

1.  Open your browser to `http://localhost:5173`.
2.  **Register** a new user account (defaults to 'User' role).
3.  **Login** to access the Chat interface.
4.  **Admin Access**:
    *   Login with the Admin credentials created in step 1.4.
    *   Navigate to `/admin` (or use the navigation link if available) to manage the Knowledge Base.
