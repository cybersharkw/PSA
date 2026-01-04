import { lazy } from 'react';
import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout";

// Lazy load your route components
const Home = lazy(() => import('../../views/home'));
const Services = lazy(() => import('../../views/services'));
const Contact = lazy(() => import('../../views/contact'));
const Spa = lazy(() => import('../../views/spa'));

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'contact', element: <Contact /> },
      { path: 'Spa', element: <Spa /> },
    ],
  },
]);