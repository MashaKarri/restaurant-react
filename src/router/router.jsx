import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

const Layout = lazy(() => import("../pages/Layout.jsx"));
const Details = lazy(() => import("../pages/Details/Details.jsx"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound.jsx"));
const Home = lazy(() => import("../pages/Home/Home.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<h2>Loading...</h2>}>
        <Layout />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<h2>Loading...</h2>}>
            <Home />
          </Suspense>
        ),
      },

      {
        path: "recepie/:id",
        element: (
          <Suspense fallback={<h2>Loading...</h2>}>
            <Details />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: (
          <Suspense fallback={<h2>Loading...</h2>}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);

export default router;
