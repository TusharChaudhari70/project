const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());

app.get("/api/intern", (req, res) => {
  res.json({
    name: "Tushar Chaudhari",
    referralCode: "tushar2025",
    donations: 1500
  });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
