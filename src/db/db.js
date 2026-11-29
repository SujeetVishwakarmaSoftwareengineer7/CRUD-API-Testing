const mongoose = require("mongoose")

// connect database rel clustur db connection
async function connectdb() {
    
    await mongoose.connect("mongodb+srv://yt:L!bavQ7B4qjR2d.@backend.hktncxe.mongodb.net/halley")

    console.log("connected to DB")

}

module.exports = connectdb