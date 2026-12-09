import express from "express"
import { Prisma } from "@prisma/client";
import {authenticateToken} from "../middleware/token.js"


const router = express.Router();

router.get("/", authenticateToken, async(req, res) => {

    try {
        
        //Get The logged user Appointments

        const appointments = await Prisma.Appointment.findMany({
            where: {
                userId: req.user.id
            }
        })

        res.status(200).json(appointments)


    } catch (err) {
        return 
    }
})


// Create Appointment 

router.post("/appointments", async (req, res) => {

    try {
        // Step 1 : Get info 
        const {userId, shopId, date, startTime, endTime, service, note, status} = req.body

        //
        const newAppointment = await Prisma.task.create({
            data: {
                userId, shopId, date, startTime, endTime, service, note, status
            },
            select: {
                userId: true,
                 shopId: true,
                  date: true,
                   startTime: true,
                    endTime: true,
                     service: true, 
                     note: true, 
                     status: true
            }
        })


        // Return the Appointment
        res.status(201).json({
            status: "Success",
            message: "Appointment is booked successfully",
            appointments: newAppointment
        })



    } catch(error) {
        res.status(400).json({error: error.message})

    }
});


// Update The Appointment




export default router



