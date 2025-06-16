#SevaKart - Food Donation Platform

SevaKart is a full-stack web application for food donation, enabling donors to list surplus food and recipients to request it. Built with a React frontend, Node.js/Express.js backend, and MongoDB, it prioritizes scalability, security, and a responsive UI.SevaKart leverages a client-server architecture with RESTful APIs for data exchange. The frontend, built with React and Tailwind CSS, delivers a responsive SPA. The backend, powered by Node.js and Express.js, handles CRUD operations and authentication. MongoDB stores user, food, and request data with flexible schemas.

Key Features & Implementation

Authentication: JSON Web Tokens (JWT) secure endpoints. Middleware (middleware/auth.js) validates tokens for protected routes like /api/food and /api/requests.

Food Listing: Donors create food items via POST /api/food, stored in MongoDB’s Food collection (models/Food.js). Includes fields for type, quantity, and pickup location.

Request System: Recipients browse food via OrderFood.jsx, a React component fetching data from GET /api/food. Requests are submitted via POST /api/requests, linked to the Request model (models/Request.js).

Dashboards: Role-based dashboards (dashboard.jsx) use React Router for navigation. Donors view active donations; recipients track requests. State management via React hooks.

Real-Time Updates: Request statuses (pending, accepted, delivered) are updated via PATCH /api/requests/:id, reflected instantly in the UI using async API calls.

Responsive UI: Tailwind CSS ensures mobile-first design, with components like OrderFood.jsx optimized for accessibility and performance.

#Setup
Clone: git clone https://github.com/sneha390/sevakart.git

Install: npm install in backend and frontend.

Configure: Create backend/.env with:

MONGO_URI=mongodb_connection_string

JWT_SECRET=secret_key

PORT=5000

Run: npm start in backend (http://localhost:5000) and frontend (http://localhost:3000).

