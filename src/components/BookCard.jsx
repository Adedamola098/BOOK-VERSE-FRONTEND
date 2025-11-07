// src/components/BookCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const BookCard = ({ book }) => {
  const StarIcon = ({ filled }) => (
    <svg 
      className={`w-4 h-4 ${filled ? 'text-yellow-400' : 'text-gray-300'}`}
      fill="currentColor" 
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <StarIcon key={index} filled={index < Math.floor(rating)} />
    ));
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="card p-6 group cursor-pointer"
    >
      <Link to={`/books/${book.id}`}>
        <div className="aspect-[3/4] mb-4 overflow-hidden rounded-2xl bg-gray-200">
          {book.image ? (
            <motion.img
              whileHover={{ scale: 1.1 }}
              src={book.image}
              alt={book.title}
              className="h-full w-full object-cover object-center transition-transform duration-300"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
              <span className="text-text-secondary text-lg font-title">No Image</span>
            </div>
          )}
        </div>
        
        <h3 className="text-lg font-title font-semibold text-text-primary line-clamp-2 mb-2 group-hover:text-primary transition-colors duration-300">
          {book.title}
        </h3>
        
        <p className="text-text-secondary text-sm mb-3">by {book.author}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            {renderStars(book.average_rating || 0)}
            <span className="text-sm text-text-secondary ml-1">
              ({book.average_rating ? book.average_rating.toFixed(1) : '0.0'})
            </span>
          </div>
          <span className="text-lg font-bold text-primary">
            ${book.price}
          </span>
        </div>
        
        {book.category && (
          <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
            {book.category}
          </span>
        )}
      </Link>
    </motion.div>
  );
};

export default BookCard;