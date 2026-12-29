# Bitdev Wallet Backend

Backend Node.js/Express pour le wallet Lightning simulé (projet éducatif) adossé à [LNbits](https://lnbits.com) en mode FakeWallet.

## Architecture

```
src/
├── controllers/    # Logique métier
│   ├── auth.controller.js
│   └── wallet.controller.js
├── services/       # Services externes (LNbits, PostgreSQL)
│   ├── lnbits.service.js
│   └── database.service.js
├── middleware/     # Middleware d'authentification
│   └── auth.middleware.js
├── routes/         # Définition des routes API
│   ├── auth.routes.js
│   ├── payment.routes.js
│   └── wallet.routes.js
├── database.js     # Connexion PostgreSQL
└── schema.sql      # Schéma de base de données
server.js           # Point d'entrée
```

### Responsabilités

**PostgreSQL** — base locale minimale :
- Mapping `lnbits_user_id` ↔ utilisateur local (username, email)
- Flag `bonus_claimed` pour le faucet

**LNbits** — tout le reste :
- Comptes utilisateurs et JWT
- Wallets Lightning (soldes, factures BOLT11, paiements)
- Faucet : la trésorerie (`LNBITS_TREASURY_ADMIN_KEY`) paie une facture de 10000 sats à chaque inscription

### Concepts clés

- **Double authentification** : le frontend s'authentifie avec un JWT utilisateur (`Authorization: Bearer`), puis le backend traduit chaque requête en appel LNbits authentifié par `X-Api-Key` (inkey pour les factures, adminkey pour les paiements). Les clés wallet ne quittent jamais le backend.
- **Aucune clé wallet en base** : tout est résolu en temps réel via l'API LNbits — PostgreSQL ne sert qu'au mapping utilisateur/bonus.
- **Erreurs au format `{ "error": "..." }`** en français, comprises par le frontend.

## Prérequis

- Node.js 22+
- PostgreSQL 16
- LNbits 1.7.1 avec FakeWallet configuré

## LNbits — installation et configuration

LNbits n'est **pas** une dépendance npm : c'est une application Python à
part, à cloner et lancer séparément (doc upstream :
https://github.com/lnbits/lnbits).

### 1. Installation et premier lancement

```bash
git clone https://github.com/lnbits/lnbits.git
cd lnbits
# suivre la doc upstream (uv / poetry) puis lancer sur http://127.0.0.1:5000
```

> 💡 Astuce : dans ce repo, le dossier `lnbits/` est gitignoré — clonez-le
> à la racine de `lightning-lab/` pour reproduire l'environnement de dev.

### 2. Premier utilisateur = superuser

À la **toute première connexion** à l'interface LNbits, le premier compte
créé devient automatiquement **superuser** (admin). C'est ce compte qui
permettra de gérer les paramètres et de générer les tokens.

### 3. Autoriser les inscriptions

Dans les **paramètres LNbits**, activer l'option autorisant la création de
nouveaux comptes — indispensable pour que `POST /api/auth/register` puisse
créer des utilisateurs.

### 4. FakeWallet + wallet trésorerie

Connecté en **superuser**, configurer **FakeWallet comme source de fonds**
dans les paramètres LNbits — c'est ce mécanisme qui permet les paiements
sans argent réel.

Puis créer un **wallet trésorerie** dédié au faucet et le créditer de sats
(ex. 200 000 sats). Récupérer son **`adminkey`** (dans les détails du
wallet) et le mettre dans `LNBITS_TREASURY_ADMIN_KEY` du `.env` — c'est
cette clé qui permet au faucet de payer les factures de bienvenue.

### 5. Récupérer l'ACL token

Dans les **paramètres LNbits**, générer/copier l'**access token** (ACL) —
c'est lui qui authentifie les appels admin (`/users/api/v1/user`) du
backend. Le mettre dans `LNBITS_ACL_TOKEN` du `.env`.

> Le détail de chaque écran LNbits peut varier selon la version — se
> référer à la doc upstream en cas de doute.

## SUITE DE LA CONFIGURATION DU BACKEND
## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Configurer les variables d'environnement :
```bash
cp .env.example .env
```

3. Éditer `.env` avec vos configurations :
```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
LNBITS_URL=http://127.0.0.1:5000
LNBITS_ACL_TOKEN=your_lnbits_acl_token_here
LNBITS_TREASURY_ADMIN_KEY=your_treasury_wallet_admin_key_here
DB_HOST=localhost
DB_PORT=5432
DB_NAME=bitdev_wallet
DB_USER=your_db_user
DB_PASSWORD=your_postgresql_password
```

4. Créer la base de données PostgreSQL :
```bash
createdb bitdev_wallet
```

5. Exécuter le schéma SQL :
```bash
psql -d bitdev_wallet -f src/schema.sql
```

6. Démarrer le serveur :
```bash
node server.js
```

## API

La référence complète des endpoints (requêtes, réponses, erreurs) est dans **[ENDPOINTS.md](./ENDPOINTS.md)**.

Vue d'ensemble :

| Domaine | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/claim-bonus` |
| Wallet | `GET /api/wallet/balance` |
| Paiements | `POST /api/payments/invoice`, `POST /api/payments/pay` |

## Notes importantes

- Les soldes sont ajustés via l'API Admin LNbits
- L'authentification utilise les JWT tokens de LNbits
- Le faucet crédite 10000 sats à chaque nouvel utilisateur

## Sécurité

- Les clés API LNbits ne doivent jamais être exposées au frontend
- L'authentification est requise pour toutes les opérations sensibles
