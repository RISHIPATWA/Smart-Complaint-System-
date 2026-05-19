# Smart Complaint Management System

A full-stack MERN application for managing complaints with AI-powered analysis and automated responses.

## Features

- **User Authentication**: JWT-based secure login/registration system
- **Complaint Registration**: Submit complaints with detailed information
- **Complaint Tracking**: View and filter all complaints by category, status, and location
- **AI Analysis**: Automatic priority detection, department recommendation, and response generation
- **Status Management**: Update complaint status (Pending, In Progress, Resolved, Rejected)
- **Real-time Updates**: Instant status updates and notifications
- **Search & Filter**: Advanced search by location and filter by category/status

## Project Structure

```
ESE_AIFSD/
├── backend/
│   ├── models/
│   │   ├── Complaint.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── complaints.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── complaintController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Register.js
    │   │   ├── Login.js
    │   │   ├── ComplaintForm.js
    │   │   ├── ComplaintList.js
    │   │   └── ComplaintDetail.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── App.js
    │   ├── index.js
    │   ├── App.css
    │   └── index.css
    ├── public/
    │   └── index.html
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ESE_AIFSD
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/smart-complaint-db
JWT_SECRET=your-secret-key-change-this-in-production
PORT=5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running on your local machine or update the `MONGODB_URI` in backend/.env to use MongoDB Atlas.

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Complaints

- `POST /api/complaints` - Create a new complaint
- `GET /api/complaints` - Get all complaints (with filters)
- `GET /api/complaints/search?location=xxx` - Search by location
- `GET /api/complaints/:id` - Get single complaint details
- `PUT /api/complaints/:id` - Update complaint status (requires auth)
- `DELETE /api/complaints/:id` - Delete complaint (requires auth)
- `POST /api/complaints/ai/analyze` - AI analysis of complaint

### Sample Request Body (Create Complaint)

```json
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area.",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
```

## AI Features

The system includes AI-powered analysis for:

1. **Priority Detection**: Automatically assigns priority (High/Medium/Low) based on complaint content
2. **Department Recommendation**: Suggests the appropriate department based on category
3. **Complaint Summary**: Generates a concise summary of the complaint
4. **Auto-generated Response**: Creates an automated response for the user

## Key Changes to Run the Project

### Backend Changes Required:

1. **Install Dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables:**
   - Copy `.env.example` to `.env`
   - Update `MONGODB_URI` with your MongoDB connection string
   - Set a secure `JWT_SECRET`

3. **Start MongoDB:**
   - Ensure MongoDB is running locally or use MongoDB Atlas

### Frontend Changes Required:

1. **Install Dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **API URL Configuration:**
   - The frontend is configured to use `http://localhost:5000` for API calls
   - Update API URLs in component files if deploying to a different domain

## Deployment on Render

### Backend Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `node server.js`
5. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: Your secret key
   - `PORT`: 5000 (or any available port)

### Frontend Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm install && npm run build`
4. Set start command: `serve -s build -l 3000`
5. Add environment variable:
   - `REACT_APP_API_URL`: Your backend Render URL

## Usage

1. **Register**: Create a new account on the registration page
2. **Login**: Sign in with your credentials
3. **File Complaint**: Navigate to "File Complaint" and submit your complaint
4. **View Complaints**: Browse all complaints with filtering options
5. **AI Analysis**: Click "AI Analyze" to see priority, department, and auto-response
6. **Update Status**: (Admin only) Update complaint status from the detail page

## Technology Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **Deployment**: Render

## License

ISC

## Author

Smart Complaint Management System Team
