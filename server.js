const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(require('cors')());

// Simple Auth Endpoint (Mock Token)
app.post('/auth', (req, res) => {
    res.json({
        access_token: "demo-token-123",
        token_type: "Bearer"
    });
});

// Protected User Endpoint
app.get('/user/:id', (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || authHeader !== "Bearer demo-token-123") {
        return res.status(401).json({ message: "Unauthorized" });
    }

    res.json({
        id: req.params.id,
        name: "Shuvangi De",
        email: "shuvangi@example.com",
        role: "AI Developer"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});