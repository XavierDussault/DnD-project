import { lazy } from "react";
import { useRoutes } from "react-router-dom";

import { BUILDER_ROUTES } from "@/pages/dashboard/CharacterBuilder/components/Menu/utils/builder-menu-routes";
import AuthGuard from "../components/Auth/AuthGuard";

const Layout = lazy(() => import("../themes"));
const Login = lazy(() => import("../pages/Login"));
const Dashboard = lazy(() => import("../pages/dashboard/Home"));
const Characters = lazy(() => import("../pages/dashboard/Characters"));
const Onboarding = lazy(() => import("@/pages/dashboard/Onboarding"));

const CharacterBuilder = lazy(
  () => import("@/pages/dashboard/CharacterBuilder"),
);

const CharacterPreferenceForm = lazy(
  () =>
    import(
      "@/pages/dashboard/CharacterBuilder/components/Home/CharacterPreferenceForm"
    ),
);

const HelpPage = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/HelpPage"),
);

const ClassName = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/ClassName"),
);

const Background = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/Background"),
);

const SpeciesSelection = lazy(
  () =>
    import(
      "@/pages/dashboard/CharacterBuilder/components/Species/SpeciesSelection"
    ),
);

const Species = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/Species"),
);

const AbiltyScores = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/AbilityScores"),
);

const Equipment = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/Equipment"),
);

const WhatsNext = lazy(
  () => import("@/pages/dashboard/CharacterBuilder/components/WhatsNext"),
);

const CharacterSheet = lazy(
  () => import("@/pages/dashboard/Characters/CharacterSheet"),
);

function Router() {
  const helpRoutes = BUILDER_ROUTES.map((route) => ({
    path: `${route}-help`,
    element: <HelpPage />,
  })).filter((route) => route.path !== "next-help");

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
              path: "/characters/:characterId",
              element: <CharacterSheet />,
            },
            {
              path: "/characters/builder/:characterId",
              element: <CharacterBuilder />,
              children: [
                {
                  path: "settings-manage",
                  element: <CharacterPreferenceForm />,
                },
                {
                  path: "className-manage",
                  element: <ClassName />,
                },
                {
                  path: "background-manage",
                  element: <Background />,
                },
                {
                  path: "species-manage",
                  element: <Species />,
                },
                {
                  path: "species-manage-choose",
                  element: <SpeciesSelection />,
                },
                {
                  path: "abilityScores-manage",
                  element: <AbiltyScores />,
                },
                {
                  path: "equipment-manage",
                  element: <Equipment />,
                },
                {
                  path: "next-manage",
                  element: <WhatsNext />,
                },
                ...helpRoutes,
                {
                  path: "next-help",
                  element: <WhatsNext />,
                },
              ],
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
