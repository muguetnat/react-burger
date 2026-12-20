import { useEffect } from 'react';
import { AppHeader } from '@components/app-header/app-header';
import styles from './app.module.css';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';

import {
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ResetPasswordPage,
  ProfileOrderPage,
  ProfilePage,
  FeedPage,
  NotFoundPage,
  HomePage,
} from '@/pages';
import IngredientDetails from '../burger-ingredients/ingredient-details';
import { ProfileMainPage } from '@/pages/profile-main';
import { ProtectedRoute } from './protected-route';
import { useAppDispatch } from '@services/store.ts';
import { checkUserAuth } from '@/services/user/actions.ts';

export function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkUserAuth());
  }, [dispatch]);

  return <RouterProvider router={router} />;
}

const AppLayout = () => {
  return (
    <div className={styles.app}>
      <AppHeader />
      <Outlet />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'ingredients',
        element: <Outlet />,
        children: [
          {
            path: ':id',
            element: <IngredientDetails />,
          },
        ],
      },
      {
        path: 'register',
        element: <ProtectedRoute component={<RegisterPage />} onlyUnAuth />,
      },
      {
        path: 'login',
        element: <ProtectedRoute component={<LoginPage />} onlyUnAuth />,
      },
      {
        path: 'forgot-password',
        element: <ProtectedRoute component={<ForgotPasswordPage />} onlyUnAuth />,
      },
      {
        path: 'reset-password',
        element: <ProtectedRoute component={<ResetPasswordPage />} onlyUnAuth />,
      },
      {
        path: 'feed',
        element: <FeedPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
      {
        path: 'profile',
        element: <ProtectedRoute component={<ProfilePage />} />,
        children: [
          {
            index: true,
            element: <ProfileMainPage />,
          },
          {
            path: 'orders',
            element: <ProfileOrderPage />,
          },
        ],
      },
    ],
  },
]);
