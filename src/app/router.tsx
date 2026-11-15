import { createBrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { LoginPage } from '../pages/LoginPage.tsx';
import { RegistrationPage } from '../pages/RegistrationPage.tsx';
import { ProfilePage } from '../pages/ProfilePage.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <LoginPage />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegistrationPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
    ],
  },
]);
