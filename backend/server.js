const express = require("express")
const mongoose =  require("mongoose")
const cors = require("cors")
const UserModel = require("./modals/modal")
// const UserModel2 = require("./modals/modal2")



const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/crud")

app.get("/user", (req,res) => {
    UserModel.find({})
    .then(data => res.json(data))
    .catch(err => res.json(err))
})

app.post("/add", (req,res) =>{
    UserModel.create(req.body)
    .then(data => res.json(data))
    .catch(err => res.json(err))
})

app.get("/get/:id", (req,res) => {
    const i = req.params.id
    UserModel.find({id:i})
    .then(data => res.json(data))
    .catch(err => res.json(err))
})

app.put("/update/:id", (req,res) => {
    const i = req.params.id
    console.log(i)
    UserModel.findByIdAndUpdate({id:i}, {
        id : req.body.id,
        name : req.body.name, 
        address : req.body.address, 
        age : req.body.age, 
        dept : req.body.dept, 
        status : req.body.status})
    .then(data => res.json(data))
    .catch(err => res.json(err))
})

app.get("/login", (req,res) => {
    const {email,password} = req.body
    console.log(req.body)
      UserModel.find({email:email})
      .then(user => {
        // if(user){
        //   if(user.password === password)
        //     {res.json("Success")}
        //     }
        //     else{
        //       req.json("the password is incorrect")
        //     } 
     res.json("Success") })
      .catch(err => res.json(err))
  })

app.post("/signup", (req,res) =>{
    // const {name,email,password} = req.body
    console.log(req.body)
    UserModel.create(req.body)
    .then(data => res.json(data))
    .catch(err => res.json(err))
})

/*const express = require("express")
const cors = require("cors")
const mysql = require('mysql')

const app = express()
app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'new'
})

app.get("/user", (req,res) => {
    const sql = "select * from user"
    db.query(sql,(err,data)=>{
        if(err) return res.json("error")
        return res.json(data)
    })
})

app.post("/add",(req,res)=>{
    const sql ="insert into user (id,name,address,age,dept,status) values (?,?,?,?,?,?)"
    const values = [req.body.id,req.body.name,req.body.address,req.body.age,req.body.dept,req.body.status]
    db.query(sql,values,(err,data) =>{
        if (err) return res.json(err);
        return res.json(data);
    })
})*/

app.listen(8080, () =>{
    console.log("server running")
})