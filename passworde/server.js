const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const DB_PASSWORD = "Aman@2008";
const MONGO_URI = `mongodb+srv://vinodsingh9412355_db_user:${encodeURIComponent(DB_PASSWORD)}@cluster0.m4sors2.mongodb.net/passop`;

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Error:", err.message));

const Password = mongoose.model("Password", new mongoose.Schema({
  first: String,
  second: String,
  third: String,
}));

app.get("/", async (req, res) => {
  res.json(await Password.find());
});

app.post("/", async (req, res) => {
  res.json(await Password.create(req.body));
});
app.put("/:id", async (req, res) => {
  res.json(await Password.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});
app.delete("/:id", async (req, res) => {
  await Password.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.listen(5000, (err) => {
  if (err) return console.log("Listen error:", err.message);
  console.log("Server: http://localhost:5000");
});