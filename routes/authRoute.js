import express from 'express';
import { prisma} from "../lib/prisma.js"
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken"

const router = express.Router()


// Register Endpoint

router.post("/register", async(req, res) => {

    try {

    //Step1: Collect the user Data
    const { name, email, password , role } = req.body

    //Step2: Validate the Data
    if (!name && !email && !password && !role) {
        return res.status(400).json({
            status: "failed",
            message: "You are missing required field"
        });
    }

    //Step3: Check if the email already exists
     
    const userExists = await prisma.user.findUnique ({
        where: { email: email}

    })

    if (userExists) {
        return res.status(400).json({
            status: "failed",
            message: "This email is already taken",
        })
    }

    // Step4: Encrypt the password 

    const hashedPassword = await bcrypt.hash(password, 10)


    // Step5: Send the user info to the database using Prisma
    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role
        },
        select : {
            name: true,
            email: true,
            role: true
        }
    })

    // Step6: Return  the register

    res.status(201).json({
        status: "Success",
        message: "User registered successfully",
        user: newUser
    })


} catch (err) {

    // Handle errors
    return res.status(500).json({
        status: "failed",
        message: "failed register",
        error: error.message
    })
}


})




// Login Endpoint

router.post("/login", async(req, res) => {

    try {

    //Step1: Collect the user Data
    const {  email, password, role  } = req.body

    //Step2: Validate the Data
    if (!email && !password && !role) {
        return res.status(400).json({
            status: "failed",
            message: "You are missing required field"
        });
    }

    //Step3: Check if the email already exists
     
    const user = await prisma.user.findUnique ({
        where: { email: email}

    })

    if (!user) {
        return res.status(400).json({
            status: "failed",
            message: "This email doesn't exist",
        })
    }

    // Step4: Compare the provided and Encrypt password 

    const correctPassword = await bcrypt.compare(password, user.password)

    if (!correctPassword) {
        return res.status(401).json({
            success: false,
            message: "Invalid Password"
        })
    }


    // step5: Creating Token for User


    const token = jwt.sign(
        {name: user.name, userId: user.id, role: user.role},
        process.env.JWT_SECRET ,
        {expiresIn: "24h"}
    )

  // first remove password before returning user info
   const {password: _, ...userInfo } = user

    // Step6: Return  the User 

    res.status(200).json({
        status: "Success",
        data: {
            user: userInfo,
            token: token

        }
        
    })


} catch (err) {

    // Handle errors
    return res.status(500).json({
        status: "failed",
        message: "failed to login",
        error: error.message
    })
}


})



export default router