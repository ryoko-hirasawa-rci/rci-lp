import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/page";
import ThanksPage from "../pages/thanks";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "*",
    element: <NotFound />,
  },{
    path: "thanks",
    element: <ThanksPage />,
  }
];

export default routes;
