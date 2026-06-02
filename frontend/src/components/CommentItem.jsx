import { useState } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const CommentItem = ({ comment, onDelete, onUpdate }) => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(comment.content);
  const [saving, setSaving] = useState(false);

  const canEdit = user && comment.author?._id === user._id;

  const handleSave = async () => {
    if (!draft.trim()) return;
    setSaving(true);
    try {
      const response = await api.put(`/comments/${comment._id}`, { content: draft });
      if (response.data.success) {
        onUpdate(response.data.data);
        setEditing(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="comment-item">
      <div className="comment-item__header">
        <div>
          <strong>{comment.author?.name || 'Anonymous'}</strong>
          <span>{new Date(comment.createdAt).toLocaleString()}</span>
        </div>
        {canEdit && (
          <div className="comment-item__actions">
            {editing ? (
              <button type="button" className="link-button" onClick={() => setEditing(false)}>
                Cancel
              </button>
            ) : null}
            {editing ? (
              <button type="button" className="btn btn-sm" onClick={handleSave} disabled={saving}>
                Save
              </button>
            ) : (
              <button type="button" className="link-button" onClick={() => setEditing(true)}>
                Edit
              </button>
            )}
            {!editing && (
              <button type="button" className="link-button danger" onClick={() => onDelete(comment._id)}>
                Delete
              </button>
            )}
          </div>
        )}
      </div>
      {editing ? (
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="textarea"
          rows={4}
        />
      ) : (
        <p>{comment.content}</p>
      )}
      {comment.isEdited && <span className="comment-item__edited">Edited</span>}
    </article>
  );
};

export default CommentItem;
