const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); 

app.get("/", (req, res) => {
  res.send("Cross Origin API Working 🌍");
});

app.listen(5000, () => {
  console.log("Cross-origin API running on port 5000");
});
