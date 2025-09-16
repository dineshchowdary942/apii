const express = require("express");
const mysql = require("mysql2");
const app = express();

const port=3000
app.listen(port,()=>
{
    console.log(`port running on ${port}`);
    
});

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Dinesh@mysql275",
  database: "json_data"
});

// Connect to MySQL
db.connect(err => {
  if (err) {
    console.error("Error connecting to the MySQL:", err);
    process.exit(1);
  }
  console.log("Connected to MySQL Local server!");
});


app.get("/",(req,res)=>{
    res.send("Hello to crud one")
})

app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});