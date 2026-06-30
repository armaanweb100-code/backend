const express = require('express');
const cors = require("cors")
const app = express();

require("dotenv").config();
const port = process.env.PORT;

app.use(cors())
app.use(express.json())

//postgress
const { Client } = require("pg")
const con = new Client({
    host: "localhost",
    user: "postgres",
    port: 5432,
    password: "armaan",
    database: "first"
})
con.connect().then(() => console.log("connected to db"));


app.post('/signup',(req, res) => {
    const {name, password} = req.body;

    let query=`INSERT INTO armaan (name, password) VALUES ($1, $2)`;
    con.query(query, [name, password], (err, result) => {
        if(err){
            console.log(err)
        }else{
            console.log(result)
        }
    });
})


app.post("/login", (req, res) => {

    const { name, password } = req.body;

    if (!name || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Username and password required" 
        });
    }


        let myusers;
    
        //for db
        let query = `SELECT * FROM  armaan`;
        return con.query(query, (err, result) => {
            if(err){
                console.log(err)
            }else{
                console.log(result.rows)
                myusers = result.rows;
                const find = myusers.find(u => u.name === name && u.password === password);
            
                if(find){
                    fresult =  {"success": true, "message": "User credentials verified"}
                    console.log(fresult)
                    res.json(fresult);
                }else{
                    fresult = {"success": false, "message": "Incorrect User credentials"}
                    console.log(fresult)
                    res.json(fresult);
                } 
            }
        }); 
})

app.listen(port, () => {
    console.log(`server started at port ${port}`)
})