Smart Device Management Platform Backend

This repository contains the backend service for a simplified Smart Device Management . It provides APIs for user authentication, device management, and basic data analytics for smart devices.

🚀 Setup Instructions

Follow these steps to get the project up and running on your local machine.

Prerequisites

Node.js (v14.x or higher recommended)

npm (Node Package Manager)

MongoDB instance (local or cloud-based like MongoDB Atlas)

Git

1\. Clone the Repository

git clone https://github.com/Krishan9716922826/Smart-Device-Management-System

cd backend # Or whatever your project folder is named





2\. Install Dependencies

Navigate to the project directory and install all required Node.js packages:

npm install





3\. Environment Configuration

Create a .env file in the root directory of the project. This file will store your sensitive information and configuration variables.

\# .env file



PORT=3000

MONGODB\_URI=mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/<database-name>?retryWrites=true\&w=majority

JWT\_SECRET=your\_super\_secret\_key\_that\_is\_long\_and\_random





PORT: The port your Express server will run on.

MONGODB\_URI: Your MongoDB connection string. Replace <username>, <password>, <cluster-name>, and <database-name> with your actual MongoDB credentials and cluster details.

JWT\_SECRET: A strong, random string used for signing JWTs. You can generate one using node -e "console.log(require('crypto').randomBytes(32).toString('hex'))".

4\. Start the Server

Once the dependencies are installed and the .env file is configured, you can start the backend server:

node server.js





You should see messages indicating successful MongoDB connection and that the server is running (e.g., "Connected to MongoDB" and "Server is running on http://localhost:3000").

📚 API Documentation

The API provides endpoints for User Management, Device Management, and Data \& Analytics. All protected routes require a JSON Web Token (JWT) in the Authorization header with a Bearer prefix (e.g., Bearer <your\_jwt\_token>).

Base URL

http://localhost:3000 (or your configured PORT)

1\. User Management

Endpoint

Method

Description

Request Body (Example)

Success Response (Example)

/auth/signup

POST

Create a new user account.

{ "name": "John Doe", "email": "john@example.com", "password": "SecurePass123", "role": "user" }

{ "success": true, "message": "User registered successfully" }

/auth/login

POST

Authenticate user and return JWT.

{ "email": "john@example.com", "password": "SecurePass123" }

{ "success": true, "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "user": { "id": "u1", "name": "John Doe", "email": "john@example.com", "role": "user" } }



2\. Device Management (Protected Routes)

All routes require a valid JWT in the Authorization: Bearer <token> header.

Endpoint

Method

Description

Request Body (Example)

Success Response (Example)

Query Parameters (Optional)

/devices

POST

Register a new smart device.

{ "name": "Living Room Light", "type": "light", "status": "active" }

{ "success": true, "device": { "id": "d1", "name": "Living Room Light", "type": "light", "status": "active", "last\_active\_at": "2025-08-17T10:15:30Z", "owner\_id": "u1" } }

N/A

/devices

GET

List all devices owned by the authenticated user.

N/A

{ "success": true, "devices": \[...] }

type=<string>, status=<string> (e.g., ?type=light\&status=active)

/devices/:id

PATCH

Update details of a specific device.

{ "status": "inactive" }

{ "success": true, "device": { ...updated device object... } }

N/A

/devices/:id

DELETE

Remove a device.

N/A

{ "success": true, "message": "Device deleted successfully" }

N/A

/devices/:id/heartbeat

POST

Record a heartbeat for a device, updating last\_active\_at.

{ "status": "active" }

{ "success": true, "message": "Device heartbeat recorded", "last\_active\_at": "2025-08-17T10:15:30Z" }

N/A



3\. Data \& Analytics (Protected Routes)

All routes require a valid JWT in the Authorization: Bearer <token> header.

Endpoint

Method

Description

Request Body (Example)

Success Response (Example)

Query Parameters (Optional)

/devices/:id/logs

POST

Create a new log entry for a device.

{ "event": "units\_consumed", "value": 2.5 }

{ "success": true, "message": "Log entry created" }

N/A

/devices/:id/logs

GET

Fetch the latest log entries for a device.

N/A

{ "success": true, "logs": \[ { "id": "l1", "event": "units\_consumed", "value": 2.5, "timestamp": "2025-08-17T08:00:00Z" }, { "id": "l2", "event": "units\_consumed", "value": 1.2, "timestamp": "2025-08-17T09:00:00Z" } ] }

limit=<number>

/devices/:id/usage

GET

Get aggregated usage data for a device over a specific range.

N/A

{ "success": true, "device\_id": "d2", "total\_units": 15.7 }

range=24h







