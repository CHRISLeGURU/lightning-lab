import { useState } from 'react';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '../Modal';
import { useAuth } from '../../hooks/useAuth';
import { satsToUsd } from '../../hooks/useBtcPriceUsd';
import { createInvoice, type InvoiceResponse } from '../../services/api';

interface ReceiveModalProps {
  usdPrice: number | null;
  onClose: () => void;
}

export function ReceiveModal({ usdPrice, onClose }: ReceiveModalProps) {
  const { token } = useAuth();
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [invoice, setInvoice] = useState<InvoiceResponse | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const sats = Number(amount);
    if (!Number.isInteger(sats) || sats <= 0) {
      toast.error('Montant invalide (entier de sats positif requis)');
      return;
    }
    setBusy(true);
    try {
      setInvoice(await createInvoice(token, sats, memo || undefined));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Échec de la création de la facture');
    } finally {
      setBusy(false);
    }
  };

  const copyInvoice = async () => {
    if (!invoice) return;
    await navigator.clipboard.writeText(invoice.payment_request);
    toast.success('Facture copiée dans le presse-papiers');
  };

  const satsNum = Number(amount);
  const showConversion =
    Number.isInteger(satsNum) && satsNum > 0 && usdPrice !== null;

  return (
    <Modal title="Recevoir des sats" onClose={onClose}>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-field">
          <label className="auth-label" htmlFor="invoice-amount">Montant (sats)</label>
          <input
            id="invoice-amount"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="ex. 1000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            autoFocus
            className="auth-input"
          />
        </div>
        {showConversion && (
          <p className="wallet-conversion">
            ≈ {satsToUsd(satsNum, usdPrice).toFixed(2)} $
          </p>
        )}
        <div className="auth-field">
          <label className="auth-label" htmlFor="invoice-memo">Mémo (optionnel)</label>
          <input
            id="invoice-memo"
            type="text"
            placeholder="ex. Café"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            className="auth-input"
          />
        </div>
        <button type="submit" disabled={busy} className="btn btn-primary auth-submit">
          {busy ? 'Génération…' : 'Générer la facture'}
        </button>
      </form>

      {invoice && (
        <div className="wallet-invoice">
          <div className="wallet-invoice-row">
            <span className="auth-label">Facture BOLT11</span>
            <button type="button" className="btn btn-ghost wallet-copy" onClick={copyInvoice}>
              <Copy size={14} />
              Copier
            </button>
          </div>
          <code className="wallet-bolt11">{invoice.payment_request}</code>
          <span className="wallet-hash">hash : {invoice.payment_hash.slice(0, 16)}…</span>
        </div>
      )}
    </Modal>
  );
}
