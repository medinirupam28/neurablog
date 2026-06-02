import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { id } = useParams();
  const { user, updateProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', bio: '', avatar: '' });
  const [saving, setSaving] = useState(false);

  const isOwner = user?._id === id;

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const [profileRes, postsRes] = await Promise.all([
          api.get(`/users/${id}/profile`),
          api.get(`/posts/user/${id}?limit=12`),
        ]);
        setProfile(profileRes.data.data);
        setPosts(postsRes.data.data || []);
        setForm({
          name: profileRes.data.data.name || '',
          bio: profileRes.data.data.bio || '',
          avatar: profileRes.data.data.avatar || '',
        });
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const response = await updateProfile(form);
      if (response.success) {
        setProfile(response.data);
        setEditing(false);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="page page-profile">
        <LoadingSpinner />
      </section>
    );
  }

  if (error || !profile) {
    return (
      <section className="page page-profile">
        <EmptyState title="Profile unavailable" description={error || 'User could not be found.'} />
      </section>
    );
  }

  return (
    <section className="page page-profile">
      <div className="profile-hero card">
        <img src={profile.avatar || 'https://via.placeholder.com/140'} alt={profile.name} className="profile-avatar" />
        <div>
          <span className="eyebrow">Author</span>
          <h1>{profile.name}</h1>
          <p>{profile.bio || 'This author has not added a bio yet.'}</p>
          <p className="profile-meta">{profile.email}</p>
          {isOwner && (
            <button type="button" className="btn btn-secondary" onClick={() => setEditing((prev) => !prev)}>
              {editing ? 'Cancel edit' : 'Edit profile'}
            </button>
          )}
        </div>
      </div>

      {editing && isOwner && (
        <form className="form-card" onSubmit={handleSave}>
          <label>
            Name
            <input type="text" name="name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            Bio
            <textarea name="bio" value={form.bio} onChange={handleChange} rows={4} />
          </label>
          <label>
            Avatar URL
            <input type="text" name="avatar" value={form.avatar} onChange={handleChange} />
          </label>
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving profile...' : 'Save profile'}
          </button>
        </form>
      )}

      <section className="section">
        <div className="section__header">
          <div>
            <span className="eyebrow">Posts</span>
            <h2>{profile.name}'s published stories</h2>
          </div>
          {isOwner && <Link to="/dashboard" className="link-button">Manage your posts</Link>}
        </div>

        {posts.length ? (
          <div className="grid grid--3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState title="No posts yet" description="This author has not published anything yet." />
        )}
      </section>
    </section>
  );
};

export default Profile;
