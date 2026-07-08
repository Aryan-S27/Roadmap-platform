import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BookmarksPage from './pages/BookmarksPage';
import RoadmapPage from './pages/RoadmapPage';
import { useBookmarks } from './hooks/useBookmarks';

function AppContent() {
  const bookmarks = useBookmarks();

  return (
    <Layout bookmarks={bookmarks}>
      <Routes>
        <Route path="/" element={<Dashboard bookmarks={bookmarks} />} />
        <Route path="/bookmarks" element={<BookmarksPage bookmarks={bookmarks} />} />
        <Route path="/roadmap/:roadmapId" element={<RoadmapPage bookmarks={bookmarks} />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
