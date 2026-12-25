import { useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../Modal';
import { useAuth } from '../../hooks/useAuth';
import { payInvoice } from '../../services/api';

interface SendModalProps {
  onClose: () => void;
  onPaid: () => Promise<void> | void;
}

export function SendModal({ onClose, onPaid }: SendModalProps) {
  const { token } = useAuth();
  const [bolt11, setBolt11] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setBusy(true);
    try {
      await payInvoice(token, bolt11.trim());
      toast.success('Paiement envoyé');
      setBolt11('');
      await onPaid();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Échec du paiement");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title="Envoyer des sats" onClose={onClose}>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="auth-field">
          <label className="auth-label" htmlFor="pay-bolt11">Facture BOLT11</label>
          <textarea
            id="pay-bolt11"
            rows={4}
            placeholder="lnbc…"
            value={bolt11}
            onChange={(e) => setBolt11(e.target.value)}
            required
            autoFocus
            className="auth-input wallet-textarea"
          />
        </div>
        <button type="submit" disabled={busy || !bolt11.trim()} className="btn btn-primary auth-submit">
          {busy ? 'Paiement…' : 'Payer'}
        </button>
      </form>
    </Modal>
  );
}
