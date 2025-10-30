const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
 
  fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Erreur serveur');
      return;
    }

     
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <h1>Mon serveur Node.js</h1>
      <p>${data}</p>
      <footer>© Moi</footer>
    `);
  });
});

 
server.listen(4041, () => console.log('Serveur démarré sur le port 4040'));
