import React from 'react';

const ContactCTA: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="bg-primary/20 dark:bg-primary/10 rounded-xl p-10 md:p-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text-light dark:text-text-dark">
          Gotowy, by zrobić pierwszy krok?
        </h2>
        <p className="mt-4 mb-8 text-text-light dark:text-text-dark max-w-xl mx-auto">
          Nasz empatyczny zespół jest dostępny 24/7, aby odpowiedzieć na Twoje
          pytania i przeprowadzić Cię przez proces przyjęcia. Twoja podróż do
          lepszego życia może zacząć się już dziś.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl h-12 px-6 bg-primary text-text-light font-bold text-base hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined">call</span>
            <span>Zadzwoń: (123) 456-789</span>
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl h-12 px-6 bg-secondary text-white font-bold text-base hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined">mail</span>
            <span>Wyślij e-mail</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;