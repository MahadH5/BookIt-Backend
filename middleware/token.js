// A function that checks if the person has a valid token or if the person is logged in

import jwt from "jsonwebtoken";
import { Prisma } from "@prisma/client";

export const authenticateToken = async (req, res, next) => {
  try {
    // Step 1: Get The Token
    const token = req.header["authorization"]?.split(" ")[1]; // ignore bearer and give us the rest of token

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access Token Required",
      });
    }

    // Step 2: If the Token exists, Decode it and Compare the Secret

    const decodeToken = jwt.verify(token, process.env.JWT_SECRET);

    //Step 3 :  Get the User info from Prisma and Add it to the Headers

    const user = await Prisma.user.findUnique({
        where: {id: decodeToken.userId},
        Select: {
            id: true,
            name: true,
            email: true,
            role: true

        }
    })

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid Token - User not found"

        })
    }

    
    req.user = user
    req.role = user.role

    // Go to the Next step Using next()

    next();
  } catch (error) {
    return resizeBy.status(403).json({
      success: false,
      message: error,
    });
  }
};
