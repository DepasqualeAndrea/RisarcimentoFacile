import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-primary-dark">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1 */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-6">
              <span className="font-black tracking-tighter uppercase text-xl">
                Risarcimento<span className="text-accent">Facile</span>
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Ti aiutiamo a ottenere il massimo risarcimento dalle assicurazioni, senza costi anticipati e senza rischi.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-[10px]">Servizi</h4>
            <ul className="space-y-3">
              <li><Link to="/servizi" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">Incidenti Stradali</Link></li>
              <li><Link to="/servizi" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">Danni Immobili</Link></li>
              <li><Link to="/servizi" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">Infortuni</Link></li>
              <li><Link to="/servizi" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">ResponsabilitÃ  Civile</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-[10px]">Studio</h4>
            <ul className="space-y-3">
              <li><Link to="/chi-siamo" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">Chi Siamo</Link></li>
              <li><Link to="/come-funziona" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">Come Funziona</Link></li>
              <li><Link to="/faq" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">FAQ</Link></li>
              <li><Link to="/contatti" className="text-white/70 hover:text-accent text-xs uppercase tracking-wider transition-colors">Contattaci</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-[10px]">Contatti</h4>
            <ul className="space-y-3 text-white/70 text-xs tracking-wider">
              <li>Via Roma 123, 00100 Roma (RM)</li>
              <li>Tel: 06 1234 5678</li>
              <li>Email: info@risarcimentofacile.it</li>
              <li>P.IVA: 01234567890</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 space-y-4 md:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} Risarcimento Facile - Studio Legale Annibali. Tutti i diritti riservati.
          </div>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
            <button className="hover:text-white transition-colors">Preferenze Cookie</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
