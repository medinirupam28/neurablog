import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import PostCard from '../components/PostCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/posts?limit=4');
        setPosts(response.data.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load posts.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <section className="page page-home">
      <div className="hero-panel">
        <div>
          <span className="eyebrow">Welcome to NeuraBlog</span>
          <h1>Publish AI-ready stories that reach readers fast.</h1>
          <p>Write, manage, and grow a modern blog with authentication, content workflows, and engaging comments.</p>
          <div className="hero-actions">
            <Link to="/feed" className="btn btn-primary">
              Browse Blog Feed
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Start writing
            </Link>
          </div>
        </div>
        <div className="hero-preview">
          <div className="hero-preview__panel">
            <span className="label">Latest Posts</span>
            <div className="hero-preview__list">
              {loading ? (
                <LoadingSpinner />
              ) : error ? (
                <div className="card card-error">{error}</div>
              ) : posts.length ? (
                posts.map((post) => (
                  <Link key={post._id} to={`/posts/${post._id}`} className="mini-post-card">
                    <strong>{post.title}</strong>
                    <small>{post.author?.name}</small>
                  </Link>
                ))
              ) : (
                <p>No posts available yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="section__header">
          <h2>Featured stories from the community</h2>
          <Link to="/feed" className="link-button">
            Explore all posts
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="card card-error">{error}</div>
        ) : posts.length ? (
          <div className="grid grid--3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No stories yet"
            description="When writers publish posts, they will appear here instantly."
            action={<Link to="/register" className="btn btn-primary">Become a writer</Link>}
          />
        )}
      </section>
    </section>
  );
};

export default Home;
