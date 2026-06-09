import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function FaqPreview() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Quanto tempo ci vuole per ottenere il risarcimento?",
      a: "Dipende dalla gravità del danno e dalla collaborazione della compagnia assicurativa. In genere un danno materiale o lievi lesioni si risolvono in 60-90 giorni, mentre per lesioni gravi i tempi possono allungarsi per attendere la stabilizzazione clinica."
    },
    {
      q: "Costa qualcosa se non si ottiene il risarcimento?",
      a: "No, assolutamente nulla. Il nostro studio lavora con la clausola del 'patto di quota lite': il nostro onorario matura solo al raggiungimento del risultato proporzionalmente all'importo liquidato. Senza risarcimento, non c'è costo."
    },
    {
      q: "Che documenti servono per aprire una pratica?",
      a: "CAI (Constatazione Amichevole), referti del pronto soccorso, fatture di eventuali spese mediche o meccaniche, fotografie del luogo dell'incidente o dei danni, e dati anagrafici. Ma non preoccuparti, ti guidiamo noi passo dopo passo."
    },
    {
      q: "L'assicurazione mi ha già mandato un assegno, posso ancora rivolgermi a voi?",
      a: "Sì, se l'importo è insufficiente. Spesso viene inviato a titolo di 'acconto sul maggior danno'. Trattenendo l'importo solo come acconto, si riapre e si formula una nuova richiesta per integrare la cifra restante dovuta."
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-white border-t border-gray-200">
      <div className="max-w-[800px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Informazioni</p>
          <h2 className="text-[40px] md:text-[56px] leading-[0.9] font-black tracking-tight uppercase text-primary-dark mb-4">
            Domande Frequenti
          </h2>
          <p className="text-[20px] font-light text-gray-600 leading-relaxed">
            I dubbi più comuni dei nostri assistiti prima di iniziare la procedura.
          </p>
        </div>

        <div className="space-y-4 mb-10">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`border transition-colors duration-slow ${
                openIdx === idx ? 'border-primary bg-background' : 'border-gray-200 bg-white hover:border-accent'
              }`}
            >
              <button
                className="w-full text-left px-6 py-5 focus:outline-none flex justify-between items-center"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-bold text-gray-900 text-[16px] md:text-[18px] pr-4">{faq.q}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-primary shrink-0 transition-transform duration-300 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-slow ${
                  openIdx === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 pt-0 text-gray-600 leading-[1.65]">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            to="/faq" 
            className="text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors underline underline-offset-4"
          >
            Tutte le FAQ sulle pratiche legali 
          </Link>
        </div>
      </div>
    </section>
  );
}
