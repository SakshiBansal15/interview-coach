const express = require("express");
require("dotenv").config();

const connectDB = require("./connection");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});
app.get("/hello",(req,res)=>{
  res.send("Hello from backend");
});

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  })
  .catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
