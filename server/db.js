const mysql = require("mysql2");

const db = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "restaurant_db"
});

db.connect((err) => {
if (err) throw err;
console.log("Connected to the restaurant_db database");
});

module.exports = db;






