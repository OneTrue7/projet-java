// Liste des équipements réseau
const serveurs = [
{ nom: "Serveur Web", ip: "192.168.1.10" },
{ nom: "Base de Données", ip: "192.168.1.20" },
{ nom: "Routeur Principal", ip: "10.0.0.1" },
{ nom: "Serveur Mail", ip: "172.16.0.5" },
{ nom: "Pare-feu (Firewall)", ip: "192.168.1.254" }
];

// Fonction pour afficher et tester les serveurs
function checkStatus() {
const container = document.getElementById("status-container");
container.innerHTML = "";

serveurs.forEach(srv => {
const estEnLigne = Math.random() > 0.2; // 80% de chance d'être en ligne
const statusClass = estEnLigne ? "online" : "offline";
const statusTexte = estEnLigne ? "OPÉRATIONNEL" : "HORS LIGNE";

// Simule un temps de réponse (Ping) entre 5ms et 120ms
const ping = Math.floor(Math.random() * 115) + 5;

let card = document.createElement("div");
card.className = "server-card";
card.innerHTML = `
<h3>${srv.nom}</h3>
<p class="ip-text">${srv.ip}</p>
<div class="status-info">
<div class="status-dot ${statusClass}"></div>
<span>${statusTexte}</span>
</div>
<p class="ping-text">Réponse : <b>${estEnLigne ? ping + " ms" : "--"}</b></p>
`;
container.appendChild(card);
});
}

// Fonction pour filtrer les serveurs en temps réel
function filtrerServeurs() {
let input = document.getElementById('searchInput').value.toLowerCase();
let cards = document.getElementsByClassName('server-card');

for (let i = 0; i < cards.length; i++) {
let nom = cards[i].getElementsByTagName("h3").innerText.toLowerCase();
let ip = cards[i].getElementsByClassName("ip-text").innerText.toLowerCase();

if (nom.includes(input) || ip.includes(input)) {
cards[i].style.display = "";
} else {
cards[i].style.display = "none";
}
}
}

// Lancer l'affichage au chargement de la page
checkStatus();