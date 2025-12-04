import React from 'react';

const Offerings: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="px-4">
        <h2 className="text-text-light dark:text-text-dark text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5 text-center">
          Co Oferujemy
        </h2>
      </div>
      <div className="flex flex-col gap-10 px-4 py-10 @container">
        <div className="flex flex-col gap-4 text-center items-center">
          <h1 className="text-text-light dark:text-text-dark tracking-tight text-[32px] font-bold leading-tight md:text-4xl max-w-[720px]">
            Kompleksowa opieka dla ciała i ducha
          </h1>
          <p className="text-text-light dark:text-text-dark text-base font-normal leading-normal max-w-[720px]">
            Nasze programy są stworzone, by wspierać każdy aspekt Twojego
            zdrowia, dostarczając narzędzi do trwałej poprawy samopoczucia.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-1 gap-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-6 flex-col">
            <div className="text-primary">
              <span className="material-symbols-outlined text-4xl">person</span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
                Indywidualna Terapia
              </h3>
              <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm font-normal leading-normal">
                Sesje indywidualne i grupowe dopasowane do Twoich unikalnych
                potrzeb i celów terapeutycznych.
              </p>
            </div>
          </div>
          <div className="flex flex-1 gap-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-6 flex-col">
            <div className="text-primary">
              <span className="material-symbols-outlined text-4xl">spa</span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
                Holistyczne Podejście
              </h3>
              <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm font-normal leading-normal">
                Zajęcia takie jak joga, medytacja i porady żywieniowe, by leczyć
                całą osobę.
              </p>
            </div>
          </div>
          <div className="flex flex-1 gap-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-6 flex-col">
            <div className="text-primary">
              <span className="material-symbols-outlined text-4xl">groups</span>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight">
                Wsparcie dla Rodzin
              </h3>
              <p className="text-subtle-text-light dark:text-subtle-text-dark text-sm font-normal leading-normal">
                Poradnictwo i zasoby, aby pomóc rodzinom w procesie leczenia i
                wspierania bliskich.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offerings;