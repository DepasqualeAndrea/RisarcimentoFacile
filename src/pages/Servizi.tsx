import { Car, Home, HeartPulse, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Servizi() {
  const servizi = [
    {
      id: "incidenti-stradali",
      icon: <Car size={40} className="text-primary mb-6" />,
      title: "Incidenti Stradali",
      desc: "L'infortunistica stradale è il nostro campo di battaglia quotidiano. Se sei stato coinvolto in un sinistro stradale come conducente, passeggero o pedone, l'assicurazione cercherà di liquidare il danno rapidamente e al ribasso. Noi interveniamo per calcolare il reale danno biologico, il danno morale, e ricostruire l'esatta dinamica dell'incidente, ottenendo una liquidazione completa."
    },
    {
      id: "danni-immobili",
      icon: <Home size={40} className="text-primary mb-6" />,
      title: "Danni agli Immobili",
      desc: "Allagamenti, incendi, danni da maltempo o responsabilità condominiali. Spesso le perizie assicurative escludono alcune voci di spesa fondamentali o applicano svalutazioni ingiuste. I nostri periti tecnici redigono perizie di parte incontestabili per costringere la compagnia a riconoscere l'intero valore del danno subito."
    },
    {
      id: "infortuni",
      icon: <HeartPulse size={40} className="text-primary mb-6" />,
      title: "Infortuni Polizza Privata",
      desc: "Se hai stipulato una polizza infortuni privata, potresti scontrarti con franchigie e tabelle mediche a te svantaggiose. Un nostro medico legale ti affiancherà nella valutazione dei postumi invalidanti, per assicurarti che la percentuale di invalidità riconosciuta sia quella corretta, massimizzando l'indennizzo."
    },
    {
      id: "responsabilita-civile",
      icon: <Shield size={40} className="text-primary mb-6" />,
      title: "Responsabilità Civile",
      desc: "Insidie stradali (buche non segnalate), infortuni sul luogo di lavoro non riconosciuti dall'INAIL, lesioni in strutture aperte al pubblico o casi di malasanità medica. Costruiamo la prova della responsabilità di terzi e chiediamo il risarcimento integrale di tutti i danni subiti (patrimoniali e non patrimoniali)."
    }
  ];

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="bg-[#1A1A1A] pt-28 pb-20 mb-16 border-b border-gray-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 text-center text-white">
          <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Aree di Intervento</p>
          <h1 className="text-[48px] md:text-[64px] font-black tracking-tight uppercase mb-6 leading-none">I Nostri Servizi</h1>
          <p className="text-[20px] font-light text-white/80 max-w-2xl mx-auto leading-relaxed">
            Ogni sinistro ha le sue regole. Noi le conosciamo tutte e le usiamo a tuo vantaggio.
          </p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-8 space-y-12">
        {servizi.map((servizio) => (
          <div key={servizio.id} id={servizio.id} className="bg-white p-8 md:p-12 border border-gray-200 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-accent"></div>
            {servizio.icon}
            <h2 className="text-[28px] font-black uppercase tracking-tight text-primary-dark mb-4">{servizio.title}</h2>
            <p className="text-gray-600 font-light text-[18px] leading-relaxed mb-8">{servizio.desc}</p>
            <Link 
              to="/prenota" 
              className="inline-flex items-center text-[11px] font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
            >
              Richiedi valutazione per questo caso <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
