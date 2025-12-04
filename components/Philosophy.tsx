import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="bg-card-light dark:bg-card-dark rounded-xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-10 shadow-sm border border-border-light dark:border-border-dark">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-text-light dark:text-text-dark">
            Nasza Filozofia
          </h2>
          <p className="mt-4 text-subtle-text-light dark:text-subtle-text-dark leading-relaxed">
            Wierzymy w siłę zintegrowanego podejścia. Nasza filozofia opiera się
            na przekonaniu, że prawdziwe uzdrowienie wymaga harmonii między
            umysłem, ciałem i duchem. Każdy pacjent jest dla nas wyjątkową
            osobą, dlatego tworzymy spersonalizowane plany leczenia, które
            odpowiadają na indywidualne potrzeby i cele. Naszym celem jest nie
            tylko leczenie objawów, ale także inspirowanie do trwałej zmiany
            stylu życia, która prowadzi do pełni zdrowia i dobrostanu.
          </p>
        </div>
        <div className="md:w-1/2 h-64 md:h-auto">
          <img
            className="rounded-xl w-full h-full object-cover shadow-md"
            alt="Symbol harmonii i równowagi."
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
          />
        </div>
      </div>
    </section>
  );
};

export default Philosophy;