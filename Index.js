const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req,res)=>{
  res.send("Rishi Messenger Bot Running");
});

app.listen(3000, ()=>{
  console.log("Server Started");
});
