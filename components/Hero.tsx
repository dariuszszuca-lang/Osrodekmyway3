import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-10 md:py-16">
      <div className="@container">
        <div className="p-0 md:p-4">
          <div
            className="flex min-h-[480px] md:min-h-[560px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-start justify-end px-6 pb-10 md:px-10 bg-gray-900 shadow-xl overflow-hidden relative"
            style={{
              backgroundImage:
                'linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop")',
            }}
          >
            <div className="flex flex-col gap-2 text-left max-w-2xl relative z-10">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-5xl drop-shadow-md">
                Rozpocznij swoją drogę do pełni zdrowia i harmonii
              </h1>
              <p className="text-white text-sm font-normal leading-normal md:text-base drop-shadow-sm">
                Odkryj profesjonalną opiekę i wsparcie w spokojnym otoczeniu.
                Twoja ścieżka do lepszego życia zaczyna się tutaj.
              </p>
            </div>
            <div className="flex-wrap gap-3 flex relative z-10">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 md:h-12 md:px-5 bg-primary text-text-light text-sm font-bold leading-normal tracking-[0.015em] md:text-base hover:opacity-90 transition-opacity shadow-md">
                <span className="truncate">Umów Konsultację</span>
              </button>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 md:h-12 md:px-5 bg-secondary text-white text-sm font-bold leading-normal tracking-[0.015em] md:text-base hover:opacity-90 transition-opacity shadow-md">
                <span className="truncate">Dowiedz się więcej</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;