import api from './axios';

// Fetch all books
export const fetchBooks = async () => {
  const response = await api.get('books/');
  return response.data;
};
