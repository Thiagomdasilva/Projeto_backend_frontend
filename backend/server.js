const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// TESTE BASE
app.get("/", (req, res) => {
  res.json({ status: "API rodando corretamente 🚀" });
});

// IMPORTANTE: bind em 0.0.0.0 para Docker
app.listen(3000, "0.0.0.0", () => {
  console.log("Backend rodando na porta 3000");
});