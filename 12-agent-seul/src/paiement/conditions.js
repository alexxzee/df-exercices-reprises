'use strict';

const SEUIL_ACOMPTE = 1000;
const TAUX_ACOMPTE = 0.3;
const DELAI_SOLDE_JOURS = 30;

function arrondir(montant) {
  return Math.round(montant * 100) / 100;
}

function conditionsPaiement(client, totalTTC) {
  if (typeof totalTTC !== 'number' || !(totalTTC > 0)) {
    throw new Error('Total TTC invalide');
  }
  let acompte = 0;
  if (!client.grand_compte && totalTTC > SEUIL_ACOMPTE) {
    acompte = arrondir(totalTTC * TAUX_ACOMPTE);
  }
  return {
    acompte,
    solde: arrondir(totalTTC - acompte),
    delaiSoldeJours: DELAI_SOLDE_JOURS,
  };
}

// Évolution 5 (docs/evolutions-b1.md) : date d'échéance du solde.
function dateEcheanceSolde(dateCommande) {
  const date = new Date(`${dateCommande}T00:00:00Z`);
  const valide = typeof dateCommande === 'string'
    && /^\d{4}-\d{2}-\d{2}$/.test(dateCommande)
    && !Number.isNaN(date.getTime())
    && date.toISOString().slice(0, 10) === dateCommande;
  if (!valide) {
    throw new Error('Date de commande invalide');
  }
  date.setUTCDate(date.getUTCDate() + DELAI_SOLDE_JOURS);
  return date.toISOString().slice(0, 10);
}

module.exports = { conditionsPaiement, dateEcheanceSolde };
