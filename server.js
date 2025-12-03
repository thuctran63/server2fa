const express = require("express");
const bodyParser = require("body-parser");
const speakeasy = require("speakeasy");

const app = express();
app.use(bodyParser.json());

app.post("/totp", (req, res) => {
  const secret = req.body.secret;

  if (!secret) {
    return res.status(400).json({ error: "missing secret" });
  }

  const code = speakeasy.totp({
    secret: secret,
    encoding: "base32",
  });

  res.json({ code: code });
});

app.listen(5000, () => console.log("Server running on port 5000"));
