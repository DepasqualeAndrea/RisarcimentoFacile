export default function ProblemSolution() {
  return (
    <section className="py-20 md:py-24 bg-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-x-20">
          
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <div className="relative overflow-hidden shadow-none border max-w-md mx-auto border-gray-200">
              <img 
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
                alt="Documenti e contratti legali"
                className="w-full h-auto object-cover grayscale"
              />
              <div className="absolute inset-0 bg-accent mix-blend-multiply opacity-20"></div>
            </div>
          </div>

          <div className="w-full md:w-1/2 order-1 md:order-2">
            <h2 className="text-[40px] md:text-[56px] leading-[0.9] font-black tracking-tight uppercase text-primary-dark mb-8">
              L'assicurazione ti ha offerto poco?
            </h2>
            <div className="space-y-6 text-gray-600 font-light text-[18px] leading-relaxed">
              <p>
                Quando subisci un sinistro, le compagnie assicurative hanno un unico obiettivo: <strong>minimizzare il risarcimento</strong> per tutelare i propri bilanci. Ti proporranno una cifra che quasi sempre è inferiore a quanto ti spetta di diritto.
              </p>
              <p>
                Non accettare la prima offerta. Il nostro lavoro è <strong>riequilibrare le forze</strong>. Conosciamo i meccanismi, le normative e le tabelle di liquidazione. Trattiamo noi con i liquidatori, togliendoti ogni stress.
              </p>
              <ul className="space-y-4 pt-4 border-t border-gray-200">
                <li className="flex items-start">
                  <span className="text-success mr-3 text-xl leading-none font-bold">✓</span>
                  <span><strong>Zero Anticipi:</strong> Anticipiamo noi tutte le spese legali e mediche.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-success mr-3 text-xl leading-none font-bold">✓</span>
                  <span><strong>Compenso a successo:</strong> Paghi solo se e solo quando ottieni il risarcimento.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
