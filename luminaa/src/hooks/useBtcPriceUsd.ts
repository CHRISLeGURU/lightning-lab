import { useEffect, useState } from 'react';

// Prix BTC spot en USD via l'API publique mempool.space — un fetch par session.
// Retourne null si l'API est injoignable : le fiat est alors masqué.
export function useBtcPriceUsd(): number | null {
  const [usd, setUsd] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('https://mempool.space/api/v1/prices')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.USD === 'number') {
          setUsd(data.USD);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return usd;
}

// 1 BTC = 100 000 000 sats
export function satsToUsd(sats: number, usdPrice: number): number {
  return (sats / 100_000_000) * usdPrice;
}
