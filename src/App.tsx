import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ComeFunziona from './pages/ComeFunziona';
import Servizi from './pages/Servizi';
// Placeholder components below
const Placeholder = ({title}: {title: string}) => (
  <div className="bg-background min-h-screen">
    <div className="bg-[#1A1A1A] pt-28 pb-20 border-b border-gray-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 text-center text-white">
        <h1 className="text-[48px] md:text-[64px] font-black tracking-tight uppercase leading-none">{title}</h1>
      </div>
    </div>
    <div className="py-20 px-4 sm:px-8 max-w-[1000px] mx-auto min-h-[50vh]">
      <p className="text-gray-600 font-light text-xl text-center">Lavori in corso per questa pagina...</p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="come-funziona" element={<ComeFunziona />} />
          <Route path="servizi" element={<Servizi />} />
          <Route path="chi-siamo" element={<Placeholder title="Chi siamo" />} />
          <Route path="faq" element={<Placeholder title="FAQ" />} />
          <Route path="contatti" element={<Placeholder title="Contatti" />} />
          <Route path="prenota" element={<Placeholder title="Prenota appuntamento" />} />
          <Route path="privacy-policy" element={<Placeholder title="Privacy Policy" />} />
          <Route path="cookie-policy" element={<Placeholder title="Cookie Policy" />} />
          <Route path="*" element={<Placeholder title="Pagina non trovata" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
