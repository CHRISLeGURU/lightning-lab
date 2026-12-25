# Lumina — Frontend

Interface React du portefeuille Lightning **Lumina**, projet éducatif pour
apprendre le Lightning Network. Consomme l'API `bitdev-backend` (voir
`../bitdev-backend/README.md`).

> ⚠️ Démo sans valeur réelle — les fonds sont simulés via
> [LNbits](https://github.com/lnbits/lnbits) FakeWallet.

## Stack

React 19 · TypeScript · Vite · React Router · sonner (toasts) · lucide-react
(icônes) · CSS custom (tokens dans `src/index.css`, pas de Tailwind)

## Fonctionnalités

- Landing minimaliste (Hero + marquee)
- Page `/a-propos` publique : présentation du projet, comparatif
  Bitcoin/Lightning, architecture, guide de setup
- Inscription / connexion JWT, session persistée (`localStorage`)
- Page wallet : solde sats/msat + équivalent USD, génération de factures
  BOLT11, paiement de factures externes — via modals
- Carte « bonus de bienvenue » (10 000 sats) pour les users éligibles
- Toasts de retour (succès/erreurs) via `sonner`

## Démarrage

```bash
npm install
npm run dev
```

Nécessite le backend lancé sur `http://127.0.0.1:3000` (voir
`../bitdev-backend/README.md`). L'URL de l'API est configurée dans
`src/services/api.ts` (`API_BASE_URL`).

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de dev Vite |
| `npm run build` | `tsc -b` + build de production |
| `npm run preview` | preview du build |
| `npm run lint` | oxlint |

## Structure

```
src/
├── components/        # Hero, Marquee, AuthShell, Modal, ProtectedRoute
│   └── wallet/        # ReceiveModal, SendModal
├── hooks/             # useAuth (contexte), useBtcPriceUsd
├── pages/             # Login, Register, Wallet, About (/a-propos)
└── services/api.ts    # client API typé (auth, wallet, payments)
```
