# API Endpoints - Documentation Frontend

Documentation des endpoints API pour l'intégration frontend.

## Base URL
```
http://127.0.0.1:3000
```

---

## Authentification

### POST `/api/auth/register`

Inscription d'un nouvel utilisateur avec faucet 10000 sats.

**Requête cURL :**
```bash
curl -X POST http://127.0.0.1:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"satoshi","password":"secure_password"}'
```

**Body :**
```json
{
  "username": "string (requis)",
  "password": "string (requis)",
  "email": "string (optionnel)"
}
```

**Réponse :**
```json
{
  "user_id": "uuid",
  "lnbits_user_id": "uuid",
  "access_token": "jwt_token",
  "token_type": "bearer",
  "faucet_amount": 10000,
  "bonus_claimed": true
}
```

**Notes :**
- L'utilisateur reçoit automatiquement 10000 sats de bonus
- Le `access_token` doit être stocké pour les requêtes authentifiées
- Le `bonus_claimed` indique si le bonus a déjà été réclamé

---

### POST `/api/auth/login`

Authentification d'un utilisateur existant.

**Requête cURL :**
```bash
curl -X POST http://127.0.0.1:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"satoshi","password":"secure_password"}'
```

**Body :**
```json
{
  "username": "string (requis)",
  "password": "string (requis)"
}
```

**Réponse :**
```json
{
  "access_token": "jwt_token",
  "token_type": "bearer"
}
```

**Notes :**
- Le `access_token` doit être inclus dans le header `Authorization: Bearer {token}` pour les requêtes protégées

---

### GET `/api/auth/me`

Récupérer le profil et les wallets de l'utilisateur connecté.

**Requête cURL :**
```bash
curl -X GET http://127.0.0.1:3000/api/auth/me \
  -H "Authorization: Bearer {jwt_token}"
```

**Headers :**
```
Authorization: Bearer {jwt_token}
```

**Réponse :**
```json
{
  "id": "uuid",
  "username": "satoshi",
  "email": null,
  "bonus_claimed": true,
  "wallets": [
    {
      "id": "uuid",
      "name": "LNbits wallet",
      "balance_msat": 10000000,
      "currency": "USD",
      "wallet_type": "lightning"
    }
  ]
}
```

**Notes :**
- `balance_msat` est en millisecondats (1000 msat = 1 sat)
- Pour obtenir le solde en sats : `balance_msat / 1000`
- `bonus_claimed` indique si le bonus de bienvenue a été crédité (`false` = bonus réclamable via `/api/auth/claim-bonus`)

---

### POST `/api/auth/claim-bonus`

Réclamer le bonus de bienvenue (si pas encore réclamé).

**Requête cURL :**
```bash
curl -X POST http://127.0.0.1:3000/api/auth/claim-bonus \
  -H "Authorization: Bearer {jwt_token}"
```

**Headers :**
```
Authorization: Bearer {jwt_token}
```

**Réponse :**
```json
{
  "message": "Bonus de bienvenue crédité avec succès",
  "amount": 10000
}
```

**Notes :**
- Erreur `400` si le bonus a déjà été réclamé
- Le bonus est généralement automatiquement crédité lors de l'inscription
- Cet endpoint peut être utilisé si le processus automatique échoue

---

## Wallet

### GET `/api/wallet/balance`

Récupérer le solde du wallet Lightning.

**Requête cURL :**
```bash
curl -X GET http://127.0.0.1:3000/api/wallet/balance \
  -H "Authorization: Bearer {jwt_token}"
```

**Headers :**
```
Authorization: Bearer {jwt_token}
```

**Réponse :**
```json
{
  "balance_msat": 10000000,
  "balance_sats": 10000,
  "wallet_id": "uuid"
}
```

**Notes :**
- `balance_msat` : solde en millisecondats
- `balance_sats` : solde en sats (pré-calculé pour faciliter l'affichage)
- `wallet_id` : identifiant du wallet LNbits

---

## Paiements

### POST `/api/payments/invoice`

Générer une facture Lightning pour recevoir des sats.

**Requête cURL :**
```bash
curl -X POST http://127.0.0.1:3000/api/payments/invoice \
  -H "Authorization: Bearer {jwt_token}" \
  -H "Content-Type: application/json" \
  -d '{"amount":500,"memo":"Test payment"}'
```

**Headers :**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Body :**
```json
{
  "amount": "number (requis, en sats, entier positif)",
  "memo": "string (optionnel, description du paiement)"
}
```

**Réponse :**
```json
{
  "payment_hash": "hash",
  "payment_request": "lnbc...",
  "checking_id": "uuid"
}
```

**Notes :**
- `payment_request` est la facture BOLT11 à afficher sous forme de QR code
- `amount` doit être un entier positif en sats

---

### POST `/api/payments/pay`

Payer une facture Lightning.

**Requête cURL :**
```bash
curl -X POST http://127.0.0.1:3000/api/payments/pay \
  -H "Authorization: Bearer {jwt_token}" \
  -H "Content-Type: application/json" \
  -d '{"bolt11":"lnbc..."}'
```

**Headers :**
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Body :**
```json
{
  "bolt11": "string (requis, facture BOLT11 complète)"
}
```

**Réponse :**
```json
{
  "payment_hash": "hash",
  "checking_id": "uuid"
}
```

**Notes :**
- Le `bolt11` est la facture complète copiée depuis un autre wallet
- Le paiement est débité du solde de l'utilisateur
- Erreur `400` si la facture est invalide, expirée ou si les fonds sont insuffisants

---

## Erreurs communes

### 401 Unauthorized
- Token manquant ou invalide dans le header `Authorization`

### 400 Bad Request
- Paramètres manquants ou invalides dans le body

### 404 Not Found
- Utilisateur ou wallet Lightning introuvable

### 502 Bad Gateway
- Impossible de contacter LNbits (vérifier que LNbits est démarré)

---

## Notes importantes pour le frontend

1. **Stockage du token** : Le JWT token doit être stocké de manière sécurisée (localStorage ou sessionStorage)

2. **Header Authorization** : Toutes les requêtes protégées doivent inclure :
   ```
   Authorization: Bearer {token}
   ```

3. **Conversion des soldes** :
   - `balance_msat` / 1000 = solde en sats
   - `balance_sats` est déjà pré-calculé

4. **Gestion des erreurs** : Toujours vérifier le status code HTTP et le body de la réponse

5. **CORS** : Le backend est configuré pour accepter les requêtes depuis `http://localhost:5173`
