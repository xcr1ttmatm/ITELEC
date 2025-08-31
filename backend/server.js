import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

app.get("/api/user", (req, res) => {
    res.json({ users });
});

// Endpoint to get all users
app.get("/api/users", (req, res) => {
    res.json({ users });
});

app.post("/api/addUser", (req, res) => {
    const { name, mail } = req.body;
    if (!name || !mail) {
        return res.status(400).json({ error: "Name and mail are required" });
    }
    users.push({ name, mail });
    res.json({ message: `Hello, ${name}, your mail is ${mail}, from backend` });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000 http://localhost:3000/api/user");
});
