const express = require('express');
const cors = require("cors")
const app = express();

require("dotenv").config();
const port = process.env.PORT;

app.use(cors())
app.use(express.json())

const myusers = require("./users.json");

//function for checking user id pass
const checks = (user) => {
    const { name, password } = user;

    const find = myusers.find(u => u.name === name && u.password === password);

    if(find){
        return {"success": true, "message": "User credentials verified"}
    }else{
        return {"success": false, "message": "Incorrect User credentials"}
    } 
}

app.post("/login", (req, res) => {

    const { name, password } = req.body;

    if (!name || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Username and password required" 
        });
    }

    const result = checks(req.body);
    console.log(result)
    res.json(result);
})

// app.get("/login", (req, res) => {
//     myusers.map(u => {
//         console.log(u.name);
//     })
// })

app.listen(port, () => {
    console.log(`server started at port ${port}`)
})