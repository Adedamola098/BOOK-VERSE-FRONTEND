import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookDetails();
  }, [id]);

  const fetchBookDetails = async () => {
    try {
      setLoading(true);
      const res = await api.get(`books/${id}/`);
      setBook(res.data);
      const reviewRes = await api.get(`reviews/book/${id}/`);
      setReviews(reviewRes.data);
    } catch (error) {
      toast.error("Failed to load book details");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please log in first");
      navigate("/login");
      return;
    }
    try {
      await api.post("cart/", { product: id, quantity: 1 });
      addToCart(book);
      toast.success("Book added to cart!");
    } catch (error) {
      toast.error("Could not add to cart");
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to review");
      navigate("/login");
      return;
    }
    try {
      await api.post("reviews/", { book: id, content: newReview, rating });
      setNewReview("");
      setRating(0);
      toast.success("Review added!");
      fetchBookDetails();
    } catch (error) {
      toast.error("Failed to post review");
    }
  };

  const handleLike = async (reviewId) => {
    try {
      await api.post(`reviews/${reviewId}/like/`);
      fetchBookDetails();
    } catch {
      toast.error("Failed to like review");
    }
  };

  const handleDislike = async (reviewId) => {
    try {
      await api.post(`reviews/${reviewId}/dislike/`);
      fetchBookDetails();
    } catch {
      toast.error("Failed to dislike review");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading book details...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        {/* Book Details */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img
            src={book?.cover_image || "/placeholder.jpg"}
            alt={book?.title}
            className="w-full rounded-2xl shadow-md object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{book?.title}</h1>
            <p className="text-gray-600 mt-1">by {book?.author}</p>
            <div className="flex items-center mt-2">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`${
                    i < Math.round(book?.average_rating || 0)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  } text-xl`}
                />
              ))}
              <span className="ml-2 text-gray-600">
                {book?.average_rating ? book.average_rating.toFixed(1) : "0.0"} / 5
              </span>
            </div>
            <p className="mt-4 text-gray-700">{book?.description}</p>
            <p className="mt-4 text-2xl font-semibold text-green-700">
              ₦{book?.price}
            </p>
            <button
              onClick={handleAddToCart}
              className="mt-6 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-medium shadow-md transition"
            >
              Add to Cart 🛒
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Reviews</h2>

          <form onSubmit={handleReviewSubmit} className="mb-8">
            <textarea
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Write your review..."
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
              required
            />
            <div className="flex items-center mt-3 gap-2">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  onClick={() => setRating(i + 1)}
                  className={`cursor-pointer ${
                    i < rating ? "text-yellow-500" : "text-gray-300"
                  } text-xl transition`}
                />
              ))}
            </div>
            <button
              type="submit"
              className="mt-4 px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
            >
              Post Review
            </button>
          </form>

          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet. Be the first!</p>
          ) : (
            reviews.map((review) => (
              <div
                key={review.id}
                className="border-b border-gray-200 py-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium text-gray-800">{review.user}</p>
                  <p className="text-gray-600 text-sm">{review.content}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`${
                          i < review.rating ? "text-yellow-400" : "text-gray-300"
                        } text-sm`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(review.id)}
                    className="flex items-center text-gray-500 hover:text-green-600 transition"
                  >
                    <FaHeart className="mr-1 text-red-500" /> {review.likes_count || 0}
                  </button>
                  <button
                    onClick={() => handleDislike(review.id)}
                    className="flex items-center text-gray-500 hover:text-red-600 transition"
                  >
                    <FaRegHeart className="mr-1" /> {review.dislikes_count || 0}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
