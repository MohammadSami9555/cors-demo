const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Same-Origin API Working 👍");
});

app.listen(4000, () => {
  console.log("Same-origin API running on port 4000");
});
