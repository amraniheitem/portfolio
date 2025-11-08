import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-gray-200/50 dark:border-gray-800/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 animate-fadeIn">
          <p className="text-gray-600 dark:text-gray-400">
            © 2025 AMRANI Heitem. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {['GitHub', 'LinkedIn', 'Twitter'].map((link, index) => (
              <a 
                key={index}
                href="#" 
                className="text-gray-600 dark:text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 hover:scale-110"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;