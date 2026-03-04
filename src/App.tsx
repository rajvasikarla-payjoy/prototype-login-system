import { createHashRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import ClerkLogin from './pages/ClerkLogin';
import CustomerAuth from './pages/CustomerAuth';
import MerchantLobby from './pages/MerchantLobby';
import PhoneUpdate from './pages/PhoneUpdate';
import AuthHierarchy from './pages/AuthHierarchy';

function wrap(Page: React.ComponentType) {
  return { element: <Layout><Page /></Layout> };
}

const router = createHashRouter([
  { path: '/',               ...wrap(Overview) },
  { path: '/clerk-login',    ...wrap(ClerkLogin) },
  { path: '/customer-auth',  ...wrap(CustomerAuth) },
  { path: '/merchant-lobby', ...wrap(MerchantLobby) },
  { path: '/phone-update',   ...wrap(PhoneUpdate) },
  { path: '/auth-hierarchy', ...wrap(AuthHierarchy) },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
