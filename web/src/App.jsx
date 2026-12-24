import { Route, Routes } from 'react-router';
import Admin from './admin/Admin.jsx';
import Layout from './components/Layout.jsx';
import { ContentProvider } from './lib/content.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import ProjectPage from './pages/ProjectPage.jsx';

export default function App() {
  return (
    <ContentProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="admin" element={<Admin />} />
      </Routes>
    </ContentProvider>
  );
}
