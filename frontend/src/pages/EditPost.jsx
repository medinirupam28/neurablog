import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [form, setForm] = useState({ title: '', excerpt: '', content: '', tags: '', featured: false });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/posts/${id}`);
        const data = response.data.data;
        setPost(data);
        setForm({
          title: data.title || '',
          excerpt: data.excerpt || '',
          content: data.content || '',
          tags: (data.tags || []).join(', '),
          featured: data.featured || false,
        });
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load post.');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const allowsEdit = user && post && (post.author?._id === user._id || user.role === 'admin');

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    if (!form.title.trim() || !form.content.trim()) {
      setError('Title and content are required.');
      return;
    }

    setSaving(true);
    try {
      const response = await api.put(`/posts/${id}`, {
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        featured: form.featured,
      });

      if (response.data.success) {
        navigate(`/posts/${id}`);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to save post.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="page page-editor">
        <LoadingSpinner />
      </section>
    );
  }

  if (error) {
    return (
      <section className="page page-editor">
        <EmptyState title="Unable to edit post" description={error} />
      </section>
    );
  }

  if (!allowsEdit) {
    return (
      <section className="page page-editor">
        <EmptyState title="Access denied" description="You are not authorized to edit this post." />
      </section>
    );
  }

  return (
    <section className="page page-editor">
      <div className="section__header">
        <span className="eyebrow">Edit post</span>
        <h1>Update your story</h1>
      </div>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>
          Title
          <input type="text" name="title" value={form.title} onChange={handleChange} />
        </label>
        <label>
          Excerpt
          <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={3} />
        </label>
        <label>
          Content
          <textarea name="content" value={form.content} onChange={handleChange} rows={10} />
        </label>
        <label>
          Tags (comma separated)
          <input type="text" name="tags" value={form.tags} onChange={handleChange} />
        </label>
        <label className="checkbox-label">
          <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
          Mark as featured
        </label>
        {error && <div className="form-error">{error}</div>}
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </section>
  );
};

export default EditPost;
