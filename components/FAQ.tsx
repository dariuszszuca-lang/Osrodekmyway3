import React from 'react';

const FAQ: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="px-4 text-center">
        <h2 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">
          Często Zadawane Pytania
        </h2>
        <p className="text-text-light dark:text-text-dark max-w-2xl mx-auto">
          Znajdź odpowiedzi na najczęstsze pytania dotyczące naszych programów,
          przyjęć i tego, czego możesz się spodziewać.
        </p>
      </div>
      <div className="max-w-3xl mx-auto mt-10 space-y-4 px-4">
        <details className="group p-6 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark transition-all duration-300 ease-in-out open:bg-primary/5 dark:open:bg-primary/10">
          <summary className="flex cursor-pointer items-center justify-between font-bold text-text-light dark:text-text-dark list-none [&::-webkit-details-marker]:hidden focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg">
            Jakie rodzaje terapii oferujecie?
            <span className="transform transition-transform duration-300 group-open:rotate-180">
              <span className="material-symbols-outlined text-primary">
                expand_more
              </span>
            </span>
          </summary>
          <p className="mt-4 text-subtle-text-light dark:text-subtle-text-dark leading-relaxed">
            Oferujemy szereg terapii opartych na dowodach, w tym terapię
            indywidualną (CBT, DBT), terapię grupową, poradnictwo rodzinne oraz
            zajęcia holistyczne, takie jak joga, medytacja i arteterapia. Każdy
            plan leczenia jest spersonalizowany.
          </p>
        </details>
        <details className="group p-6 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark transition-all duration-300 ease-in-out open:bg-primary/5 dark:open:bg-primary/10">
          <summary className="flex cursor-pointer items-center justify-between font-bold text-text-light dark:text-text-dark list-none [&::-webkit-details-marker]:hidden focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg">
            Czy akceptujecie ubezpieczenie?
            <span className="transform transition-transform duration-300 group-open:rotate-180">
              <span className="material-symbols-outlined text-primary">
                expand_more
              </span>
            </span>
          </summary>
          <p className="mt-4 text-subtle-text-light dark:text-subtle-text-dark leading-relaxed">
            Tak, współpracujemy z większością głównych ubezpieczycieli. Nasz
            zespół ds. przyjęć pomoże Ci zweryfikować świadczenia i zrozumieć
            zakres ubezpieczenia. Zadzwoń do nas, aby uzyskać bezpłatną
            weryfikację.
          </p>
        </details>
        <details className="group p-6 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark transition-all duration-300 ease-in-out open:bg-primary/5 dark:open:bg-primary/10">
          <summary className="flex cursor-pointer items-center justify-between font-bold text-text-light dark:text-text-dark list-none [&::-webkit-details-marker]:hidden focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg">
            Jaka jest średnia długość pobytu?
            <span className="transform transition-transform duration-300 group-open:rotate-180">
              <span className="material-symbols-outlined text-primary">
                expand_more
              </span>
            </span>
          </summary>
          <p className="mt-4 text-subtle-text-light dark:text-subtle-text-dark leading-relaxed">
            Długość pobytu zależy od indywidualnych potrzeb klinicznych i
            postępów pacjenta. Nasze programy trwają zazwyczaj od 30 do 90 dni,
            ale po dokładnej ocenie tworzymy spersonalizowany harmonogram dla
            każdego rezydenta.
          </p>
        </details>
      </div>
    </section>
  );
};

export default FAQ;