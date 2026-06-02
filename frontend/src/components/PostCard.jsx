import { Link } from 'react-router-dom';

const PostCard = ({ post }) => (
  <article className="card post-card">
    <div className="post-card__body">
      <div className="post-card__meta">
        <span>{post.author?.name || 'Unknown author'}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      <Link to={`/posts/${post._id}`} className="post-card__title">
        {post.title}
      </Link>
      <p>{post.excerpt || post.content?.slice(0, 160) + '...'}</p>
    </div>
    <div className="post-card__footer">
      <div className="tag-list">
        {(post.tags || []).slice(0, 3).map((tag) => (
          <span key={tag} className="tag">
            #{tag}
          </span>
        ))}
      </div>
      <div className="post-card__stats">
        <span>{post.likes || 0} likes</span>
        <span>{post.viewCount || 0} views</span>
      </div>
    </div>
  </article>
);

export default PostCard;
