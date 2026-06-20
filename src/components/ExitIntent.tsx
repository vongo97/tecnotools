'use client';

import { useState, useEffect } from 'react';
import { Gift, X, Loader2 } from 'lucide-react';

interface ExitIntentProps {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

export default function ExitIntent({ onSuccess, onError }: ExitIntentProps) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Verificar si ya se ha suscrito o si ya vio el exit intent
    const isSubscribed = localStorage.getItem('tecnotools_lead_subscribed');
    const isSeen = localStorage.getItem('tecnotools_exit_intent_seen');

    if (isSubscribed || isSeen) return;

    const handleMouseLeave = (e: MouseEvent) => {
      // clientY < 0 significa que el cursor salió por arriba de la ventana (barra de pestañas o cerrar)
      if (e.clientY < 0) {
        setShow(true);
        localStorage.setItem('tecnotools_exit_intent_seen', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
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
          source: 'exit-intent',
          interest: 'general',
        }),
      });

      const data = await res.json();

      if (res.ok) {
        onSuccess(data.message || '¡Te has suscrito con éxito! Revisa tu correo.');
        localStorage.setItem('tecnotools_lead_subscribed', 'true');
        setShow(false);
      } else {
        onError(data.error || 'Hubo un error al procesar tu solicitud.');
      }
    } catch {
      onError('Error de red al intentar suscribirse.');
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white p-8 rounded-3xl max-w-md w-full relative text-center shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-100">
        <button
          onClick={() => setShow(false)}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Gift className="w-8 h-8 text-emerald-600 animate-bounce" />
        </div>

        <h3 className="text-2xl font-extrabold text-slate-900 mb-2 leading-tight">
          ¡Espera un momento!
        </h3>
        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
          Antes de irte, llévate gratis nuestra <strong>Guía Tecnológica 2026</strong>. Las 10 herramientas y gadgets indispensables que dispararán tu productividad.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            required
            disabled={loading}
            placeholder="Tu mejor correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 rounded-xl text-center outline-none text-slate-800 text-sm transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-400 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              'Sí, quiero mi guía gratis'
            )}
          </button>
          <button
            type="button"
            onClick={() => setShow(false)}
            className="mt-2 text-xs text-slate-400 hover:text-slate-600 transition-colors underline"
          >
            No gracias, prefiero perderme los descuentos
          </button>
        </form>
      </div>
    </div>
  );
}
