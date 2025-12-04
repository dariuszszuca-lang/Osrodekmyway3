import React from 'react';

const WhyUs: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="px-4 text-center">
        <h2 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">
          Dlaczego My?
        </h2>
        <p className="text-text-light dark:text-text-dark max-w-2xl mx-auto">
          Nasze unikalne podejście i zaangażowanie wyróżniają nas na tle innych.
          Zobacz, co sprawia, że jesteśmy najlepszym wyborem na Twojej drodze do
          zdrowia.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 px-4">
        <div className="flex flex-col items-center text-center p-6 bg-card-light dark:bg-card-dark rounded-xl border border-border-light dark:border-border-dark">
          <div className="text-primary mb-4">
            <span className="material-symbols-outlined text-4xl">
              verified_user
            </span>
          </div>
          <h3 className="font-bold text-lg mb-2">Doświadczony Zespół</h3>
          <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm">
            Nasi terapeuci to certyfikowani eksperci z pasją do pomagania
            innym.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-card-light dark:bg-card-dark rounded-xl border border-border-light dark:border-border-dark">
          <div className="text-primary mb-4">
            <span className="material-symbols-outlined text-4xl">
              nature_people
            </span>
          </div>
          <h3 className="font-bold text-lg mb-2">Uzdrowicielskie Otoczenie</h3>
          <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm">
            Nasze centrum położone jest w spokojnej okolicy, sprzyjającej
            refleksji i regeneracji.
          </p>
        </div>
        <div className="flex flex-col items-center text-center p-6 bg-card-light dark:bg-card-dark rounded-xl border border-border-light dark:border-border-dark">
          <div className="text-primary mb-4">
            <span className="material-symbols-outlined text-4xl">
              psychology
            </span>
          </div>
          <h3 className="font-bold text-lg mb-2">Spersonalizowane Programy</h3>
          <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm">
            Tworzymy indywidualne plany leczenia, aby zapewnić najskuteczniejszą
            opiekę.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;