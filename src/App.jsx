import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import QnaListPage from './pages/QnaListPage';
import QnaDetailPage from './pages/QnaDetailPage';
import QnaCreatePage from './pages/QnaCreatePage';
import QnaEditPage from './pages/QnaEditPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="qna" element={<QnaListPage />} />
            <Route path="qna/new" element={<QnaCreatePage />} />
            <Route path="qna/:id" element={<QnaDetailPage />} />
            <Route path="qna/:id/edit" element={<QnaEditPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
