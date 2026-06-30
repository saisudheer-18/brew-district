import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';
import AuthLayout from '../layouts/AuthLayout.jsx';
import EmptyLayout from '../layouts/EmptyLayout.jsx';
import AuthGuard from '../guards/AuthGuard.jsx';
import AdminGuard from '../guards/AdminGuard.jsx';
import GuestGuard from '../guards/GuestGuard.jsx';
import HomePage from '../features/home/pages/HomePage.jsx';
import AboutPage from '../features/about/pages/AboutPage.jsx';
import GalleryPage from '../features/gallery/pages/GalleryPage.jsx';
import ProductsPage from '../features/products/pages/ProductsPage.jsx';
import ProductDetailsPage from '../features/products/pages/ProductDetailsPage.jsx';
import CartPage from '../features/cart/pages/CartPage.jsx';
import CheckoutPage from '../features/checkout/pages/CheckoutPage.jsx';
import ContactPage from '../features/contact/pages/ContactPage.jsx';
import BlogPage from '../features/blog/pages/BlogPage.jsx';
import OffersPage from '../features/offers/pages/OffersPage.jsx';
import RewardsPage from '../features/rewards/pages/RewardsPage.jsx';
import WishlistPage from '../features/wishlist/pages/WishlistPage.jsx';
import OrdersPage from '../features/orders/pages/OrdersPage.jsx';
import ProfilePage from '../features/profile/pages/ProfilePage.jsx';
import SettingsPage from '../features/settings/pages/SettingsPage.jsx';
import AdminDashboardPage from '../features/admin/pages/AdminDashboardPage.jsx';
import AdminProductsPage from '../features/admin/pages/AdminProductsPage.jsx';
import AdminOrdersPage from '../features/admin/pages/AdminOrdersPage.jsx';
import AdminCustomersPage from '../features/admin/pages/AdminCustomersPage.jsx';
import AdminProfilePage from '../features/admin/pages/AdminProfilePage.jsx';
import AdminSettingsPage from '../features/admin/pages/AdminSettingsPage.jsx';
import LoginPage from '../features/auth/pages/LoginPage.jsx';
import RegisterPage from '../features/auth/pages/RegisterPage.jsx';
import CareersPage from '../features/common/pages/CareersPage.jsx';
import PrivacyPolicyPage from '../features/common/pages/PrivacyPolicyPage.jsx';
import TermsConditionsPage from '../features/common/pages/TermsConditionsPage.jsx';
import UnauthorizedPage from '../features/common/pages/UnauthorizedPage.jsx';
import NotFoundPage from '../features/404/pages/NotFoundPage.jsx';
import MenuPage from '../features/menu/pages/MenuPage.jsx';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path='about' element={<AboutPage />} />
          <Route path='gallery' element={<GalleryPage />} />
          <Route path='menu' element={<MenuPage />} />
          <Route path='products' element={<ProductsPage />} />
          <Route path='product/:id' element={<ProductDetailsPage />} />
          <Route path='cart' element={<CartPage />} />
          <Route path='contact' element={<ContactPage />} />
          <Route path='blog' element={<BlogPage />} />
          <Route path='offers' element={<OffersPage />} />
          <Route path='rewards' element={<RewardsPage />} />
          <Route path='careers' element={<CareersPage />} />
          <Route path='privacy-policy' element={<PrivacyPolicyPage />} />
          <Route path='terms-conditions' element={<TermsConditionsPage />} />
          <Route element={<AuthGuard />}>
            <Route path='checkout' element={<CheckoutPage />} />
            <Route path='wishlist' element={<WishlistPage />} />
            <Route path='orders' element={<OrdersPage />} />
            <Route path='profile' element={<ProfilePage />} />
            <Route path='settings' element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path='admin' element={<AdminGuard />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path='products' element={<AdminProductsPage />} />
            <Route path='orders' element={<AdminOrdersPage />} />
            <Route path='customers' element={<AdminCustomersPage />} />
            <Route path='profile' element={<AdminProfilePage />} />
            <Route path='settings' element={<AdminSettingsPage />} />
          </Route>
        </Route>
        <Route element={<GuestGuard />}>
          <Route path='login' element={<LoginPage />} />
          <Route path='register' element={<RegisterPage />} />
        </Route>
        <Route path='unauthorized' element={<EmptyLayout />}>
          <Route index element={<UnauthorizedPage />} />
        </Route>
        <Route path='*' element={<EmptyLayout />}>
          <Route index element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
