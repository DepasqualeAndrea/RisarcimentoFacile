import { Scale, Users, ShieldCheck, Clock } from 'lucide-react';

export default function TrustBar() {
  const stats = [
    { icon: <Clock size={28} className="text-accent-light mb-3 opacity-90" />, number: "15+", label: "Anni di esperienza" },
    { icon: <Users size={28} className="text-accent-light mb-3 opacity-90" />, number: "+500", label: "Pratiche gestite con successo" },
    { icon: <Scale size={28} className="text-accent-light mb-3 opacity-90" />, number: "95%", label: "Tasso di successo" },
    { icon: <ShieldCheck size={28} className="text-accent-light mb-3 opacity-90" />, number: "€0", label: "Anticipi richiesti" }
  ];

  return (
    <section className="bg-white border-t border-b border-gray-200 relative z-20">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className={`flex gap-4 p-6 md:p-8 flex-col items-center md:items-start text-center md:text-left ${
                idx < stats.length - 1 ? 'md:border-r md:border-gray-200' : ''
              } border-b md:border-b-0 border-gray-200`}
            >
              <p className="font-bold text-[3rem] text-accent leading-none">{stat.number}</p>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-primary-dark">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
