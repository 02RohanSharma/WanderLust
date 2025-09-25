# 🏡 WanderLust – Listings & Reviews Web Application

WanderLust is a full-stack web application for managing property listings and user reviews. It features secure authentication, data validation, file uploads, and a responsive interface for an enhanced user experience.

Built with Node.js, Express.js, MongoDB, and Mongoose, the application provides a seamless platform for users to explore, review, and manage listings efficiently.

---
## 🚀 Key Features
- User Authentication & Authorization using Passport.js
- CRUD Operations for property listings and user reviews
- Server-side Validation with Joi for secure and reliable input
- Flash messages and centralized error handling for improved UX
- Responsive UI with EJS templates, Bootstrap, HTML, CSS, and JavaScript
- Secure session & cookie management with httpOnly flags
- File Uploads using Multer and Cloudinary for images
- Interactive Maps with Mapbox and geolocation support

---
## 🛠️ Tech Stack

- Frontend: EJS, Bootstrap, HTML5, CSS3, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: Passport.js, passport-local-mongoose
express-session, connect-flash
- Validation: Joi
- File Storage: Cloudinary + Multer
- Geospatial Mapping: Mapbox, GeoJSON

---
## 📌 Features & Implementation Details

**Authentication & Authorization**
- Passport.js manages user login/signup sessions.
- passport-local-mongoose handles password hashing, salting, and authentication automatically.
- Useful instance methods: User.register(), User.authenticate(), setPassword().
- req.isAuthenticated() protects routes (create/edit/delete listings & reviews).
req.login() auto-logs in users after signup.

**Form Handling & File Uploads**
- File uploads handled via Multer with enctype="multipart/form-data".
- Uploaded files stored on Cloudinary, ensuring optimized storage and access.

**Maps & Geolocation**
- Mapbox integration for dynamic, interactive maps.
- Forward Geocoding: Converts addresses into geographic coordinates.
- GeoJSON in Mongoose: Stores and queries geospatial data ({ type: "Point", coordinates: [lng, lat] }).
- Longitude comes first in all geospatial representations.

**Flash Messages & Sessions**
- express-session manages sessions with secure cookies (httpOnly: true).
- connect-flash displays user-friendly messages after actions (success, error).

**Deployment**
- Hosted database using MongoDB Atlas for remote access.
- Application deployed on Render for live usage.
- Environment variables managed with dotenv to secure API keys and credentials.

--- 
## 🌐 Usage
- Sign up or log in as a user.
- Browse listings, add reviews, and rate properties.
- Upload images for listings directly from the browser.
- View locations on interactive maps with geocoding support.

---
## ⭐ Highlights
- Full-stack CRUD web app with authentication and authorization
- Secure and validated input using Joi
- Interactive geolocation features using Mapbox
- Cloud-based image storage via Cloudinary
- Responsive UI optimized for all devices