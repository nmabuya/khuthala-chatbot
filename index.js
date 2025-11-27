const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bot is running!");
});

// Webhook verification
app.get("/webhook", (req, res) => {
  const verify_token = "AAYGSllu3XcBQBOCD0bUcuAK5nldKSZCaLLdpQm6srqRCAkEVw25nxzB2JpohupDNd8HdqLvEUlFiCbhhCDZCjBRM3YcpbU1vZAhOihq4Urdv8EL0nu6bciWdijwMCNbyq3hHV2IIGfCtXtCWx6syWRco3C3HjeTG90G3qZBR7G5qkdZBj12w0w8L7B1fLB9DD6vQ0dLyaYRtbKq6PzVMTscI2n2x4AKEVf6TJV62adyFv5ZChi2clB45VODCcGcSLddeOZBYuvxIGl2FNLM1xZBXwZDZD"; // change to your own token

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token && mode === "subscribe" && token === verify_token) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Webhook event
app.post("/webhook", (req, res) => {
  console.log(JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});

app.listen(3000, () => console.log("Server running"));
