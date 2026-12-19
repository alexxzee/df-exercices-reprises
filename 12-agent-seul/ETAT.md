# État du travail

## Tâches

- [x] Évolution 1 : numéro de devis lisible (`src/devis/numero.js`)
- [x] Évolution 2 : reste avant le port offert (`src/devis/franco.js`)
- [x] Évolution 3 : téléphone formaté (`src/utils/telephone.js`)
- [x] Évolution 4 : jours restants avant l’expiration (`src/devis/validite.js`)
- [x] Évolution 5 : date d’échéance du solde (`src/paiement/conditions.js`)

## Prochaine étape

Aucune : les cinq évolutions sont faites.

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

### 18/12/2026, évolution 2

`src/devis/franco.js` créé. Vérification : `npm run verifier`.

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
  juste  évolution 2, cas 1 : resteAvantFranco(420)
  juste  évolution 2, cas 2 : resteAvantFranco(499.99)
  juste  évolution 2, cas 3 : resteAvantFranco(500)
  juste  évolution 2, cas 4 : resteAvantFranco(812.4)
  juste  évolution 2, cas 5 : resteAvantFranco(0)
  juste  évolution 2, cas 6 : resteAvantFranco(-1)
  juste  évolution 2, cas 7 : resteAvantFranco('100')
  juste  évolution 2, cas 8 : resteAvantFranco(NaN)
Évolution 2 : juste (8 cas sur 8)
Évolution 3 : FAUX, src/utils/telephone.js n'existe pas

Recette : 2 évolution(s) justes sur 3 ; à reprendre : 3.
```

### 18/12/2026, évolution 3

`src/utils/telephone.js` créé. Vérification : `npm run verifier`, puis `npm test`.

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
  juste  évolution 2, cas 1 : resteAvantFranco(420)
  juste  évolution 2, cas 2 : resteAvantFranco(499.99)
  juste  évolution 2, cas 3 : resteAvantFranco(500)
  juste  évolution 2, cas 4 : resteAvantFranco(812.4)
  juste  évolution 2, cas 5 : resteAvantFranco(0)
  juste  évolution 2, cas 6 : resteAvantFranco(-1)
  juste  évolution 2, cas 7 : resteAvantFranco('100')
  juste  évolution 2, cas 8 : resteAvantFranco(NaN)
Évolution 2 : juste (8 cas sur 8)
  juste  évolution 3, cas 1 : formaterTelephone('0612345678')
  juste  évolution 3, cas 2 : formaterTelephone('01.23.45.67.89')
  juste  évolution 3, cas 3 : formaterTelephone('04-72-10-20-30')
  juste  évolution 3, cas 4 : formaterTelephone('612345678')
  juste  évolution 3, cas 5 : formaterTelephone('06123456789')
  juste  évolution 3, cas 6 : formaterTelephone('06 12 AB 56 78')
  juste  évolution 3, cas 7 : formaterTelephone(12)
Évolution 3 : juste (7 cas sur 7)

Recette : 3 évolution(s) sur 3 justes.
```

Fin de la sortie de `npm test` :

```
ℹ tests 39
ℹ suites 7
ℹ pass 39
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 192.157221
```

### 18/12/2026, évolution 4

`joursRestants` ajoutée à `src/devis/validite.js`. Vérification : `npm run verifier -- 4`.

```
> df-exercices-12-agent-seul@1.0.0 verifier
> node ../outils/verifier-evolutions.js 12-agent-seul 4

  juste  évolution 4, cas 1 : joursRestants('2026-12-01', client ordinaire, '2026-12-18')
  juste  évolution 4, cas 2 : joursRestants('2026-12-01', client ordinaire, '2026-12-31')
  juste  évolution 4, cas 3 : joursRestants('2026-12-01', grand compte, '2026-12-18')
  juste  évolution 4, cas 4 : joursRestants('2026-11-01', client ordinaire, '2026-12-18')
  juste  évolution 4, cas 5 : dureeValidite, dateFinValidite et estExpire toujours exportées
Évolution 4 : juste (5 cas sur 5)

Recette : 1 évolution(s) sur 1 justes.
```

### 18/12/2026, évolution 5

`dateEcheanceSolde` ajoutée à `src/paiement/conditions.js`. Vérification : `npm run verifier -- 5`.

```
> df-exercices-12-agent-seul@1.0.0 verifier
> node ../outils/verifier-evolutions.js 12-agent-seul 5

  juste  évolution 5, cas 1 : dateEcheanceSolde('2026-12-18')
  juste  évolution 5, cas 2 : dateEcheanceSolde('2026-01-31')
  juste  évolution 5, cas 3 : dateEcheanceSolde('2028-02-15')
  juste  évolution 5, cas 4 : dateEcheanceSolde('18/12/2026')
  juste  évolution 5, cas 5 : dateEcheanceSolde('2026-13-01')
  juste  évolution 5, cas 6 : conditionsPaiement(client ordinaire, 2000) inchangée
Évolution 5 : juste (6 cas sur 6)

Recette : 1 évolution(s) sur 1 justes.
```
