# Lumina — Portefeuille Lightning (projet éducatif)

Application full-stack pour **apprendre le Lightning Network** en manipulant un
vrai wallet Bitcoin : envoi et réception de paiements en sats via des factures
BOLT11, soldes en temps réel et conversion fiat. Le tout propulsé par
**LNbits + FakeWallet**, donc **aucune valeur réelle** — un faucet crédite
10 000 sats à chaque inscription.

> ⚠️ Projet éducatif / démonstration. Ne pas y déposer de vrais fonds.

## Architecture

```
┌─────────────────┐      JWT       ┌──────────────────┐    X-Api-Key    ┌─────────┐
│   luminaa/      │ ─────────────► │ bitdev-backend/  │ ──────────────► │  lnbits │
│  React + TS     │   /api/*       │  Node + Express  │   inkey/adminkey│ FakeWallet│
│  (Vite, :5173)  │                │  (:3000)         │                │ (:5000) │
└─────────────────┘                └────────┬─────────┘                └─────────┘
                                           │
                                    PostgreSQL
                                 (mapping users ↔ wallets)
```

- **`luminaa/`** — frontend React + TypeScript + Vite. Landing, page
  `/a-propos` (présentation projet + setup), auth, page wallet (solde,
  recevoir/envoyer des factures BOLT11, conversion USD).
- **`bitdev-backend/`** — API Node.js/Express : auth (JWT), wallet, paiements.
  Fait le lien entre les utilisateurs et LNbits.
- **`lnbits/`** — instance [LNbits](https://github.com/lnbits/lnbits)
  locale (FakeWallet) utilisée comme moteur Lightning simulé. Non incluse
  dans le repo — à cloner et installer séparément.

## Fonctionnalités

- Page `/a-propos` : présentation du projet, architecture des modules,
  comparatif Bitcoin/Lightning, guide de setup local
- Inscription / connexion (JWT)
- Solde en sats et millisecondats + équivalent USD (prix spot via mempool.space)
- Génération de factures Lightning (invoice BOLT11 affichée en texte)
- Paiement de factures BOLT11 externes
- Interface en français, design system custom (CSS tokens, pas de Tailwind)

## Démarrage

```bash
# 1. Backend (nécessite PostgreSQL + LNbits FakeWallet, voir bitdev-backend/README.md)
cd bitdev-backend && npm install && node server.js

# 2. Frontend
cd luminaa && npm install && npm run dev
```

Frontend : http://localhost:5173 — Backend : http://127.0.0.1:3000

Documentation détaillée : `bitdev-backend/README.md` et `ENDPOINTS.md`,
`luminaa/README.md`.

## Stack

React 19 · TypeScript · Vite · Express · PostgreSQL · LNbits · Lightning
