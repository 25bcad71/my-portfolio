const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

let db;

async function start() {
    await client.connect();
    db = client.db("portfolio");
    console.log("✅ Connected to MongoDB");
}

start();

app.post("/save", async (req, res) => {
    console.log("DATA:", req.body);

    try {
        await db.collection("contacts").insertOne({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message
        });

        console.log("✅ Saved in DB");
        res.send("Saved");

    } catch (err) {
        console.log("❌ Error:", err);
        res.send("Error saving data");
    }
});

app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});