import { createBrowserRouter } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import CoinDetails from "../pages/CoinDetails";
import Mainlayout from "../layout/Mainlayout";
import Notfound from "../pages/Notfound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "/coin/:id", element: <CoinDetails /> },
    ],
  },
  {
    path: "*",
    element: <Notfound />,
  },
]);

export default router;
