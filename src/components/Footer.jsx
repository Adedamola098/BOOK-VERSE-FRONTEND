// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-title font-bold text-primary"
            >
              BOOK-VERSE 📚
            </motion.div>
            <p className="text-text-secondary text-base">
              Discover your next favorite story in our cozy digital bookstore. 
              Where every book finds its reader.
            </p>
            <div className="flex space-x-6">
              {['Twitter', 'Facebook', 'Instagram'].map((social) => (
                <motion.a
                  key={social}
                  whileHover={{ scale: 1.2, y: -2 }}
                  href="#"
                  className="text-text-secondary hover:text-primary transition-colors duration-300"
                >
                  <span className="sr-only">{social}</span>
                  <div className="h-6 w-6">
                    {/* Social icons would go here */}
                    {social.charAt(0)}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-primary tracking-wider uppercase">
                  Navigation
                </h3>
                <ul className="mt-4 space-y-4">
                  {['Home', 'Books', 'Cart', 'Profile'].map((item) => (
                    <li key={item}>
                      <Link
                        to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                        className="text-base text-text-secondary hover:text-primary transition-colors duration-300"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-primary tracking-wider uppercase">
                  Support
                </h3>
                <ul className="mt-4 space-y-4">
                  {['Help Center', 'Shipping', 'Returns', 'Contact'].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-base text-text-secondary hover:text-primary transition-colors duration-300"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <p className="text-base text-text-secondary xl:text-center">
            &copy; {new Date().getFullYear()} BOOK-VERSE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;