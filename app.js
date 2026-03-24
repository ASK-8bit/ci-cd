const express = require('express');
const app = express();

app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('🚀 CI/CD API running on EC2');
});

// Sample API
app.get('/api', (req, res) => {
  res.json({
    status: "success",
    message: "Hello from EC2!",
    timestamp: new Date()
  });
});

// POST example
app.post('/api/data', (req, res) => {
  res.json({
    received: req.body,
    message: "Data received successfully"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});