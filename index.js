const express = require("express");
const os = require("os");

const app = express();
const PORT = 3000;

// Root UI
app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>DevFlow Node App</title>
      <style>
        body {
          font-family: Arial;
          background: linear-gradient(to right, #141e30, #243b55);
          color: white;
          text-align: center;
          padding-top: 100px;
        }
        .card {
          background: rgba(255,255,255,0.1);
          padding: 30px;
          border-radius: 10px;
          width: 50%;
          margin: auto;
        }
        h1 { font-size: 36px; }
        p { font-size: 18px; }
        a {
          display: inline-block;
          margin-top: 20px;
          padding: 10px 20px;
          background: #00c6ff;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        }
      </style>
    </head>

    <body>
      <div class="card">
        <h1>🚀 DevFlow Node.js API</h1>
        <p>Application deployed via DevFlow Platform</p>

        <p>📦 Host: ${os.hostname()}</p>
        <p>⚡ Status: Running</p>

        <a href="/api">Test API</a>
        <a href="/health">Health Check</a>
      </div>
    </body>
    </html>
  `);
});

// API endpoint
app.get("/api", (req, res) => {
  res.json({
    message: "API is working 🎉",
    timestamp: new Date(),
    hostname: os.hostname()
  });
});

// Health check (important for real systems)
app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

// Simple metrics (optional demo)
app.get("/metrics", (req, res) => {
  res.send(`app_requests_total 1`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});