import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ReviewsSection({ userId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/ratings/user/${userId}`);
        setReviews(data);
      } catch (error) {
        console.error('Failed to fetch reviews:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [userId]);

  if (loading) return <p className="text-gray-500">Loading reviews...</p>;
  if (reviews.length === 0) return <p className="text-gray-500">No reviews yet</p>;

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review._id} className="border rounded-lg p-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {review.reviewer?.profileImage ? (
                <img src={review.reviewer.profileImage} alt="" className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {review.reviewer?.name?.[0] || '?'}
                </div>
              )}
              <div>
                <p className="font-medium">{review.reviewer?.name}</p>
                <p className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i}>{i < review.rating ? '★' : '☆'}</span>
              ))}
            </div>
          </div>
          {review.feedback && <p className="text-gray-700">{review.feedback}</p>}
        </div>
      ))}
    </div>
  );
}
