import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import ForShopsPage from './pages/ForShopsPage.jsx';
import GuidePage from './pages/GuidePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ShopPortal from './shop/ShopPortal.jsx';
import TodayPage from './shop/TodayPage.jsx';
import CustomersPage from './shop/CustomersPage.jsx';
import BoardPage from './shop/BoardPage.jsx';
import SalesPage from './shop/SalesPage.jsx';
import PassesPage from './shop/PassesPage.jsx';
import InboxPage from './shop/InboxPage.jsx';
import ProfilePage from './shop/ProfilePage.jsx';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/for-shops" element={<ForShopsPage />} />
          <Route path="/guides/beauty-records" element={<GuidePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/shop" element={<ShopPortal />}>
          <Route index element={<Navigate to="today" replace />} />
          <Route path="today" element={<TodayPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="board" element={<BoardPage />} />
          <Route path="sales" element={<SalesPage />} />
          <Route path="passes" element={<PassesPage />} />
          <Route path="inbox" element={<InboxPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </>
  );
}
