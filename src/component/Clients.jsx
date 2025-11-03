const customScrollKeyframes = `
@keyframes scrollRightToLeft {
  0% { transform: translateX(0); }
  100% { transform: translateX(-33.33%); }
}
`;

if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = customScrollKeyframes;
    if (!document.head.querySelector('style[data-scroll-animation-clients]')) {
        style.setAttribute('data-scroll-animation-clients', 'true');
        document.head.appendChild(style);
    }
}

import clientLogo1 from '../assets/clientsLogo/IMG-20250912-WA0017.jpg';
import clientLogo2 from '../assets/clientsLogo/IMG-20250912-WA0018.jpg';
import clientLogo3 from '../assets/clientsLogo/IMG-20250926-WA0007.jpg';
import clientLogo4 from '../assets/clientsLogo/IMG-20251026-WA0197.jpg';

const clientLogos = [
  { name: 'Client Logo 1', src: clientLogo1 },
  { name: 'Client Logo 2', src: clientLogo2 },
  { name: 'Client Logo 3', src: clientLogo3 },
  { name: 'Client Logo 4', src: clientLogo4 },
];

export const Clients = () => {
  return (
    <section id="clients" className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Dipercaya Oleh</h2>
        <div className="relative overflow-hidden h-24 flex items-center">
          <div className="flex space-x-8 animate-[scrollRightToLeft_40s_linear_infinite]">
            {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-32 h-24 flex items-center justify-center">
                {logo.src ? (
                  <img src={logo.src} alt={logo.name} className="max-h-full max-w-full object-contain" />
                ) : (
                  <span className="text-gray-500 text-sm">{logo.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
