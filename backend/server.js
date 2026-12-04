const express = require("express");
const mysql = require("mysql2");
const app = express();
const db = mysql.createConnection({host:"localhost",user:"root",password:"",database:"mini_proyecto"});
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.post("/guardar",(req,res)=>{db.query("INSERT INTO usuarios VALUES ('"+req.body.nombre+"')",e=>e?res.sendStatus(500):res.redirect("/usuarios"));});
app.get("/usuarios",(req,res)=>{db.query("SELECT * FROM usuarios",(e,r)=>e?res.sendStatus(500):res.json(r));});
app.listen(3000,()=>console.log("Servidor iniciado"));