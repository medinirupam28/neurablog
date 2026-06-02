import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/api';
import CommentItem from '../components/CommentItem';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [commentError, setCommentError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const isAuthor = useMemo(() => user && post?.author?._id === user._id, [user, post]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [postRes, commentsRes] = await Promise.all([
          api.get(`/posts/${id}`),
          api.get(`/comments/post/${id}?limit=50`),
        ]);
        setPost(postRes.data.data);
        setComments(commentsRes.data.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load this post.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();
    setCommentError(null);
    if (!commentText.trim()) {
      setCommentError('Comment cannot be empty.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await api.post('/comments', { content: commentText.trim(), postId: id });
      if (response.data.success) {
        setComments((prev) => [response.data.data, ...prev]);
        setCommentText('');
      }
    } catch (err) {
      setCommentError(err?.response?.data?.message || 'Comment failed to post.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      const response = await api.delete(`/comments/${commentId}`);
      if (response.data.success) {
        setComments((prev) => prev.filter((comment) => comment._id !== commentId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateComment = (updatedComment) => {
    setComments((prev) => prev.map((item) => (item._id === updatedComment._id ? updatedComment : item)));
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Delete this post permanently?')) return;
    try {
      const response = await api.delete(`/posts/${id}`);
      if (response.data.success) {
        navigate('/feed');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <section className="page page-detail">
        <LoadingSpinner />
      </section>
    );
  }

  if (error || !post) {
    return (
      <section className="page page-detail">
        <EmptyState title="Post not found" description={error || 'This post does not exist.'} action={<Link to="/feed" className="btn btn-primary">Back to feed</Link>} />
      </section>
    );
  }

  return (
    <section className="page page-detail">
      <article className="card post-detail-card">
        <div className="post-detail-card__header">
          <div>
            <span className="eyebrow">{post.tags?.slice(0, 3).map((tag) => `#${tag}`).join(' ')}</span>
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span>{post.author?.name}</span>
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              <span>{post.likes || 0} likes</span>
            </div>
          </div>
          {isAuthor && (
            <div className="post-detail-actions">
              <Link to={`/edit/${post._id}`} className="btn btn-secondary">
                Edit post
              </Link>
              <button type="button" className="btn btn-danger" onClick={handleDeletePost}>
                Delete post
              </button>
            </div>
          )}
        </div>
        <div className="post-detail-card__content">
          <p>{post.content}</p>
        </div>
      </article>

      <section className="comment-panel">
        <div className="section__header">
          <div>
            <span className="eyebrow">Comments</span>
            <h2>Join the conversation</h2>
          </div>
        </div>

        {user ? (
          <form onSubmit={handleCommentSubmit} className="form-card">
            <label>
              Add a comment
              <textarea value={commentText} onChange={(event) => setCommentText(event.target.value)} rows={4} />
            </label>
            {commentError && <div className="form-error">{commentError}</div>}
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Posting...' : 'Post comment'}
            </button>
          </form>
        ) : (
          <div className="card card-note">
            <p>
              <Link to="/login">Log in</Link> to leave a comment.
            </p>
          </div>
        )}

        {comments.length ? (
          <div className="comment-list">
            {comments.map((comment) => (
              <CommentItem
                key={comment._id}
                comment={comment}
                onDelete={handleDeleteComment}
                onUpdate={handleUpdateComment}
              />
            ))}
          </div>
        ) : (
          <EmptyState title="No comments yet" description="Share the first thought about this post." />
        )}
      </section>
    </section>
  );
};

export default PostDetail;
