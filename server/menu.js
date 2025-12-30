const express = require("express");

const db = require("./db");



const router = express.Router();



router.get("/",(req,res)=>{

  db.query("SELECT * FROM menu_items",(e,r)=>res.json(r));

});



module.exports = router