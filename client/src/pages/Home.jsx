import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../services/api';
import { AuthContext } from '../context/authContext';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const { user } = useContext(AuthContext);

  const searchTerm = search.trim();

  useEffect(() => {
    let ignore = false;

    const fetchPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getPosts(searchTerm);

        if (!ignore) {
          setPosts(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            'Failed to load posts. Make sure the backend server is running.',
          );
          console.error(err);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    // Wait for typing to pause. Load immediately when search is empty.
    const timer = setTimeout(fetchPosts, searchTerm ? 300 : 0);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>

        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or{' '}
            <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="post-search">
        <label htmlFor="post-search">Search posts</label>

        <div className="post-search-controls">
          <input
            id="post-search"
            type="search"
            placeholder="Search titles or post content..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            type="button"
            className="search-clear-button"
            onClick={() => setSearch('')}
            disabled={!search}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="search-results" aria-busy={loading}>
        {loading ? (
          <div className="loading" role="status">
            Loading posts...
          </div>
        ) : error ? (
          <div className="error" role="alert">
            {error}
          </div>
        ) : posts.length === 0 ? (
          <div className="no-posts" role="status">
            <p>
              {searchTerm
                ? 'No posts match your search.'
                : 'No posts yet. Check back later!'}
            </p>
          </div>
        ) : (
          <div className="posts-list">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;