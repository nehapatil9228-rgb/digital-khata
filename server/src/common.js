import express from "express";

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get("/", (req, res) => {
    res.send("🚀 Server is running properly");
});

app.get("/owner", (req, res) => {
    res.json({ owner: "Rani Neha" });
});


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
