import { lazy } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import { ShopLayout } from "./shop/layouts/ShopLayout";
import { HomePage } from "./shop/pages/home/HomePage";
import { ProductPage } from "./shop/pages/product/ProductPage";

import { LoginPage } from "./auth/pages/login/LoginPage";
import { RegisterPage } from "./auth/pages/register/RegisterPage";
import { DashboardPage } from "./admin/layouts/pages/dashboard/DashboardPage";
import { AdminProductsPage } from "./admin/layouts/pages/products/AdminProductsPage";
import { AdminProductPage } from "./admin/layouts/pages/product/AdminProductPage";
import { GenderPage } from "./shop/pages/gender/GenderPage";

const AuthLayout = lazy(() => import('./auth/layouts/AuthLayout'));
const AdminLayout = lazy(() => import('./admin/layouts/AdminLayout'));

const appRouter = createBrowserRouter([
  // Main Routes
  {
    path: '/',
    element: <ShopLayout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path:'product/:idSlug',
        element: <ProductPage />
      },
      {
        path:'gender/:gender',
        element: <GenderPage />
      },
    ],
  },

  //Auth Routes
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="auth/login" />
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
    ],
  },

  //Admin Routes
  {
    path: '/admin',
    element: <AdminLayout />,
    children:[
        {
            index: true,
            element: <DashboardPage />
        },
        {
          path: 'products',
          element: <AdminProductsPage />,
        },
        {
          path: 'products/:id',
          element: <AdminProductPage />,
        },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" />
  }
]);

export const AppRouter = () => {
  return (
    <RouterProvider router={ appRouter } />
  )
}