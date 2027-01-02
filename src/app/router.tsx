import { createBrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { AuthLayout } from '../components/auth/AuthLayout.tsx';
import { NotFoundPage } from '../pages/NotFoundPage.tsx';
import { ProfilePage } from '../pages/ProfilePage.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            index: true,
          },
          {
            path: 'login',
          },
          {
            path: 'register',
          },
        ],
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
