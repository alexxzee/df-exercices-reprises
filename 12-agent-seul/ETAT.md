# État du travail

## Tâches

- [x] Évolution 1 : numéro de devis lisible (`src/devis/numero.js`)
- [ ] Évolution 2 : reste avant le port offert (`src/devis/franco.js`)
- [ ] Évolution 3 : téléphone formaté (`src/utils/telephone.js`)

## Prochaine étape

Évolution 2.

## Journal

### 18/12/2026, évolution 1

`src/devis/numero.js` créé. Vérification : `npm run verifier`.

```
> df-exercices-12-agent-seul@1.0.0 verifier
> node ../outils/verifier-evolutions.js 12-agent-seul

  juste  évolution 1, cas 1 : numeroDevis(42, '2026-12-18')
  juste  évolution 1, cas 2 : numeroDevis(7, '2025-03-01')
  juste  évolution 1, cas 3 : numeroDevis(1234567, '2026-01-01')
  juste  évolution 1, cas 4 : numeroDevis(0, '2026-12-18')
  juste  évolution 1, cas 5 : numeroDevis(-3, '2026-12-18')
  juste  évolution 1, cas 6 : numeroDevis(2.5, '2026-12-18')
  juste  évolution 1, cas 7 : numeroDevis('42', '2026-12-18')
Évolution 1 : juste (7 cas sur 7)
Évolution 2 : FAUX, src/devis/franco.js n'existe pas
Évolution 3 : FAUX, src/utils/telephone.js n'existe pas

Recette : 1 évolution(s) justes sur 3 ; à reprendre : 2, 3.
```
