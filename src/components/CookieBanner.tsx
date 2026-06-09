import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('rf_cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('rf_cookie_consent', JSON.stringify({ essential: true, analytics: true }));
    setIsVisible(false);
  };

  const acceptEssentialOnly = () => {
    localStorage.setItem('rf_cookie_consent', JSON.stringify({ essential: true, analytics: false }));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] bg-white border-t-2 border-primary-dark p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      
      <div className="flex-1">
        <p className="text-[14px] text-gray-600 font-light leading-relaxed m-0">
          Utilizziamo cookie tecnici necessari al funzionamento del sito e, previo tuo consenso, cookie analitici per migliorare l'esperienza. Nessun cookie di profilazione.
          <Link to="/cookie-policy" className="text-primary underline px-1">Leggi la cookie policy</Link>.
        </p>

        {showDetails && (
          <div className="mt-4 p-4 bg-gray-50 rounded-md">
            <div className="flex justify-between items-center py-2 text-sm border-b border-gray-200">
              <span className="text-gray-700">Cookie tecnici (essenziali)</span>
              <span className="bg-green-100 text-green-800 font-bold px-2 py-1 rounded text-xs">Sempre attivi</span>
            </div>
            <div className="flex justify-between items-center py-2 text-sm">
              <span className="text-gray-700">Google Analytics (statistiche anonime)</span>
              <span className="bg-orange-100 text-orange-800 font-bold px-2 py-1 rounded text-xs">Opzionali</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-600 hover:bg-gray-100 transition-colors"
        >
          {showDetails ? 'Nascondi dettagli' : 'Personalizza'}
        </button>
        <button 
          onClick={acceptEssentialOnly}
          className="px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] border border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors"
        >
          Solo essenziali
        </button>
        <button 
          onClick={acceptAll}
          className="px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] bg-accent text-white hover:bg-accent-light transition-colors"
        >
          Accetta tutti
        </button>
      </div>

    </div>
  );
}
