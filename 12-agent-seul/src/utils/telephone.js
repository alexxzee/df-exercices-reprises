'use strict';

// Évolution 3 (docs/evolutions-b1.md) : numéro de téléphone formaté.

function formaterTelephone(saisie) {
  if (typeof saisie !== 'string') {
    throw new Error('Téléphone invalide');
  }
  const chiffres = saisie.replace(/[ .-]/g, '');
  if (!/^0\d{9}$/.test(chiffres)) {
    throw new Error('Téléphone invalide');
  }
  return chiffres.match(/\d{2}/g).join(' ');
}

module.exports = { formaterTelephone };
