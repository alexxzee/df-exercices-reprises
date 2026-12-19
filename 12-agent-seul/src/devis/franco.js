'use strict';

// Évolution 2 (docs/evolutions-b1.md) : reste à commander avant le port offert
// (docs/regles-remises.md § 5 : port offert à partir de 500 € HT remisé).

const SEUIL_PORT_GRATUIT = 500;

function resteAvantFranco(totalHT) {
  if (typeof totalHT !== 'number' || !Number.isFinite(totalHT) || totalHT < 0) {
    throw new Error('Total HT invalide');
  }
  if (totalHT >= SEUIL_PORT_GRATUIT) return 0;
  return Math.round((SEUIL_PORT_GRATUIT - totalHT) * 100) / 100;
}

module.exports = { resteAvantFranco };
