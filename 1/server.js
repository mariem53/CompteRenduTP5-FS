/*// Importation du module http
const http = require('http');

// Définition du port
const PORT = 3000;

// Création du serveur
const serveur = http.createServer((req, res) => {
  // Définition du type de contenu dans la réponse
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  
  // Contenu renvoyé au client
  res.end('Bonjour depuis mon serveur Node.js');
});

// Le serveur écoute sur le port défini
serveur.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
*/
// Importation du module HTTP
const http = require('http');

// Définition du port
const PORT = 3000;

// Création du serveur
const server = http.createServer((req, res) => {
  // En-tête HTTP : status 200 + type texte
  res.writeHead(200, { "Content-Type": "text/plain" });

  // Message envoyé au navigateur
  res.end("Bonjour depuis Node.js (avec nodemon)");
});

// Le serveur écoute sur le port défini
server.listen(PORT, () => {
  console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});
