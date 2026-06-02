import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const CreatePost = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', excerpt: '', content: '', tags: '', featured: false });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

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
      const response = await api.post('/posts', {
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        featured: form.featured,
      });

      if (response.data.success) {
        navigate(`/posts/${response.data.data._id}`);
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to create post.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="page page-editor">
      <div className="section__header">
        <span className="eyebrow">Create post</span>
        <h1>Publish your story to NeuraBlog.</h1>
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
          {saving ? 'Publishing...' : 'Publish post'}
        </button>
      </form>
    </section>
  );
};

export default CreatePost;
