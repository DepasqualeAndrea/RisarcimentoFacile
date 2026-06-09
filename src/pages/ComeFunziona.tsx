import { MessageCircle, FileSearch, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ComeFunziona() {
  const steps = [
    {
      icon: <MessageCircle size={32} className="text-accent" />,
      title: "1. Contatto Iniziale Gratuito",
      desc: "Tutto inizia con una chiamata o la compilazione del nostro modulo. Ci spieghi cosa è successo, valutiamo insieme la fattibilità e ti confermiamo subito se possiamo aiutarti."
    },
    {
      icon: <FileText size={32} className="text-accent" />,
      title: "2. Raccolta Documenti",
      desc: "Acquisiamo tutta la documentazione necessaria: referti medici, constatazione amichevole, verbali. Da questo momento, tu non dovrai più preoccuparti di nulla."
    },
    {
      icon: <FileSearch size={32} className="text-accent" />,
      title: "3. Perizia e Valutazione",
      desc: "I nostri periti e medici legali di fiducia quantificano esattamente l'entità del danno (materiale, biologico, morale), per essere certi di non lasciare nulla al caso."
    },
    {
      icon: <CheckCircle2 size={32} className="text-accent" />,
      title: "4. Trattativa e Liquidazione",
      desc: "Apriamo il sinistro e gestiamo la negoziazione con la compagnia assicurativa. Chiudiamo la pratica solo quando otteniamo il massimo importo per te. Il nostro compenso sarà una percentuale calcolata solo sulla somma recuperata."
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <div className="bg-[#1A1A1A] pt-28 pb-20 border-b border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 text-center text-white">
          <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Il Metodo</p>
          <h1 className="text-[48px] md:text-[64px] font-black tracking-tight uppercase mb-6 leading-none">Come Funziona</h1>
          <p className="text-[20px] font-light text-white/80 max-w-2xl mx-auto leading-relaxed">
            Il nostro processo è studiato per toglierti ogni stress. Zero pensieri, zero anticipi, massimo risultato.
          </p>
        </div>
      </div>

      <div className="py-20 px-4 sm:px-8 max-w-[1000px] mx-auto">
        <div className="space-y-12">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col md:flex-row items-start md:items-center bg-white p-8 border border-gray-200">
              <div className="w-[88px] h-[88px] bg-background flex items-center justify-center shrink-0 mb-6 md:mb-0 md:mr-8 border border-gray-200">
                {step.icon}
              </div>
              <div>
                <h3 className="text-[20px] font-bold uppercase tracking-wider text-primary-dark mb-3">{step.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center border-t border-gray-200 pt-20">
          <h3 className="text-[32px] font-black uppercase tracking-tight text-gray-900 mb-8">Pronto per iniziare?</h3>
          <Link 
            to="/prenota" 
            className="inline-flex items-center bg-accent text-white font-bold px-10 py-5 hover:bg-accent-light transition-colors uppercase tracking-[0.2em] text-xs"
          >
            Prenota la tua consulenza <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
