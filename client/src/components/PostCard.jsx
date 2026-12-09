import { Link } from 'react-router-dom';
import removeMarkdown from 'remove-markdown';
import './PostCard.css';

const PostCard = ({ post }) => {
  const plainBody = removeMarkdown(post.body || '')
    .replace(
      /^[ \t]*\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*)+\|?[ \t]*$/gm,
      '',
    )
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };

    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="post-card">
      <Link to={`/posts/${post._id}`} className="post-card-link">
        <h2>{post.title}</h2>

        <div className="post-meta">
          <span className="post-author">
            By {post.user?.name || 'Unknown'}
          </span>

          <span className="post-date">
            {formatDate(post.createDate)}
          </span>
        </div>

        <p className="post-preview">
          {plainBody.substring(0, 150)}
          {plainBody.length > 150 ? '...' : ''}
        </p>

        <span className="read-more">
          Read more {'\u2192'}
        </span>
      </Link>
    </div>
  );
};

export default PostCard;