import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";

const app = express();
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://Umidjon:<db_password>@cluster0.dsqbzf4.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);
await client.connect();
const db = client.db("Project0"); // Atlasdagi bazaning nomi
const materialsCollection = db.collection("materials"); // collection nomi

// Fayllarni olish
app.get("/materials", async (req, res) => {
  const data = await materialsCollection.find({}).toArray();
  res.json(data);
});

// Fayl qo‘shish
app.post("/materials", async (req, res) => {
  const newFile = req.body;
  const result = await materialsCollection.insertOne(newFile);
  res.json({ ...newFile, _id: result.insertedId });
});

app.listen(3000, () => console.log("✅ Server 3000-portda ishga tushdi"));
