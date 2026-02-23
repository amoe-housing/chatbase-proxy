// server.js
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const PORT = process.env.PORT || 3000;

// Chatbot ID
const AGENT_ID = process.env.CHATBASE_AGENT_ID || "a7pp9kwEYhHKpoFTuqKr4";

// Proxy per la help page
const helpProxy = createProxyMiddleware({
  target: "https://chatbase.co",
  changeOrigin: true,
  pathRewrite: {
    "^/help": `/${AGENT_ID}/help`,
  },
  proxyTimeout: 5000,
});

// Proxy per asset statici Chatbase
const assetsProxy = createProxyMiddleware({
  target: "https://chatbase.co",
  changeOrigin: true,
  proxyTimeout: 5000,
});

// Proxy per API chat dell'agente
const chatApiProxy = createProxyMiddleware({
  target: "https://chatbase.co",
  changeOrigin: true,
  proxyTimeout: 5000,
});

// Applica i proxy
app.use("/help", helpProxy);
app.use("/__cb", assetsProxy);
app.use(`/api/chat/${AGENT_ID}`, chatApiProxy);

// Homepage
app.get("/", (req, res) => {
  res.send("Homepage di amoehousing.com");
});

app.listen(PORT, () => {
  console.log(`Server in ascolto sulla porta ${PORT}`);
});
