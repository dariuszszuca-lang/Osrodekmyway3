import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-4 md:px-10 py-4 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm z-50">
      <div className="flex items-center gap-4">
        <div className="text-primary size-6">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
        <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em]">
          Centrum Odnowa
        </h2>
      </div>
      
      {/* Desktop Nav */}
      <nav className="hidden md:flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          <a
            className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors"
            href="#"
          >
            Co Oferujemy
          </a>
          <a
            className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors"
            href="#"
          >
            Nasze Centrum
          </a>
          <a
            className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors"
            href="#"
          >
            O Nas
          </a>
          <a
            className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors"
            href="#"
          >
            FAQ
          </a>
        </div>
        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-text-light text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
          <span className="truncate">Zadzwoń Teraz</span>
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-text-light dark:text-text-dark z-50"
        onClick={toggleMenu}
      >
        <span className="material-symbols-outlined text-3xl">
          {isMenuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background-light dark:bg-background-dark border-b border-border-light dark:border-border-dark md:hidden flex flex-col p-4 gap-4 shadow-lg animate-in slide-in-from-top-5">
          <a
            className="text-text-light dark:text-text-dark text-lg font-medium p-2 hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            Co Oferujemy
          </a>
          <a
            className="text-text-light dark:text-text-dark text-lg font-medium p-2 hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            Nasze Centrum
          </a>
          <a
            className="text-text-light dark:text-text-dark text-lg font-medium p-2 hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            O Nas
          </a>
          <a
            className="text-text-light dark:text-text-dark text-lg font-medium p-2 hover:text-primary transition-colors"
            href="#"
            onClick={() => setIsMenuOpen(false)}
          >
            FAQ
          </a>
          <button className="w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-4 bg-primary text-text-light text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
            Zadzwoń Teraz
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;