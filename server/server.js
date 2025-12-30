



const express = require("express");

const cors = require("cors");



const auth = require("./auth");

const menu = require("./menu");

const orders = require("./orders");



const app = express();

app.use(cors());

app.use(express.json());



app.use("/auth", auth);

app.use("/menu", menu);

app.use("/orders", orders);



app.listen(5000, () => {
    console.log("Server runnung on port 5000");
});

