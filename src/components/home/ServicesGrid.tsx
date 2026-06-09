import { Car, Home, HeartPulse, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesGrid() {
  const services = [
    {
      icon: <Car size={24} className="text-primary" />,
      title: "Incidenti Stradali",
      desc: "Tamponamenti, urti con veicoli, pedoni o ciclisti investiti. Otteniamo il risarcimento per danni fisici e materiali.",
      link: "/servizi"
    },
    {
      icon: <Home size={24} className="text-primary" />,
      title: "Danni Immobili",
      desc: "Infiltrazioni, incendi, danni da eventi atmosferici. Non accontentarti della stima al ribasso del perito assicurativo.",
      link: "/servizi"
    },
    {
      icon: <HeartPulse size={24} className="text-primary" />,
      title: "Infortuni",
      desc: "Infortuni sul lavoro, sportivi o nel tempo libero. Valutiamo correttamente il danno biologico e i giorni di invalidità.",
      link: "/servizi"
    },
    {
      icon: <Shield size={24} className="text-primary" />,
      title: "Responsabilità Civile",
      desc: "Cadute per insidie stradali, malasanità o danni cagionati da terzi. Ti difendiamo per ottenere il giusto ristoro.",
      link: "/servizi"
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-[600px]">
            <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Aree di Intervento</p>
            <h2 className="text-[40px] md:text-[56px] leading-[0.9] font-black tracking-tight uppercase text-primary-dark mb-4">
              Tipologie di Sinistri
            </h2>
            <p className="text-[20px] font-light text-gray-600 leading-relaxed">
              Gestiamo pratiche risarcitorie in ogni ambito civile. Scegli il tuo caso per scoprire come possiamo aiutarti a ottenere di più.
            </p>
          </div>
          <Link 
            to="/servizi"
            className="flex items-center font-bold text-primary hover:text-accent transition-colors shrink-0"
          >
            Vedi tutti i servizi <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <Link 
              key={idx}
              to={service.link}
              className="group bg-white border border-gray-200 p-8 hover:bg-gray-50 transition-all duration-300 border-t-2 hover:border-t-accent"
            >
              <div className="w-[48px] h-[48px] bg-background border border-gray-200 flex items-center justify-center mb-8">
                {service.icon}
              </div>
              <h3 className="text-[16px] uppercase tracking-wider text-gray-900 font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 font-light text-[16px] leading-relaxed mb-8 max-h-[4.5em] overflow-hidden text-ellipsis">
                {service.desc}
              </p>
              <div className="flex items-center text-xs uppercase tracking-widest text-accent font-bold group-hover:text-accent-light">
                Scopri di più <ArrowRight size={16} className="ml-2" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
