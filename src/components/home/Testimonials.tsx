import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      text: "L'assicurazione mi aveva offerto 3.000€ per un colpo di frusta. Non accettando e affidandomi a loro, abbiamo chiuso a 8.500€. Veri professionisti, non ho tirato fuori un euro prima della liquidazione.",
      name: "Marco Valentini",
      type: "Incidente stradale",
      stars: 5
    },
    {
      text: "A causa di un'infiltrazione dal tetto il mio appartamento ha subito gravi danni. Il perito assicurativo minimizzava. Gli avvocati hanno preso in mano la pratica e raddoppiato l'offerta iniziale.",
      name: "Elena G.",
      type: "Danni all'immobile",
      stars: 5
    },
    {
      text: "Chiarezza dalla prima telefonata. Mi hanno spiegato esattamente l'iter legale senza false promesse. E alla fine hanno mantenuto la parola. Consigliatissimi per chiunque abbia bisogno di tutele vere.",
      name: "Sabrina M.",
      type: "Responsabilità Civile",
      stars: 5
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <p className="text-accent font-bold text-sm uppercase tracking-[0.3em] mb-4">Recensioni</p>
          <h2 className="text-[40px] md:text-[56px] leading-[0.9] font-black tracking-tight uppercase text-primary-dark mb-4">
            Cosa dicono i nostri clienti
          </h2>
          <p className="text-[20px] font-light text-gray-600 max-w-[600px] mx-auto leading-relaxed">
            Storie di casi reali risolti a favore dei nostri assistiti per il massimo dell'indennizzo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white border border-gray-200 p-8 flex flex-col justify-between hover:border-accent transition-colors">
              <div>
                <div className="flex items-center mb-6">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} size={20} className="fill-accent text-accent mr-1" />
                  ))}
                </div>
                <p className="text-gray-900 text-[16px] leading-[1.65] font-sans mb-8 italic">
                  "{review.text}"
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="font-bold text-primary">{review.name}</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400 border border-gray-200 px-3 py-1">{review.type}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
