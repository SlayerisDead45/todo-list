# Todo List Backend

Simple backend built with Node.js, Express and MongoDB.

## Setup

1. Install packages:
npm install

2. Create a .env file and add your MongoDB connection string:
MONGO_URI=Myconnectionstring
PORT=5000

3. Run the server:
npm start

## API Endpoints

GET    /api/tasks       - get all tasks
GET    /api/tasks/:id   - get one task
POST   /api/tasks       - create a task
PUT    /api/tasks/:id   - update a task
DELETE /api/tasks/:id   - delete a task

## Challenges

- connecting mongodb took some time to get the connection string right
- had to use cors so the react frontend could talk to the backend
- Could'nt test using postman , so used thunder client its equivalent , which is an extension available in vs code . 
