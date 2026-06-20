'use client';

import { useState, useEffect } from 'react';
import { Download, Loader2 } from 'lucide-react';

interface LeadFormProps {
  source: string;
  interest?: string;
  buttonText?: string;
  onSuccess?: (message: string) => void;
  onError?: (message: string) => void;
}

export default function LeadForm({
  source,
  interest,
  buttonText = 'Descargar Guía',
  onSuccess,
  onError,
}: LeadFormProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [utms, setUtms] = useState({
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      // Difeir la llamada para evitar el render en cascada síncrono en useEffect
      setTimeout(() => {
        setUtms({
          utmSource: params.get('utm_source') || '',
          utmMedium: params.get('utm_medium') || '',
          utmCampaign: params.get('utm_campaign') || '',
        });
      }, 0);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source,
          interest,
          ...utms,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        if (onSuccess) {
          onSuccess(data.message || '¡Suscripción exitosa!');
        }
        setEmail('');
        // Guardar estado local para evitar molestar de nuevo
        localStorage.setItem('tecnotools_lead_subscribed', 'true');
      } else {
        if (onError) {
          onError(data.error || 'Error al suscribirse.');
        }
      }
    } catch {
      if (onError) {
        onError('Hubo un error de conexión.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
      <input
        type="email"
        required
        disabled={loading}
        placeholder="Tu mejor correo..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-slate-800 bg-white placeholder-slate-400 text-sm transition-all min-h-[44px]"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-400 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md hover:shadow-lg text-sm min-h-[44px]"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            {buttonText}
            <Download className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
