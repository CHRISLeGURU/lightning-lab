import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight, Gift, LogOut, Wallet as WalletIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../hooks/useAuth';
import { useBtcPriceUsd, satsToUsd } from '../hooks/useBtcPriceUsd';
import { getBalance, type BalanceResponse } from '../services/api';
import { ReceiveModal } from '../components/wallet/ReceiveModal';
import { SendModal } from '../components/wallet/SendModal';

export function WalletPage() {
  const { token, user, logout, claimBonus } = useAuth();
  const [balance, setBalance] = useState<BalanceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [panel, setPanel] = useState<'receive' | 'send' | null>(null);
  const btcPriceUsd = useBtcPriceUsd();

  const fetchBalance = useCallback(async () => {
    if (!token) return;
    try {
      setBalance(await getBalance(token));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Impossible de charger le solde');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  const closeModal = useCallback(() => setPanel(null), []);

  const handlePaid = useCallback(async () => {
    await fetchBalance();
    setPanel(null);
  }, [fetchBalance]);

  const handleClaimBonus = useCallback(async () => {
    setClaiming(true);
    const ok = await claimBonus();
    setClaiming(false);
    if (ok) {
      toast.success('Bonus de bienvenue crédité : +10 000 sats');
      await fetchBalance();
    } else {
      toast.error("Impossible de réclamer le bonus pour le moment");
    }
  }, [claimBonus, fetchBalance]);

  if (loading) {
    return (
      <div className="auth-page">
        <div style={{ color: 'var(--ink-dim)' }}>Chargement…</div>
      </div>
    );
  }

  return (
    <div className="wallet-page">
      <div className="auth-glow" aria-hidden="true" />

      <header className="wallet-header">
        <div className="container wallet-header-inner">
          <Link to="/" className="auth-logo">
            <span className="logo-mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2 L5 13.5 L10.5 13.5 L8.5 22 L19 9.5 L12.5 9.5 Z" />
              </svg>
            </span>
            Lumina
          </Link>
          <div className="wallet-user">
            <span className="wallet-username">{user?.username}</span>
            <button className="btn btn-ghost wallet-logout" onClick={logout}>
              <LogOut size={15} />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="container wallet-main">
        <div className="wallet-balance-card">
          <span className="wallet-balance-label">
            <WalletIcon size={15} />
            Solde Lumina
          </span>
          <div className="wallet-balance">
            {balance ? balance.balance_sats.toLocaleString('fr-FR') : '—'}
            <span className="wallet-balance-unit">sats</span>
          </div>
          <span className="wallet-balance-sub">
            {balance ? `${balance.balance_msat.toLocaleString('fr-FR')} msat` : ''}
          </span>
          {balance && btcPriceUsd !== null && (
            <span className="wallet-balance-fiat">
              ≈ {satsToUsd(balance.balance_sats, btcPriceUsd).toFixed(2)} $
            </span>
          )}
        </div>

        {user?.bonus_claimed === false && (
          <div className="wallet-bonus-card">
            <div className="wallet-bonus-info">
              <span className="wallet-bonus-icon">
                <Gift size={18} />
              </span>
              <div>
                <b>Bonus de bienvenue disponible</b>
                <span>Réclamez vos 10 000 sats offerts</span>
              </div>
            </div>
            <button
              className="btn btn-primary"
              onClick={handleClaimBonus}
              disabled={claiming}
            >
              {claiming ? 'Créditation…' : 'Réclamer'}
            </button>
          </div>
        )}

        <div className="wallet-actions">
          <button className="wallet-action" onClick={() => setPanel('receive')}>
            <span className="wallet-action-icon receive">
              <ArrowDownLeft size={20} />
            </span>
            <b>Recevoir</b>
            <span>Générer une facture Lightning</span>
          </button>
          <button className="wallet-action" onClick={() => setPanel('send')}>
            <span className="wallet-action-icon send">
              <ArrowUpRight size={20} />
            </span>
            <b>Envoyer</b>
            <span>Payer une facture BOLT11</span>
          </button>
        </div>
      </main>

      {panel === 'receive' && (
        <ReceiveModal usdPrice={btcPriceUsd} onClose={closeModal} />
      )}
      {panel === 'send' && (
        <SendModal onClose={closeModal} onPaid={handlePaid} />
      )}
    </div>
  );
}
