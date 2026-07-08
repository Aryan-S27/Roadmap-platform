import { Link } from 'react-router-dom';
import { roadmaps, skillRoadmaps, bestPractices, projectCategories } from '../data/roadmaps';
import { useBookmarks } from '../hooks/useBookmarks';

interface DashboardProps {
  bookmarks: ReturnType<typeof useBookmarks>;
}

export default function Dashboard({ bookmarks }: DashboardProps) {
  return (
    <div>
      <header className="dashboard-header animate-in">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Explore our curated learning paths and skill roadmaps. Track your progress, bookmark your favorites, and level up your career.
        </p>
        {bookmarks.bookmarks.length > 0 && (
          <div className="progress-bar">
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${Math.min(100, (bookmarks.bookmarks.length / (roadmaps.length + skillRoadmaps.length)) * 100)}%` }}
              />
            </div>
            <span className="progress-bar-text">
              {bookmarks.bookmarks.length} bookmarked
            </span>
          </div>
        )}
      </header>

      {/* Role-Based Roadmaps */}
      <section className="dashboard-section animate-in animate-in-d1">
        <div className="dashboard-section-header">
          <h2 className="dashboard-section-title">Role-Based Roadmaps</h2>
          <span className="dashboard-section-count">{roadmaps.length} roadmaps</span>
        </div>
        <div className="roadmap-grid">
          {roadmaps.map((rm, i) => {
            // Use externalUrl for bookmarking so the 3 main roadmaps link to the real roadmap.sh sites
            const bookmarkUrl = rm.externalUrl || `/roadmap/${rm.id}`;
            return (
              <div
                key={rm.id}
                className="roadmap-card"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className="roadmap-card-icon">{rm.icon}</span>
                <h3 className="roadmap-card-title">{rm.title}</h3>
                <p className="roadmap-card-desc">{rm.description}</p>
                <div className="roadmap-card-actions">
                  <button
                    className={`bookmark-btn ${bookmarks.isBookmarked(rm.id) ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      bookmarks.toggleBookmark(rm.id, rm.title, bookmarkUrl);
                    }}
                    aria-label={bookmarks.isBookmarked(rm.id) ? 'Remove bookmark' : 'Add bookmark'}
                  >
                    <svg className="bookmark-icon" width="14" height="14" viewBox="0 0 14 14" fill={bookmarks.isBookmarked(rm.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                      <path d="M2.5 1.5h9v11l-4.5-3-4.5 3v-11z" />
                    </svg>
                    {bookmarks.isBookmarked(rm.id) ? 'Bookmarked' : 'Bookmark'}
                  </button>
                  <Link to={`/roadmap/${rm.id}`} className="view-btn">
                    View Roadmap →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Skill-Based Roadmaps */}
      <section className="dashboard-section animate-in animate-in-d2">
        <div className="dashboard-section-header">
          <h2 className="dashboard-section-title">Skill-Based Roadmaps</h2>
          <span className="dashboard-section-count">{skillRoadmaps.length} roadmaps</span>
        </div>
        <div className="roadmap-grid">
          {skillRoadmaps.map((rm, i) => (
            <div key={rm.id} className="roadmap-card">
              <span className="roadmap-card-icon">{rm.icon}</span>
              <h3 className="roadmap-card-title">{rm.title}</h3>
              <p className="roadmap-card-desc">{rm.description}</p>
              <div className="roadmap-card-actions">
                <button
                  className={`bookmark-btn ${bookmarks.isBookmarked(rm.id) ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    bookmarks.toggleBookmark(rm.id, rm.title, rm.externalUrl || `/roadmap/${rm.id}`);
                  }}
                >
                  <svg className="bookmark-icon" width="14" height="14" viewBox="0 0 14 14" fill={bookmarks.isBookmarked(rm.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                    <path d="M2.5 1.5h9v11l-4.5-3-4.5 3v-11z" />
                  </svg>
                  {bookmarks.isBookmarked(rm.id) ? 'Bookmarked' : 'Bookmark'}
                </button>
                <Link to={`/roadmap/${rm.id}`} className="view-btn">
                  View Roadmap →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Practices */}
      <section className="dashboard-section animate-in animate-in-d3">
        <div className="dashboard-section-header">
          <h2 className="dashboard-section-title">Best Practices</h2>
        </div>
        <div className="roadmap-grid">
          {bestPractices.map(bp => (
            <div key={bp.id} className="roadmap-card">
              <span className="roadmap-card-icon">{bp.icon}</span>
              <h3 className="roadmap-card-title">{bp.title}</h3>
              <p className="roadmap-card-desc">{bp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Categories */}
      <section className="dashboard-section animate-in animate-in-d4">
        <div className="dashboard-section-header">
          <h2 className="dashboard-section-title">Project Ideas</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {projectCategories.map(cat => (
            <span
              key={cat}
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '-0.03em',
                padding: '8px 16px',
                background: 'var(--color-pure-white)',
                borderRadius: 'var(--radius-pill)',
                boxShadow: 'var(--shadow-card)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card)';
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
