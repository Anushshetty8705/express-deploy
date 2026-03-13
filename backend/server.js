const express = require('express')
const app = express()
const port = 3000
const path = require("path");

require("dotenv").config();

const cors = require('cors');
const connectDB = require("./db");

const sendotp = require("./routes/send-otp");
const verifyotp = require("./routes/verify-otp");
const register = require("./routes/register");
const login = require("./routes/login");
const forgot_password = require("./routes/forgot-password");

let db;

connectDB().then(database => {
  db = database;
});

app.use(cors());
app.use(express.json())


// 🔹 Serve React build folder
app.use(express.static(path.join(__dirname, "\public")));

// 🔹 API routes
app.use(sendotp);
app.use(verifyotp);
app.use(register);
app.use(login);
app.use(forgot_password);
// 🔹 React routing support
app.use(express.static(path.join(__dirname, "build")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})