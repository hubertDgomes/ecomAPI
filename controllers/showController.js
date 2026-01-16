const userSchema = require("../models/userSchema")

const showController = async(req,res)=>{
    const allData = await userSchema.find()
    res.json({allData})
}

module.exports = showController