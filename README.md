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


5\. POSTMAN COLLECTION LINK: https://drive.google.com/file/d/1Zx2TlYgIskMbe--1FnGevp7F7x2rKsDq/view?usp=sharing