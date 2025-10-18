import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

import { Provider } from 'react-redux';
import { store } from './assets/App/store';

import App from './App.jsx';
import Root from './routes/Root.jsx';
import Biriyani from './assets/components/Biriyani.jsx';
import Pizza from './assets/components/Pizza.jsx';
import Burger from './assets/components/Burger.jsx';
import NorthIndian from './assets/components/NorthIndian.jsx';
import SouthIndian from './assets/components/SouthIndian.jsx';
import Chinese from './assets/components/Chinese.jsx';
import About from './assets/components/About.jsx';
import Menu from './assets/components/Menu.jsx';
import ContactUs from './assets/components/ContactUs.jsx';
import CartPage from './Features/Cart/CartPage.jsx';
import CheckoutPage from './Features/Cart/CheckoutPage.jsx';
import OrderConfirmationPage from './assets/components/OrderConfirmationPage.jsx';
import PlaceOrderPage from './assets/components/OrderConfirmationPage.jsx';
import Admin from './assets/components/Admin.jsx';
import Profile from './assets/components/Profile.jsx';
import Login from './assets/components/Login.jsx';
import Signup from './assets/components/Signup.jsx'; // ✅ You forgot to import this!
import { Toaster } from 'react-hot-toast'; // ✅ Add this
const router = createBrowserRouter([
  // Public Routes
  {
    path: '/',
    element: <Login />, // Shows on initial load
  },
  {
    path: '/signup',
    element: <Signup />,
  },

  // Protected Routes (wrapped inside Root layout)
  {
    path: '/home',
    element: <Root />,
    children: [
      { path: '', element: <App /> }, // /home
      { path: 'about', element: <About /> },
      { path: 'contact', element: <ContactUs /> },
      { path: 'menu', element: <Menu /> },
      { path: 'biriyani', element: <Biriyani /> },
      { path: 'pizza', element: <Pizza /> },
      { path: 'burger', element: <Burger /> },
      { path: 'northIndian', element: <NorthIndian /> },
      { path: 'southIndian', element: <SouthIndian /> },
      { path: 'chinese', element: <Chinese /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'profile', element: <Profile /> },
      { path: 'admin', element: <Admin /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'placeorder', element: <PlaceOrderPage /> },
      { path: 'order', element: <OrderConfirmationPage /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
    <Toaster position="top-center" />
  </Provider>
);
