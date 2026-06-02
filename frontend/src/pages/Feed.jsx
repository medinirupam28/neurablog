import { useEffect, useState } from 'react';
import api from '../api/api';
import PostCard from '../components/PostCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeed = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/posts?page=${page}&limit=9`);
        setPosts(response.data.data || []);
        setPages(response.data.pages || 1);
      } catch (err) {
        setError(err?.response?.data?.message || 'Feed failed to load.');
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, [page]);

  return (
    <section className="page page-feed">
      <div className="section__header">
        <div>
          <span className="eyebrow">Blog feed</span>
          <h1>Discover the latest posts from NeuraBlog writers.</h1>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="card card-error">{error}</div>
      ) : posts.length ? (
        <>
          <div className="grid grid--3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>

          <div className="pagination">
            <button type="button" className="btn btn-secondary" disabled={page <= 1} onClick={() => setPage((prev) => prev - 1)}>
              Previous
            </button>
            <span>
              Page {page} of {pages}
            </span>
            <button type="button" className="btn btn-secondary" disabled={page >= pages} onClick={() => setPage((prev) => prev + 1)}>
              Next
            </button>
          </div>
        </>
      ) : (
        <EmptyState title="No posts found" description="There are no published posts yet. Check back later or create one in the dashboard." />
      )}
    </section>
  );
};

export default Feed;
