const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Serveur mis à jour sans redémarrage manuel');

});

server.listen(4000, () => console.log('Serveur démarré sur le port 4000'));
