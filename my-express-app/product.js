const express = require('express');
const mysql = require('mysql2');
const app=express();

app.use(express.json());
 
const dB=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Dinesh@mysql275",
    database:"dog_api"
})

dB.connect(err =>{
if (err)
{
    console.error("Error conncection of mysql",err.message);
    process.exit(1);
}
console.log("Connected to mysql");
});

app.get("/", (req,res) =>{
res.send("Welcome to DOG API")
});

app.post("/dog",(req,res)=>{
    const {id, prod_name, price, quantity} = req.body;
    const sql="insert into dog (id, prod_name, price, quantity) values (?,?,?,?)";
    dB.query(sql,[id, prod_name, price, quantity],(err,result)=>{
        if (err) return res.status(500).json({error:err.message});
        res.status(200).json({id, prod_name, price, quantity});
    })
})

app.get("/dog", (req,res)=>{
    const sql="select * from dog";
    dB.query(sql,(err,result)=>{
        if (err) return res.status(500).json({error:err.message});
        res.json(result);
    })
});

app.get("/dog/:id", (req,res)=>{
    const {id} = req.params;
    const sql="select * from dog where id=?";
    dB.query(sql,[id],(err,result)=>{
        if (err) return res.status(500).json({error:err.message});
        if (result.length===0) return res.status(404).json({message:"Dog not found"});
        res.json(result[0]);
    })
})

app.put("/dog/:id", (req,res)=>{
    const {prod_name, price, quantity} = req.body
    const {id}=req.params;
    const sql="update dog set prod_name=?, price=?, quantity=? where id=?";
    dB.query(sql,[prod_name, price, quantity,id],(err,result)=>{
        if (err) return res.status(500).json({error:err.message});
        if (result.affectedRows===0) return res.status(404).json({message:" product unavailable"});
        res.json({id,prod_name, price, quantity})
    })
});

app.delete("/dog/:id", (req,res)=>{
    const sql="delete from dog WHERE id = ?";
    dB.query(sql, [req.params.id], (err, result)=>{
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Cannot delete" });
        res.json({ message: "Deleted successfully" });
    })
});


const port=4500;
app.listen(port,() => {
    console.log(`Port is connected successfully ${port} http://localhost:${port}`);
});
