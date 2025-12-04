import React from 'react';

const Gallery: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="px-4 text-center">
        <h2 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">
          Nasze Centrum
        </h2>
        <p className="text-text-light dark:text-text-dark max-w-2xl mx-auto">
          Spokojna przystań zaprojektowana z myślą o leczeniu i refleksji.
          Odkryj nasze nowoczesne i komfortowe udogodnienia.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10 px-4">
        <div className="col-span-2 row-span-2 rounded-xl overflow-hidden shadow-sm">
          <img
            className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
            alt="Nowoczesny budynek centrum rehabilitacji z zewnątrz."
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=2073&auto=format&fit=crop"
          />
        </div>
        <div className="rounded-xl overflow-hidden shadow-sm">
          <img
            className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
            alt="Przytulny i komfortowy pokój pacjenta."
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
          />
        </div>
        <div className="rounded-xl overflow-hidden shadow-sm">
          <img
            className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
            alt="Przestronna strefa wspólna do terapii grupowej."
            src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=2070&auto=format&fit=crop"
          />
        </div>
        <div className="rounded-xl overflow-hidden shadow-sm">
          <img
            className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
            alt="Nowoczesna jadalnia serwująca zdrowe posiłki."
            src="https://images.unsplash.com/photo-1588611910672-030a8e02f5a5?q=80&w=2070&auto=format&fit=crop"
          />
        </div>
        <div className="rounded-xl overflow-hidden shadow-sm">
          <img
            className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
            alt="Zielony ogród do medytacji na świeżym powietrzu."
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2076&auto=format&fit=crop"
          />
        </div>
      </div>
    </section>
  );
};

export default Gallery;