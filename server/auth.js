const express = require("express");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const db = require("./db");


const router = express.Router();



router.post("/signup", (req,res)=>{

  const {name,email,password}=req.body;

  bcrypt.hash(password,10,(e,hash)=>{

    db.query("INSERT INTO users (name,email,password,created_at) VALUES (?,?,?,NOW())",

    [name,email,hash],

    ()=>{

      res.json({message:"user created"});

    });

  });

});



router.post("/login",(req,res)=>{

  const {email,password}=req.body;

  db.query("SELECT * FROM users WHERE email=?",[email],(e,r)=>{

    if(!r.length) return res.json({error:"invalid"});

    bcrypt.compare(password,r[0].password,(err,ok)=>{

      if(!ok) return res.json({error:"invalid"});

      const token=jwt.sign({id:r[0].id},"secret");

      res.json({token,user_id:r[0].id});

    });

  });

});



module.exports = router;

