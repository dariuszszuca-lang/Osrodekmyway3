import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Offerings from './components/Offerings';
import ContactCTA from './components/ContactCTA';
import WhyUs from './components/WhyUs';
import Socials from './components/Socials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col w-full max-w-6xl px-4 md:px-10 lg:px-20 py-5">
            <Header />
            <main className="flex-grow">
              <Hero />
              <Offerings />
              <ContactCTA />
              <WhyUs />
              <Socials />
              <FAQ />
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;