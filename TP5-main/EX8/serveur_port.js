const http = require('http');
const DEFAULT_PORT = 3000;
const argPort = parseInt(process.argv[2], 10);
const PORT = Number.isInteger(argPort) ? argPort : DEFAULT_PORT;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(`Serveur en cours d'exécution sur le port ${PORT}`);
});

server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
