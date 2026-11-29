const mongoose = require("mongoose")

// creating a schema 
const noteschema = new mongoose.Schema({
    title: String,
    description: String,
})

// creating model
const notemodel = mongoose.model("note", noteschema)

module.exports = notemodel