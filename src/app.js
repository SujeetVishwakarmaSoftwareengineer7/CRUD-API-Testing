const express = require("express");
const notemodel = require("./models/note.model")


const app = express();
app.use(express.json()) // creating midddleware if not create req.body me data hi aaega

// post /notes => create a note
// get /notes => get all notes
// delete /notes/:id => delete a note
// patch /notes/:id => update a note

app.post("/notes", async (req, res) => {
    
    const data = req.body // { title , description}

    // creating model
    await notemodel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: "note created"
    })
})

app.get('/notes', async(req, res) => {
    const notes = await notemodel.find() // return array []

    res.status(200).json({
        message: "notes fetched succcesfully",
        notes: notes
    })
})

// delete API with user id
app.delete("/notes/:id", async(req, res) => {
    // dinding id 
    const id = req.params.id

    await notemodel.findOneAndDelete({
        _id: id // find id 
    })

    res.status(201).json({
        message: "note deleted successfully"
    })

})

// patch API  update something on database 
app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id
    const description = req.body.description

    await notemodel.findOneAndUpdate({ _id: id } , { description: description })

    res.status(200).json({
        message: "Note updates successfully"
    })
})

module.exports = app;