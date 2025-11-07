// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import BookCard from '../components/BookCard';
import api from '../api/axios';

const Home = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedBooks();
  }, []);

  const fetchFeaturedBooks = async () => {
    try {
      const response = await api.get('/books/');
      // Get top rated books for featured section
      const topRated = response.data
        .filter(book => book.average_rating >= 4)
        .slice(0, 8);
      setFeaturedBooks(topRated);
    } catch (error) {
      console.error('Error fetching featured books:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl mx-4">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-title font-bold text-text-primary mb-6">
              Discover stories that{' '}
              <span className="text-primary">stay with you</span>
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto">
              Explore our curated collection of books that will transport you to new worlds, 
              inspire your imagination, and become lifelong companions.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/books"
                className="btn-primary text-lg px-8 py-4"
              >
                Explore Books
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Books Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-title font-bold text-text-primary mb-4">
            Featured Books
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Handpicked selections that our readers love the most
          </p>
        </motion.div>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          autoplay={{ delay: 4000 }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-12"
        >
          {featuredBooks.map((book, index) => (
            <SwiperSlide key={book.id}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <BookCard book={book} />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-title font-bold text-text-primary mb-4">
            Browse Categories
          </h2>
          <p className="text-text-secondary text-lg">
            Find your next read by category
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Fiction', color: 'from-blue-400 to-blue-600' },
            { name: 'Mystery', color: 'from-purple-400 to-purple-600' },
            { name: 'Science Fiction', color: 'from-green-400 to-green-600' },
            { name: 'Romance', color: 'from-pink-400 to-pink-600' },
            { name: 'Biography', color: 'from-yellow-400 to-yellow-600' },
            { name: 'History', color: 'from-red-400 to-red-600' },
            { name: 'Fantasy', color: 'from-indigo-400 to-indigo-600' },
            { name: 'Self-Help', color: 'from-teal-400 to-teal-600' },
          ].map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="aspect-square rounded-2xl bg-gradient-to-br p-6 cursor-pointer group"
            >
              <div className="h-full flex items-center justify-center text-center">
                <h3 className="text-xl font-title font-semibold text-white group-hover:scale-110 transition-transform duration-300">
                  {category.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;