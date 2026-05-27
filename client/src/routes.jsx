import { lazy } from 'react';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'));
const SearchPage = lazy(() => import('./pages/SearchPage.jsx'));
const CategoryPage = lazy(() => import('./pages/CategoryPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));
const OrderConfirmPage = lazy(() => import('./pages/OrderConfirmPage.jsx'));
const SignInPage = lazy(() => import('./pages/SignInPage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const AccountPage = lazy(() => import('./pages/AccountPage.jsx'));
const OrdersPage = lazy(() => import('./pages/OrdersPage.jsx'));
const OrderDetailPage = lazy(() => import('./pages/OrderDetailPage.jsx'));
const WishlistPage = lazy(() => import('./pages/WishlistPage.jsx'));
const SellerPage = lazy(() => import('./pages/SellerPage.jsx'));
const AdminPage = lazy(() => import('./pages/AdminPage.jsx'));
const DealPage = lazy(() => import('./pages/DealPage.jsx'));
const PrimePage = lazy(() => import('./pages/PrimePage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

export const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/product/:slug', element: <ProductPage /> },
  { path: '/search', element: <SearchPage /> },
  { path: '/category/:slug', element: <CategoryPage /> },
  { path: '/cart', element: <CartPage /> },
  { path: '/checkout', element: <CheckoutPage /> },
  { path: '/order-confirmation', element: <OrderConfirmPage /> },
  { path: '/signin', element: <SignInPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/account', element: <ProtectedRoute><AccountPage /></ProtectedRoute> },
  { path: '/orders', element: <ProtectedRoute><OrdersPage /></ProtectedRoute> },
  { path: '/orders/:id', element: <ProtectedRoute><OrderDetailPage /></ProtectedRoute> },
  { path: '/wishlist', element: <WishlistPage /> },
  { path: '/seller', element: <ProtectedRoute roles={['seller', 'admin']}><SellerPage /></ProtectedRoute> },
  { path: '/admin', element: <ProtectedRoute roles={['admin']}><AdminPage /></ProtectedRoute> },
  { path: '/deals', element: <DealPage /> },
  { path: '/prime', element: <PrimePage /> },
  { path: '*', element: <NotFoundPage /> }
];
