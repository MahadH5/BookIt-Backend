import express from 'express';


const app = express()

const port = process.env.PORT || 3000 

// Home Api

app.get("/", (req, res) => {

    res.json({message: "Welcome"})

})

app.listen(port, () => {
    console.log("The server is ON")
})