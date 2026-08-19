import { useRoutes } from "react-router-dom";
import AuthGuard from "../components/Auth/AuthGuard";
import Login from "../pages/Login";
import Dashboard from "../pages/dashboard/Home";
import Characters from "../pages/dashboard/Characters";
import Layout from "../themes";
import Onboarding from "@/pages/dashboard/Onboarding";
import CharacterBuilder from "@/pages/dashboard/CharacterBuilder";
import CharacterPreferenceForm from "@/pages/dashboard/CharacterBuilder/components/Home/CharacterPreferenceForm";
import HelpPage from "@/pages/dashboard/CharacterBuilder/components/HelpPage";
import { BUILDER_ROUTES } from "@/pages/dashboard/CharacterBuilder/components/Menu/utils/builder-menu-routes";
import ClassName from "@/pages/dashboard/CharacterBuilder/components/ClassName";
import Background from "@/pages/dashboard/CharacterBuilder/components/Background";
import SpeciesSelection from "@/pages/dashboard/CharacterBuilder/components/Species/SpeciesSelection";
import Species from "@/pages/dashboard/CharacterBuilder/components/Species";
import AbiltyScores from "@/pages/dashboard/CharacterBuilder/components/AbilityScores";
import Equipment from "@/pages/dashboard/CharacterBuilder/components/Equipment";
import WhatsNext from "@/pages/dashboard/CharacterBuilder/components/WhatsNext";
import CharacterSheet from "@/pages/dashboard/Characters/CharacterSheet";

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
