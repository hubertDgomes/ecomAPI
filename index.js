const express = require("express")
const dbConnector = require("./databases/dbConnector")
const app = express()
const routes = require("./routes/apiRoutes.js")
const mongoose = require("mongoose")

app.use(express.json())


app.get("/",(req , res) => {
    res.send("The server is running!")
})

dbConnector()
app.use("/api", routes)

app.listen(3000 , ()=>{
    console.log("The serve is running at http://localhost:3000/");
})