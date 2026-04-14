import { useInView } from '../hooks/useScroll'
import './Blog.css'

const posts = [
  {
    title: 'The Importance of Digital Transformation for Small Businesses',
    excerpt: 'Discover how digital transformation can revolutionate small business operations and drive sustainable growth.',
    author: 'Ham Brook',
    date: 'Jan 18, 2019',
    color: 'linear-gradient(135deg, #dbeafe, #e0e7ff)'
  },
  {
    title: 'Maximizing Productivity with Collaboration Tools',
    excerpt: 'Learn how modern collaboration tools can significantly boost team productivity.',
    author: 'James Phelps',
    date: 'Jan 18, 2019',
    color: 'linear-gradient(135deg, #fce7f3, #ede9fe)'
  },
  {
    title: 'Navigating Cybersecurity Threats in the Modern Era',
    excerpt: 'Understanding the evolving cybersecurity landscape and implementing effective strategies.',
    author: 'James Phelps',
    date: 'Jan 18, 2019',
    color: 'linear-gradient(135deg, #ccfbf1, #dbeafe)'
  },
]

function BlogCard({ post, index, featured }) {
  const [ref, isInView] = useInView(0.2)
  return (
    <article ref={ref} className={`blog-card ${featured ? 'featured' : ''}`} style={{
      opacity: isInView ? 1 : 0,
      transform: isInView ? 'translateY(0)' : 'translateY(30px)',
      transitionDelay: `${index * 0.1}s`
    }}>
      <div className="blog-image" style={{ background: post.color }}>
        <div className="blog-image-pattern">
          <div className="pattern-circle pattern-circle-1" />
          <div className="pattern-circle pattern-circle-2" />
          <div className="pattern-circle pattern-circle-3" />
        </div>
      </div>
      <div className="blog-body">
        <div className="blog-meta">
          <span className="blog-date">{post.date}</span>
          <span className="blog-tag">Tech</span>
        </div>
        <h3 className="blog-title">{post.title}</h3>
        <p className="blog-excerpt">{post.excerpt}</p>
        <div className="blog-footer">
          <span className="blog-author">By {post.author}</span>
          <a href="#blog" className="read-more">Read More →</a>
        </div>
      </div>
    </article>
  )
}

export default function Blog({ scrollY }) {
  const [ref, isInView] = useInView(0.1)

  return (
    <section id="blog" className="blog-section">
      <div className="container">
        <div className="blog-header" ref={ref} style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.6s ease'
        }}>
          <span className="section-label-text">Blog</span>
          <h2 className="blog-heading">Latest insights<br />& perspectives</h2>
        </div>

        <div className="blog-grid">
          <BlogCard post={posts[0]} index={0} featured />
          <BlogCard post={posts[1]} index={1} />
          <BlogCard post={posts[2]} index={2} />
        </div>
      </div>
    </section>
  )
}
