//  we have the server.js file where we take the or make the express servern  
//  firstly i install express -> npm install express   
//  we also need a nodemon -> that automatically starts a server when changes is happen   -> npm install nodemon
//  now what you will start the writing stript in the package.json that helps to start a server 

//   "start" : "node server.js",
//   "dev" : "nodemon server.js"

// now run server -> npm run dev


// Now we make an express server 


const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnection");

const dotenv = require("dotenv").config();
const app = express();
connectDb();
const port = process.env.PORT || 5000;
// here what i do  sownload an thunder.client  where we check api , Now we make an different folder for the handling routes

// this is the middleware this provide the parser that helps to take the data from the client 
app.use(express.json());


// this acts as an middleware
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler);


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

//  download an thunder client -> from the externsion