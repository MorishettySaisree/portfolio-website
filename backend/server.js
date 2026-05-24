const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://saisreem:saisree123@cluster0.k27wdwe.mongodb.net/?appName=Cluster0")
.then(()=> console.log("MongoDB Connected"));
app.get("/", (req,res)=>{
    res.send("Portfolio Backend Running");
});

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
});