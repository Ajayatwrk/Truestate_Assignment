Title
Retail Sales Dashboard Backend
(Node.js, Express, MongoDB)

Overview
This backend service provides the API layer for the Retail Sales Dashboard assignment. It enables efficient querying of large retail datasets through search, multi-criteria filtering, sorting, and pagination. MongoDB is used as the primary data store due to its scalability and flexible document structure.

The backend is designed with a modular architecture consisting of controllers, services, models, routes, and utility modules.

Requirements
Node.js (v18 or later)
NPM (v8 or later)
MongoDB Atlas account or a local MongoDB instance
Retail sales dataset in CSV format

Tech Stack
Node.js
Express.js
MongoDB Atlas
Mongoose
dotenv
cors

Dependencies
The project uses the following dependencies:

express
mongoose
dotenv
cors
csvtojson
nodemon (dev)

Run the following command to install all dependencies:

npm install

Project Structure
The backend follows a clear and modular structure:

backend/
src/
index.js
routes/
Routes.js
controllers/
Controller.js
services/
Service.js
models/
Sale.js
utils/
loadData.js - //Use once for  uploading data into MongoDB
data/
retail_sales_dataset.csv
.env
package.json
README.md

Environment Variables
Create a .env file inside backend/ with the following:

PORT=4000
MONGODB_URI=<your-mongodb-connection-string>

Replace the placeholder with your actual connection string from MongoDB Atlas.

Else If you want to use MongoDB Compass and Manually import Date to instead of using LoadData in our code Just Follow This and avoid using LoadData-

//*Database Setup
The CSV dataset must be imported into MongoDB prior to starting the backend. Recommended methods:

Using MongoDB Compass

Open MongoDB Compass

Connect to your cluster

Select database

Create a collection named sales

Click Import Data

Select CSV file

Map field types

Import

Using mongoimport CLI

mongoimport --uri "<MONGODB_URI>" --collection sales --type csv --headerline --file retail_sales_dataset.csv

After import, the sales collection will contain all dataset documents. *//

Starting the Server
To run the backend in development mode:

npm run dev

To run the backend in production mode:

npm start

The server will run on the port specified in .env.

API Endpoint
GET /api/sales
Retrieves paginated sales data with server-side filtering, search, and sorting.

Supported Query Parameters
search
region
gender
ageMin
ageMax
category
tags
payment
startDate
endDate
sortBy
order
page
pageSize