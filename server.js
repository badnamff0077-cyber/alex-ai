const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("."));

app.get("/api/chat", (req, res) => {
  res.json({
    reply: "Assalam o Alaikum! Main ALEX AI hoon. Aap kaise hain?"
  });
});

app.post("/api/chat", (req, res) => {
  const message = req.body.message || "";

  res.json({
    reply: "Aap ne kaha: " + message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("ALEX AI is running on port " + PORT);
});