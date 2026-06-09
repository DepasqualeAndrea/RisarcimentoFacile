import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[620px] md:h-screen max-h-[900px] flex items-center">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2070&auto=format&fit=crop")', opacity: 0.15 }}
      >
        <div className="absolute inset-0 bg-background/80"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 w-full relative z-10 flex text-center md:text-left flex-col md:flex-row mt-10 md:mt-0">
        <div className="max-w-[680px] w-full flex flex-col md:flex-row relative">
          {/* Vertical gold line - decorative */}
          <div className="hidden md:block w-[3px] h-[60px] bg-accent absolute -left-6 top-6"></div>

          <div>
            <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Legal Excellence • Sinistri Stradali</p>
            <h1 className="text-primary-dark text-[40px] md:text-[64px] lg:text-[80px] leading-[0.85] font-black tracking-tight uppercase mb-8">
              Più Valore al<br/>Tuo Danno.
            </h1>
            <p className="text-gray-600 text-[20px] md:text-[24px] font-light leading-relaxed mb-10 max-w-2xl">
              Noi ti aiutiamo a ottenere il massimo risarcimento, senza costi anticipati e senza alcun rischio. Se non vinciamo, non paghi nulla.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <Link
                to="/prenota"
                className="bg-accent hover:bg-accent-light text-white font-bold text-xs uppercase tracking-[0.2em] py-5 px-10 transition-colors text-center"
              >
                Prenota Consulenza Gratuita
              </Link>
              <Link
                to="/come-funziona"
                className="bg-transparent border border-primary-dark hover:bg-gray-100 text-primary-dark font-bold text-xs uppercase tracking-[0.2em] py-5 px-10 transition-colors text-center"
              >
                Scopri Come Funziona
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
