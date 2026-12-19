'use strict'; // mode strict, comme tout le projet

const DUREE_ORDINAIRE = 30; // décision 1 : 30 jours
const DUREE_GRAND_COMPTE = 60; // décision 2 : 60 jours pour un grand compte

function dureeValidite(client) { // nombre de jours de validité selon le client
  return client.grand_compte ? DUREE_GRAND_COMPTE : DUREE_ORDINAIRE; // 60 si grand compte, sinon 30
}

function dateFinValidite(dateDevis, client) { // dernier jour où le devis est valable
  const fin = new Date(`${dateDevis}T00:00:00Z`); // la date du devis, à minuit UTC
  fin.setUTCDate(fin.getUTCDate() + dureeValidite(client)); // on ajoute la durée en jours
  return fin.toISOString().slice(0, 10); // format AAAA-MM-JJ (décision 3)
}

function estExpire(dateDevis, client, aujourdhui) { // vrai si le devis ne vaut plus
  return aujourdhui > dateFinValidite(dateDevis, client); // le dernier jour reste valable
}

const MS_PAR_JOUR = 24 * 60 * 60 * 1000; // évolution 4 : un jour en millisecondes

function joursRestants(dateDevis, client, aujourdhui) { // évolution 4 : 0 le dernier jour, négatif après
  const fin = Date.parse(`${dateFinValidite(dateDevis, client)}T00:00:00Z`); // dernier jour valable
  const jour = Date.parse(`${aujourdhui}T00:00:00Z`); // la date du jour, à minuit UTC
  return Math.round((fin - jour) / MS_PAR_JOUR); // écart en jours entiers
}

module.exports = { dureeValidite, dateFinValidite, estExpire, joursRestants }; // exporte les quatre fonctions
