import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Parts from './pages/Parts';
import Tools from './pages/Tools';
import Login from './pages/Login';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'parts', element: <Parts /> },
      { path: 'tools', element: <Tools /> },
      { path: 'login', element: <Login /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
