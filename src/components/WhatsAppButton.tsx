import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex items-center">
      {isHovered && (
        <div className="mr-3 bg-gray-900 text-white text-sm font-medium py-1.5 px-3 rounded shadow-md whitespace-nowrap animate-in fade-in slide-in-from-right-2 hidden md:block">
          Scrivici su WhatsApp
        </div>
      )}
      <a
        href="https://wa.me/390000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-[52px] h-[52px] md:w-[56px] md:h-[56px] bg-[#25D366] text-white rounded-full shadow-[0_4px_16px_rgba(37,211,102,0.45)] hover:scale-105 hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Contattaci su WhatsApp"
      >
        <MessageCircle size={30} className="fill-current" />
      </a>
    </div>
  );
}
