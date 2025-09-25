const express = require("express");
const app = express();
require("dotenv").config();
const connectDB = require("./Config/connectDB")
app.use(express.json())
const contactRouter = require("./Routers/contactRouter")
app.use("/contacts", contactRouter)

connectDB()

const port = process.env.PORT;

app.listen(port, (err) =>
  err
    ? console.log(err)
    : console.log(`server is running on http://localhost:${port}`)
);
