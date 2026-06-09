import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function FinalCta() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    telefono: '',
    tipo: 'Incidente Stradale',
    consent: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.consent) {
      console.log('Form submission (simulated)', formData);
      alert('Richiesta inviata con successo. Verrai ricontattato a breve.');
      navigate('/');
    }
  };

  return (
    <section className="py-20 md:py-24 bg-primary-dark relative overflow-hidden">
      {/* Decorative bg elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#111] skew-x-12 translate-x-1/4"></div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="bg-background border border-gray-200 overflow-hidden flex flex-col md:flex-row">
          
          <div className="w-full md:w-[45%] p-10 md:p-14 bg-[#1A1A1A] text-white text-center md:text-left flex flex-col justify-center">
            <h2 className="text-[40px] md:text-[56px] leading-[0.9] font-black tracking-tight uppercase mb-6">
              Ottieni il risarcimento che meriti.
            </h2>
            <p className="text-[18px] text-gray-300 font-light leading-relaxed mb-8">
              Non firmare nessuna quietanza all'assicurazione prima di averci consultato. 
              La prima valutazione del tuo caso è gratuita e senza impegno.
            </p>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <a 
                href="https://wa.me/390000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white font-bold py-3 px-6 rounded shadow-md hover:bg-[#20bd5a] transition-colors flex items-center"
              >
                Chatta su WhatsApp
              </a>
            </div>
          </div>

          <div className="w-full md:w-[55%] p-10 md:p-14 bg-white relative">
                <div className="flex items-center gap-2 mb-8 border-b border-[#333] pb-4">
                  <div className="w-8 h-[1px] bg-[#C5A059]"></div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A059]">Zero Anticipi</span>
                </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Nome e Cognome *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-gray-900 focus:outline-none focus:border-accent transition-all font-light"
                    placeholder="Mario Rossi"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Telefono *</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.telefono}
                    onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-gray-900 focus:outline-none focus:border-accent transition-all font-light"
                    placeholder="333 1234567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Tipologia Sinistro</label>
                <select 
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                  className="w-full bg-white border border-gray-200 px-4 py-3 text-gray-900 focus:outline-none focus:border-accent transition-all font-light"
                >
                  <option>Incidente stradale</option>
                  <option>Danni immobile (Infiltrazioni, Incendi)</option>
                  <option>Infortuni (Lavoro, Sport)</option>
                  <option>Responsabilità Civile / Malasanità</option>
                  <option>Altro / Da valutare</option>
                </select>
              </div>

              <div className="flex items-start">
                <input 
                  type="checkbox" 
                  id="gdpr-consent" 
                  required
                  checked={formData.consent}
                  onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                  className="mt-1 mr-3 rounded text-primary focus:ring-primary h-4 w-4" 
                />
                <label htmlFor="gdpr-consent" className="text-sm text-gray-600 leading-snug">
                  Ho letto e accetto la <a href="/privacy-policy" className="text-primary underline">Privacy Policy</a>. Acconsento al trattamento dei miei dati personali per essere ricontattato.
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full bg-accent hover:bg-accent-light text-white font-bold text-xs uppercase tracking-[0.2em] py-5 transition-colors"
              >
                Invia Richiesta
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
