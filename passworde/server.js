const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const DB_PASSWORD = "Pass1234";
const MONGO_URI = `mongodb+srv://vinodsingh9412355_db_user:${encodeURIComponent(DB_PASSWORD)}@cluster0.m4sors2.mongodb.net/passop`;

const app = express();
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Error:", err.message));

const Password = mongoose.model("Password", new mongoose.Schema({
  first: String,
  second: String,
  third: String,
}));

app.get("/api", async (req, res) => {
  res.json(await Password.find());
});

app.post("/api", async (req, res) => {
  res.json(await Password.create(req.body));
});

app.put("/api/:id", async (req, res) => {
  res.json(await Password.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

app.delete("/api/:id", async (req, res) => {
  await Password.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// React ka build (dist folder) yahin se dikhega
app.use(express.static(path.join(__dirname, "dist")));

app.use((err, req, res, next) => {
  console.log("Server error:", err.message);
  res.status(500).json({ error: err.message });
});

app.listen(5000, (err) => {
  if (err) return console.log("Listen error:", err.message);
  console.log("Open: http://localhost:5000");
});