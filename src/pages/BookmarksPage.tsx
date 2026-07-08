import { Link } from 'react-router-dom';
import { useBookmarks } from '../hooks/useBookmarks';

const isExternalUrl = (url: string) => url.startsWith('http://') || url.startsWith('https://');

export default function BookmarksPage({ bookmarks }: { bookmarks: ReturnType<typeof useBookmarks> }) {
  return (
    <div>
      <header className="dashboard-header animate-in">
        <h1 className="dashboard-title">Bookmarks</h1>
        <p className="dashboard-subtitle">
          Your saved roadmaps for quick access.
        </p>
      </header>

      {bookmarks.bookmarks.length === 0 ? (
        <div className="empty-state animate-in animate-in-d1">
          <div className="empty-state-icon">🔖</div>
          <p className="empty-state-text">
            No bookmarks yet. Browse the dashboard and bookmark roadmaps you want to revisit.
          </p>
        </div>
      ) : (
        <div className="bookmarks-list animate-in animate-in-d1">
          {bookmarks.bookmarks.map(bm => {
            const isExternal = isExternalUrl(bm.url);
            return (
              <div key={bm.roadmapId} className="bookmark-item">
                <div className="bookmark-item-info">
                  <div className="bookmark-item-title">{bm.title}</div>
                  <div className="bookmark-item-date">
                    Added {new Date(bm.addedAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                    {isExternal && <span> · External link</span>}
                  </div>
                </div>
                {isExternal ? (
                  <a
                    href={bm.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-btn"
                    style={{ textDecoration: 'none' }}
                  >
                    Open ↗
                  </a>
                ) : (
                  <Link
                    to={bm.url}
                    className="view-btn"
                    style={{ textDecoration: 'none' }}
                  >
                    Open →
                  </Link>
                )}
                <button
                  className="bookmark-btn active"
                  onClick={() => bookmarks.removeBookmark(bm.roadmapId)}
                  aria-label={`Remove ${bm.title} bookmark`}
                >
                  ✕ Remove
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
