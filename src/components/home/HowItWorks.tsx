import { MessageCircle, FileSearch, CheckCircle2 } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: <MessageCircle size={32} className="text-accent" />,
      title: "Contattaci gratis",
      desc: "Chiamaci o compila il modulo online. La prima consulenza per capire la fattibilità del tuo caso è sempre gratuita."
    },
    {
      icon: <FileSearch size={32} className="text-accent" />,
      title: "Valutiamo il tuo caso",
      desc: "Analizziamo la documentazione, nominiamo i periti necessari e formuliamo la richiesta danni più alta possibile."
    },
    {
      icon: <CheckCircle2 size={32} className="text-accent" />,
      title: "Ottieni il massimo",
      desc: "Trattiamo con l'assicurazione. Tu ricevi l'indennizzo corretto, e solo a risultato ottenuto tratteniamo la nostra percentuale."
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 text-center">
        <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Il Metodo</p>
        <h2 className="text-[40px] md:text-[56px] leading-[0.9] font-black tracking-tight uppercase text-primary-dark mb-4">
          Come Funziona
        </h2>
        <p className="text-[20px] font-light text-gray-600 max-w-[600px] mx-auto mb-16 leading-relaxed">
          Un percorso chiaro, trasparente e senza pensieri in tre semplici passaggi.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Decorative dashed line behind steps (desktop only) */}
          <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-gray-200 z-0"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center">
              <div className="w-[88px] h-[88px] bg-background flex items-center justify-center border border-gray-200 mb-6 transition-colors group-hover:border-accent">
                {step.icon}
              </div>
              <div className="text-accent font-black text-4xl mb-2 opacity-30">{String(idx + 1).padStart(2, '0')}</div>
              <h3 className="text-[14px] text-primary-dark uppercase tracking-widest font-bold mb-3">{step.title}</h3>
              <p className="text-gray-600 font-light text-[16px] leading-relaxed max-w-[320px]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
