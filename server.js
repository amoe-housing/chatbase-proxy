const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 3000;

const CHATBOT_ID = 'a7pp9kwEYhHKpoFTuqKr4';
const CHATBASE_URL = 'https://www.chatbase.co';

// Proxy tutto verso Chatbase
app.use('/', createProxyMiddleware({
  target: CHATBASE_URL,
  changeOrigin: true,
  selfHandleResponse: false,
  on: {
    proxyReq: (proxyReq, req, res) => {
      proxyReq.setHeader('host', 'www.chatbase.co');
    },
    proxyRes: (proxyRes, req, res) => {
      // Rimuovi header che bloccano l'embedding
      delete proxyRes.headers['x-frame-options'];
      delete proxyRes.headers['content-security-policy'];
    }
  },
  pathRewrite: (path, req) => {
    // La root mostra direttamente il chatbot
    if (path === '/' || path === '') {
      return `/chatbot-iframe/${CHATBOT_ID}`;
    }
    return path;
  }
}));

app.listen(PORT, () => {
  console.log(`Proxy Chatbase attivo sulla porta ${PORT}`);
});
