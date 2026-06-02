import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return;
    const fetchOwnPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/posts/user/${user._id}?limit=12`);
        setPosts(response.data.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Could not load your posts.');
      } finally {
        setLoading(false);
      }
    };

    fetchOwnPosts();
  }, [user]);

  return (
    <section className="page page-dashboard">
      <div className="dashboard-hero card">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Welcome back, {user?.name || 'writer'}.</h1>
          <p>Manage published posts, update your profile, and create new stories.</p>
        </div>
        <Link to="/create" className="btn btn-primary">
          Write a new post
        </Link>
      </div>

      <section className="section">
        <div className="section__header">
          <div>
            <span className="eyebrow">Your posts</span>
            <h2>Latest drafts and published articles</h2>
          </div>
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
            title="No posts yet"
            description="Start your first post and it will be visible on your dashboard instantly."
            action={<Link to="/create" className="btn btn-primary">Create post</Link>}
          />
        )}
      </section>
    </section>
  );
};

export default Dashboard;
