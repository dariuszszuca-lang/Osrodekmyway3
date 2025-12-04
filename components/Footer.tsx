import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border-light dark:border-border-dark mt-16 pt-10 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-primary size-6">
              <svg
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold">
              Centrum Odnowa
            </h2>
          </div>
          <p className="text-sm text-subtle-text-light dark:text-subtle-text-dark">
            Twój partner na drodze do trwałego zdrowia i dobrego samopoczucia.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-text-light dark:text-text-dark mb-4">
            Szybkie Linki
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                Co Oferujemy
              </a>
            </li>
            <li>
              <a
                className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                Nasze Centrum
              </a>
            </li>
            <li>
              <a
                className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                O Nas
              </a>
            </li>
            <li>
              <a
                className="text-sm text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
                href="#"
              >
                FAQ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-text-light dark:text-text-dark mb-4">
            Połącz się z nami
          </h3>
          <div className="flex space-x-4">
            <a
              className="text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
              href="#"
            >
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  clipRule="evenodd"
                  d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                  fillRule="evenodd"
                ></path>
              </svg>
            </a>
            <a
              className="text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
              href="#"
            >
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
              </svg>
            </a>
            <a
              className="text-subtle-text-light dark:text-subtle-text-dark hover:text-primary dark:hover:text-primary transition-colors"
              href="#"
            >
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  clipRule="evenodd"
                  d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.792 2.013 10.146 2 12.315 2zm-1.003 3.364a.81.81 0 01.81.81v3.315a.81.81 0 01-.81.81h-3.315a.81.81 0 01-.81-.81V6.174a.81.81 0 01.81-.81h3.315zM16.5 6.174a.81.81 0 01.81.81v.001a.81.81 0 01-.81.81h-.001a.81.81 0 01-.81-.81v-.001a.81.81 0 01.81-.81zM12 8.168a5.538 5.538 0 00-5.537 5.537A5.538 5.538 0 0012 19.242a5.538 5.538 0 005.537-5.537A5.538 5.538 0 0012 8.168zm0 9.242a3.705 3.705 0 01-3.705-3.705A3.705 3.705 0 0112 10.005a3.705 3.705 0 013.705 3.705A3.705 3.705 0 0112 17.41z"
                  fillRule="evenodd"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-border-light dark:border-border-dark text-center text-sm text-subtle-text-light dark:text-subtle-text-dark">
        <p>© 2024 Centrum Odnowa. Wszelkie prawa zastrzeżone.</p>
      </div>
    </footer>
  );
};

export default Footer;