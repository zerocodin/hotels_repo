const express = require("express");
const app = express();

app.use(express.json());

const db = require("./db");

const bodyParser = require("body-parser");
app.use(bodyParser.json());


app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/home", (req, res) => {
  res.send("You are in home now");
});

const menuRoutes = require('./routes/menuRoutes')
app.use('/menu', menuRoutes)
const personRoutes = require('./routes/personRoutes')
app.use('/person',personRoutes)

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
