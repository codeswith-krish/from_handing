const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require('path');

const app = express();
const PORT = 3000;


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));


// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/schoolDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Import model
const Admission = require("./models/admission");

app.get('/admission',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','views','index.html'));
});

// POST route (form submit)
app.post("/admission", async (req, res) => {
    try {
        const newAdmission = new Admission(req.body);
        await newAdmission.save();

        res.redirect('/admission');
    } catch (error) {
        res.status(500).send("Error saving data ❌");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});