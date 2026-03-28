import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogPosts } from '../data/blog';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import './BlogPage.css';

export function BlogListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="blog-page">
      <Nav />

      <div className="blog-header">
        <div className="container">
          <Link to="/" className="blog-back t-mono">&larr; Home</Link>
          <h1 className="blog-title t-display">Field Notes</h1>
          <p className="blog-subtitle t-body">
            Thoughts on adventure, gear, philosophy, and the kind of travel that leaves a mark.
          </p>
        </div>
      </div>

      <div className="blog-list container">
        {blogPosts.map((post, i) => (
          <Link to={`/blog/${post.id}`} className="blog-card" key={post.id}>
            <div className="blog-card-inner">
              <span className="blog-card-num t-mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span className="t-micro blog-card-cat">{post.category}</span>
                  <span className="t-micro">{post.date}</span>
                </div>
                <h2 className="blog-card-title t-display">{post.title}</h2>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <span className="blog-card-link t-mono">Read &rarr;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export function BlogPostPage() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="blog-page">
        <Nav />
        <div className="blog-not-found container">
          <Link to="/blog" className="blog-back t-mono">&larr; All Posts</Link>
          <p>Post not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-page">
      <Nav />

      <div className="blog-post-header">
        <div className="container">
          <Link to="/blog" className="blog-back t-mono">&larr; All Field Notes</Link>
          <div className="blog-post-meta">
            <span className="t-micro blog-card-cat">{post.category}</span>
            <span className="t-micro">{post.date}</span>
          </div>
          <h1 className="blog-post-title t-display">{post.title}</h1>
        </div>
      </div>

      <div className="blog-post-body container">
        {post.content.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="blog-post-footer container">
        <Link to="/blog" className="blog-footer-link t-mono">&larr; Back to Field Notes</Link>
      </div>

      <Footer />
    </div>
  );
}
