import express from 'express';
import authRoute from "./routes/authRoute.js"
import clientRoute from "./routes/clientRoute.js"
import appointmentRoute from "./routes/appointmentRoute.js"
import shopRoute from "./routes/shopRoute.js"
import bodyParser from "body-parser"
import { authenticateToken } from './middleware/token.js';
import cors from 'cors';

// Initialize Express app
const app = express()
const port = process.env.PORT || 3000 

// GET, PUT, POST , DELETE  = CRUD OPERATION ( CREATE, READ, UPDATE, DELETE)
// REQ =  REQUEST, RES =  RESPONSE

// Middleware
app.use("/{*path}",cors());  // Enable Cors for all routes
app.use(bodyParser.json()); // Parse Json request bodies
app.use(bodyParser.urlencoded({ extended: true})); // Parse URL-Encoded bodies

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true }))


// Routes
app.use("/api/client", clientRoute)
app.use("/api/appointments", appointmentRoute)
app.use("/api/auth", authRoute)

// Protect Route example
app.get("/api/protected", authenticateToken, (req, res) => {
    res.json({
        success: true,
        message: "This is protected route",
        user: req.user
    })
})

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Something went wrong!",
        error: process.env.NODE_ENV === "development" ? err.message : {}
    })
})


// Error Handling Undefined Routes (404)
app.use("/{*path}", (req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    })
})

// Home Api
app.get("/", (req, res) => {

    res.json({message: "Welcome"})

})

app.listen(port, () => {
    console.log("The server is ON")
})