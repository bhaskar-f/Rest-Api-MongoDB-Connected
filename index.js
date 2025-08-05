const express = require("express");

const fs = require("fs");

// const mongoose = require("mongoose");

const { connectMongoDB } = require("./connection");

const userRouter = require("./routes/user");

const app = express();
const port = 8000;
//connection

connectMongoDB("mongodb://127.0.0.1:27017/Rest-Api-1").then(() => {
  console.log("MongoDB is Connected.");
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/api/users", userRouter);

app.listen(port, () => {
  console.log(`The server started Running in the port:${port}`);
});
