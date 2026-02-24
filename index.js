const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/tickets", require("./routes/ticketRoutes"));
const errorHandler = require("./middleware/errorMiddleware");


// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// db
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err.message));

// server
const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});