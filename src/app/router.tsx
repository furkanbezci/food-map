import { createBrowserRouter, Navigate } from 'react-router-dom'
import { HomePage } from '@/pages/home/HomePage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])
