import { useRoutes } from "react-router-dom";
import AuthGuard from "../components/Auth/AuthGuard";
import Login from "../pages/Login";
import Dashboard from "../pages/dashboard/Home";
import Characters from "../pages/dashboard/Characters";
import Layout from "../themes";
import Onboarding from "@/pages/dashboard/Onboarding";
import CreateCharacter from "@/pages/dashboard/CreateCharacter";

function Router() {
  const routes = [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Dashboard />,
        },
        {
          path: "/onboarding",
          element: <Onboarding />,
        },
        {
          path: "",
          element: <AuthGuard />,
          children: [
            {
              path: "/characters",
              element: <Characters />,
            },
            {
              path: "/characters/new",
              element: <CreateCharacter />,
            },
          ],
        },
      ],
    },
    {
      path: "login",
      element: <Login />,
    },
  ];

  return useRoutes(routes);
}

export default Router;
