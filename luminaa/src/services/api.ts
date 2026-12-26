const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:3000/api';

// ---------- Auth ----------

export interface RegisterResponse {
  user_id: string;
  lnbits_user_id: string;
  access_token: string;
  token_type: string;
  faucet_amount: number;
  bonus_claimed: boolean;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface WalletInfo {
  id: string;
  name: string;
  balance_msat: number;
  currency: string;
  wallet_type: string;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string | null;
  bonus_claimed: boolean | null;
  wallets: WalletInfo[];
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  password: string;
}

function extractError(error: unknown, fallback: string): string {
  if (error && typeof error === 'object') {
    const body = error as Record<string, unknown>;
    const msg = body.error ?? body.message ?? body.detail;
    if (typeof msg === 'string' && msg) return msg;
  }
  return fallback;
}

async function fetchApi(path: string, options: RequestInit): Promise<Response> {
  try {
    return await fetch(`${API_BASE_URL}${path}`, options);
  } catch {
    throw new Error('Impossible de joindre le serveur. Vérifiez que le backend est démarré ou réessayez plus tard.');
  }
}

async function post<T>(path: string, body: unknown, fallback: string): Promise<T> {
  const response = await fetchApi(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(extractError(data, fallback));
  }

  return response.json();
}

async function get<T>(path: string, token: string, fallback: string): Promise<T> {
  const response = await fetchApi(path, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(extractError(data, fallback));
  }

  return response.json();
}

export function login(credentials: LoginCredentials): Promise<LoginResponse> {
  return post('/auth/login', credentials, 'Identifiants incorrects ou service indisponible');
}

export function register(credentials: RegisterCredentials): Promise<RegisterResponse> {
  return post('/auth/register', credentials, "L'inscription a échoué, réessayez");
}

export function getMe(token: string): Promise<UserProfile> {
  return get('/auth/me', token, 'Session expirée, reconnectez-vous');
}

export function claimBonus(token: string): Promise<{ bonus_claimed: boolean }> {
  return postAuthed('/auth/claim-bonus', token, {}, 'Impossible de réclamer le bonus');
}

// ---------- Wallet ----------

export interface BalanceResponse {
  balance_msat: number;
  balance_sats: number;
  wallet_id: string;
}

export function getBalance(token: string): Promise<BalanceResponse> {
  return get('/wallet/balance', token, 'Impossible de charger le solde');
}

// ---------- Payments ----------

export interface InvoiceResponse {
  payment_hash: string;
  payment_request: string;
  checking_id: string;
}

export interface PayResponse {
  payment_hash: string;
  checking_id: string;
}

export function createInvoice(
  token: string,
  amount: number,
  memo?: string,
): Promise<InvoiceResponse> {
  return postAuthed('/payments/invoice', token, { amount, memo }, 'Impossible de générer la facture');
}

export function payInvoice(token: string, bolt11: string): Promise<PayResponse> {
  return postAuthed('/payments/pay', token, { bolt11 }, "Impossible d'effectuer le paiement");
}

async function postAuthed<T>(path: string, token: string, body: unknown, fallback: string): Promise<T> {
  const response = await fetchApi(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(extractError(data, fallback));
  }

  return response.json();
}
