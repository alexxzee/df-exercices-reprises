'use strict';

// Évolution 1 (docs/evolutions-b1.md) : numéro de devis lisible.

function numeroDevis(id, date) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Identifiant de devis invalide');
  }
  const annee = String(date).slice(0, 4);
  return `DEV-${annee}-${String(id).padStart(6, '0')}`;
}

module.exports = { numeroDevis };
