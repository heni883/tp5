
const http = require('http');
const fs = require('fs');
const PORT = 8080;

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, message) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>Erreur serveur</h1><p>Impossible de lire le message.</p>');
      return;
    }

    const html = `
      <!doctype html>
      <html lang="fr">
      <head><meta charset="utf-8"><title>Message</title></head>
      <body>
        <h1>Titre de la page</h1>
        <p>${message}</p>
        <footer><small>Serveur Node.js</small></footer>
      </body>
      </html>
    `;
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
});

server.listen(PORT, () => {
  console.log(`Serveur HTML en écoute sur http://localhost:${PORT}`);
});
