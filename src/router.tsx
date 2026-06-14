import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from './layouts/AppShell';
import { RequireAuth } from './components/RequireAuth';

// Auth (rendered without the buyer shell)
import LoginPage from './features/auth/LoginPage';
import SignupPage from './features/auth/SignupPage';
import VerifyEmailPage from './features/auth/VerifyEmailPage';
import ForgotPasswordPage from './features/auth/ForgotPasswordPage';
import ResetPasswordPage from './features/auth/ResetPasswordPage';

// Buyer app (rendered inside AppShell)
import HomePage from './features/shop/HomePage';
import SearchResultsPage from './features/shop/SearchResultsPage';
import CategoryListingPage from './features/shop/CategoryListingPage';
import ProductDetailsPage from './features/shop/ProductDetailsPage';
import ProviderStorefrontPage from './features/shop/ProviderStorefrontPage';
import CartPage from './features/cart/CartPage';
import OrdersPage from './features/orders/OrdersPage';
import OrderDetailPage from './features/orders/OrderDetailPage';
import UploadReceiptPage from './features/orders/UploadReceiptPage';
import RateOrderPage from './features/orders/RateOrderPage';
import FavouritesPage from './features/account/FavouritesPage';
import ProfilePage from './features/account/ProfilePage';
import EditProfilePage from './features/account/EditProfilePage';
import SettingsPage from './features/account/SettingsPage';
import BecomePartnerPage from './features/account/BecomePartnerPage';
import CheckoutPage from './features/checkout/CheckoutPage';
import OrderPlacedPage from './features/checkout/OrderPlacedPage';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/home" replace /> },

  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/verify-email', element: <VerifyEmailPage /> },
  { path: '/forgot-password', element: <ForgotPasswordPage /> },
  { path: '/reset-password', element: <ResetPasswordPage /> },

  {
    element: <AppShell />,
    children: [
      { path: '/home', element: <HomePage /> },
      { path: '/search', element: <SearchResultsPage /> },
      { path: '/category/:slug', element: <CategoryListingPage /> },
      { path: '/product/:id', element: <ProductDetailsPage /> },
      { path: '/store/:id', element: <ProviderStorefrontPage /> },
      { path: '/cart', element: <CartPage /> },
      { path: '/checkout', element: <RequireAuth><CheckoutPage /></RequireAuth> },
      { path: '/order-placed', element: <RequireAuth><OrderPlacedPage /></RequireAuth> },
      { path: '/orders', element: <OrdersPage /> },
      { path: '/orders/:id', element: <OrderDetailPage /> },
      { path: '/orders/:id/receipt', element: <UploadReceiptPage /> },
      { path: '/orders/:id/rate', element: <RateOrderPage /> },
      { path: '/favourites', element: <FavouritesPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/profile/edit', element: <EditProfilePage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/partner', element: <BecomePartnerPage /> },
    ],
  },

  { path: '*', element: <Navigate to="/home" replace /> },
]);
