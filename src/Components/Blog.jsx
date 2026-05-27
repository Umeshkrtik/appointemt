// Blog.jsx
import React, { useState } from 'react';
import '../Style/Blog.css';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleBlogs, setVisibleBlogs] = useState(6);

  const categories = [
    { id: 'all', name: 'All Posts', count: 12 },
    { id: 'heart-health', name: 'Heart Health', count: 4 },
    { id: 'prevention', name: 'Prevention Tips', count: 3 },
    { id: 'nutrition', name: 'Nutrition', count: 2 },
    { id: 'research', name: 'Research News', count: 2 },
    { id: 'patient-stories', name: 'Patient Stories', count: 1 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "10 Signs You Should See a Cardiologist",
      excerpt: "Heart disease is often called the silent killer. Learn about the warning signs that shouldn't be ignored and when to schedule a consultation with a heart specialist.",
      content: "Full article content here...",
      category: "heart-health",
      author: "Dr. Sarah Mitchell",
      authorRole: "Chief of Cardiology",
      authorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "March 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Heart Health", "Warning Signs", "Prevention"]
    },
    {
      id: 2,
      title: "The Mediterranean Diet: A Heart-Healthy Choice",
      excerpt: "Discover how the Mediterranean diet can reduce your risk of heart disease and improve overall cardiovascular health with delicious, easy-to-follow recipes.",
      content: "Full article content here...",
      category: "nutrition",
      author: "Lisa Thompson, NP",
      authorRole: "Cardiac Rehabilitation Specialist",
      authorImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "March 10, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Nutrition", "Diet", "Lifestyle"]
    },
    {
      id: 3,
      title: "Understanding Your Blood Pressure Numbers",
      excerpt: "What do those numbers really mean? A comprehensive guide to understanding blood pressure readings and maintaining healthy levels.",
      content: "Full article content here...",
      category: "heart-health",
      author: "Dr. Michael Chen",
      authorRole: "Cardiothoracic Surgeon",
      authorImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "March 5, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Blood Pressure", "Prevention", "Health Metrics"]
    },
    {
      id: 4,
      title: "Latest Breakthroughs in Cardiac Research 2024",
      excerpt: "Stay informed about cutting-edge developments in heart disease treatment, from stem cell therapy to artificial intelligence in diagnostics.",
      content: "Full article content here...",
      category: "research",
      author: "Dr. Emily Rodriguez",
      authorRole: "Electrophysiologist",
      authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "February 28, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Research", "Innovation", "Technology"]
    },
    {
      id: 5,
      title: "5 Simple Exercises for a Stronger Heart",
      excerpt: "Regular physical activity is crucial for heart health. Learn about low-impact exercises that can strengthen your cardiovascular system safely.",
      content: "Full article content here...",
      category: "prevention",
      author: "Dr. James Wilson",
      authorRole: "Heart Failure Specialist",
      authorImage: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "February 20, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Exercise", "Fitness", "Lifestyle"]
    },
    {
      id: 6,
      title: "Managing Stress for Better Heart Health",
      excerpt: "Chronic stress can take a toll on your heart. Discover effective stress management techniques backed by science.",
      content: "Full article content here...",
      category: "prevention",
      author: "Lisa Thompson, NP",
      authorRole: "Cardiac Rehabilitation Specialist",
      authorImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "February 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Stress Management", "Mental Health", "Wellness"]
    },
    {
      id: 7,
      title: "From Patient to Survivor: One Man's Journey",
      excerpt: "An inspiring story of recovery and hope after a life-changing heart surgery.",
      content: "Full article content here...",
      category: "patient-stories",
      author: "Robert Thompson",
      authorRole: "Patient",
      authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "February 10, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Patient Story", "Inspiration", "Recovery"]
    },
    {
      id: 8,
      title: "Understanding Cholesterol: The Good, The Bad",
      excerpt: "Everything you need to know about cholesterol management for optimal heart health.",
      content: "Full article content here...",
      category: "heart-health",
      author: "Dr. Sarah Mitchell",
      authorRole: "Chief of Cardiology",
      authorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      date: "February 5, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Cholesterol", "Health", "Nutrition"]
    }
  ];

  const featuredPost = blogPosts[0];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const displayedPosts = filteredPosts.slice(0, visibleBlogs);
  const hasMorePosts = visibleBlogs < filteredPosts.length;

  const loadMore = () => {
    setVisibleBlogs(prev => prev + 3);
  };

  return (
    <div className="blog-container">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">Our Blog</div>
          <h1 className="hero-title">
            Heart Health <span className="highlight">Insights</span>
          </h1>
          <p className="hero-description">
            Expert advice, latest research, and inspiring stories to help you maintain 
            a healthy heart and live your best life.
          </p>
          <div className="hero-search">
            <div className="search-wrapper">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="categories-wrapper">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category.id);
                setVisibleBlogs(6);
              }}
            >
              {category.name}
              <span className="category-count">{category.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      {activeCategory === 'all' && searchTerm === '' && (
        <section className="featured-section">
          <div className="featured-card">
            <div className="featured-image">
              <img src={featuredPost.image} alt={featuredPost.title} />
              <div className="featured-tag">Featured Article</div>
            </div>
            <div className="featured-content">
              <div className="featured-meta">
                <span className="featured-category">{featuredPost.category.replace('-', ' ')}</span>
                <span className="featured-date">{featuredPost.date}</span>
                <span className="featured-read">{featuredPost.readTime}</span>
              </div>
              <h2 className="featured-title">{featuredPost.title}</h2>
              <p className="featured-excerpt">{featuredPost.excerpt}</p>
              <div className="featured-author">
                <img src={featuredPost.authorImage} alt={featuredPost.author} />
                <div className="featured-author-info">
                  <h4>{featuredPost.author}</h4>
                  <p>{featuredPost.authorRole}</p>
                </div>
              </div>
              <button className="read-more-btn">Read Full Article →</button>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid Section */}
      <section className="blog-grid-section">
        <div className="section-header">
          <span className="section-subtitle">Latest Articles</span>
          <h2 className="section-title">
            {activeCategory === 'all' ? 'Recent Posts' : `${categories.find(c => c.id === activeCategory)?.name}`}
          </h2>
          <p className="section-description">
            Stay updated with the latest insights from our heart care experts
          </p>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="no-results">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <h3>No articles found</h3>
            <p>Try adjusting your search or filter to find what you're looking for.</p>
            <button onClick={() => {
              setSearchTerm('');
              setActiveCategory('all');
            }}>Clear filters</button>
          </div>
        ) : (
          <>
            <div className="blog-grid">
              {displayedPosts.map((post, index) => (
                <article key={post.id} className="blog-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="card-image-wrapper">
                    <img src={post.image} alt={post.title} className="card-image" />
                    <div className="card-overlay">
                      <button className="quick-read">Quick Read</button>
                    </div>
                    <div className="card-category">{post.category.replace('-', ' ')}</div>
                  </div>
                  <div className="card-content">
                    <div className="card-meta">
                      <span className="meta-date">{post.date}</span>
                      <span className="meta-read">{post.readTime}</span>
                    </div>
                    <h3 className="card-title">{post.title}</h3>
                    <p className="card-excerpt">{post.excerpt.substring(0, 120)}...</p>
                    <div className="card-tags">
                      {post.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                    <div className="card-footer">
                      <div className="card-author">
                        <img src={post.authorImage} alt={post.author} />
                        <div>
                          <span className="author-name">{post.author}</span>
                          <span className="author-role">{post.authorRole}</span>
                        </div>
                      </div>
                      <button className="card-read-btn">Read →</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {hasMorePosts && (
              <div className="load-more-wrapper">
                <button className="load-more-btn" onClick={loadMore}>
                  Load More Articles
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </div>
          <h2 className="newsletter-title">Subscribe to Our Newsletter</h2>
          <p className="newsletter-description">
            Get the latest heart health tips, research updates, and expert advice delivered to your inbox weekly.
          </p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit">Subscribe →</button>
            </div>
            <p className="form-note">No spam. Unsubscribe anytime.</p>
          </form>
        </div>
      </section>

      {/* Topics Section */}
      <section className="topics-section">
        <div className="section-header">
          <span className="section-subtitle">Explore Topics</span>
          <h2 className="section-title">Popular Categories</h2>
        </div>
        <div className="topics-grid">
          <div className="topic-card">
            <div className="topic-icon">❤️</div>
            <h3>Heart Health</h3>
            <p>Essential tips for maintaining a healthy heart</p>
            <span className="topic-count">12 articles</span>
          </div>
          <div className="topic-card">
            <div className="topic-icon">🥗</div>
            <h3>Nutrition</h3>
            <p>Heart-healthy recipes and dietary advice</p>
            <span className="topic-count">8 articles</span>
          </div>
          <div className="topic-card">
            <div className="topic-icon">🏃</div>
            <h3>Exercise</h3>
            <p>Workout guides for cardiovascular fitness</p>
            <span className="topic-count">6 articles</span>
          </div>
          <div className="topic-card">
            <div className="topic-icon">🔬</div>
            <h3>Research</h3>
            <p>Latest medical breakthroughs and studies</p>
            <span className="topic-count">5 articles</span>
          </div>
          <div className="topic-card">
            <div className="topic-icon">💊</div>
            <h3>Medications</h3>
            <p>Understanding heart medications</p>
            <span className="topic-count">4 articles</span>
          </div>
          <div className="topic-card">
            <div className="topic-icon">🧘</div>
            <h3>Wellness</h3>
            <p>Mental health and stress management</p>
            <span className="topic-count">7 articles</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Have a Question About Your Heart Health?</h2>
          <p className="cta-description">
            Our team of experts is here to help. Schedule a consultation today.
          </p>
          <div className="cta-buttons">
            <button className="btn-primary">Book an Appointment</button>
            <button className="btn-secondary">Ask a Question</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;