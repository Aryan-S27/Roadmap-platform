import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBookmarks } from '../hooks/useBookmarks';
import { roadmaps, skillRoadmaps } from '../data/roadmaps';

interface LayoutProps {
  children: React.ReactNode;
  bookmarks: ReturnType<typeof useBookmarks>;
}

export default function Layout({ children, bookmarks }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const closeSidebar = () => setSidebarOpen(false);

  const isExternalUrl = (url: string) => url.startsWith('http://') || url.startsWith('https://');

  return (
    <div className="app-layout">
      {/* Mobile overlay */}
      <div
        className={`mobile-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      />

      {/* Mobile menu button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Link to="/" className="sidebar-brand" onClick={closeSidebar}>
          <span className="sidebar-brand-icon">R</span>
          Roadmaps
        </Link>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Navigate</span>

          <Link
            to="/"
            className={`sidebar-link ${isActive('/') ? 'active' : ''}`}
            onClick={closeSidebar}
          >
            <span className="sidebar-link-icon">📋</span>
            Dashboard
          </Link>

          <Link
            to="/bookmarks"
            className={`sidebar-link ${isActive('/bookmarks') ? 'active' : ''}`}
            onClick={closeSidebar}
          >
            <span className="sidebar-link-icon">🔖</span>
            Bookmarks
            {bookmarks.bookmarks.length > 0 && (
              <span className="bookmark-count">{bookmarks.bookmarks.length}</span>
            )}
          </Link>

          <span className="sidebar-section-label">Role Roadmaps</span>

          {roadmaps.map(rm => (
            <Link
              key={rm.id}
              to={`/roadmap/${rm.id}`}
              className={`sidebar-link ${isActive(`/roadmap/${rm.id}`) ? 'active' : ''}`}
              onClick={closeSidebar}
            >
              <span className="sidebar-link-icon">{rm.icon}</span>
              {rm.title}
            </Link>
          ))}

          <span className="sidebar-section-label">Skill Roadmaps</span>

          {skillRoadmaps.slice(0, 4).map(rm => (
            <Link
              key={rm.id}
              to={`/roadmap/${rm.id}`}
              className="sidebar-link"
              onClick={closeSidebar}
            >
              <span className="sidebar-link-icon">{rm.icon}</span>
              {rm.title}
            </Link>
          ))}
        </nav>

        {/* Sidebar Bookmarks */}
        {bookmarks.bookmarks.length > 0 && (
          <div className="sidebar-bookmarks">
            <div className="sidebar-bookmarks-title">Saved Bookmarks</div>
            {bookmarks.bookmarks.slice(0, 3).map(bm => {
              const isExternal = isExternalUrl(bm.url);
              return isExternal ? (
                <a
                  key={bm.roadmapId}
                  href={bm.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-bookmark-item"
                  onClick={closeSidebar}
                >
                  📌 {bm.title}
                  <button
                    className="remove-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      bookmarks.removeBookmark(bm.roadmapId);
                    }}
                    aria-label={`Remove ${bm.title} bookmark`}
                  >
                    ✕
                  </button>
                </a>
              ) : (
                <Link
                  key={bm.roadmapId}
                  to={bm.url}
                  className="sidebar-bookmark-item"
                  onClick={closeSidebar}
                >
                  📌 {bm.title}
                  <button
                    className="remove-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      bookmarks.removeBookmark(bm.roadmapId);
                    }}
                    aria-label={`Remove ${bm.title} bookmark`}
                  >
                    ✕
                  </button>
                </Link>
              );
            })}
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
