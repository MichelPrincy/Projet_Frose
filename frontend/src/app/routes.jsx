import { lazy } from "react";
import { Navigate } from "react-router-dom";

import AuthGuard from "./auth/AuthGuard";
import { authRoles } from "./auth/authRoles";

import Loadable from "./components/Loadable";
import MatxLayout from "./components/MatxLayout/MatxLayout";
import sessionRoutes from "./views/sessions/session-routes";
import materialRoutes from "app/views/material-kit/MaterialRoutes";

// E-CHART PAGE
const AppEchart = Loadable(lazy(() => import("app/views/charts/echarts/AppEchart")));

const Enseignants = Loadable(lazy(() => import("app/views/enseignants/Enseignants")));

const Etudiants = Loadable(lazy(() => import("app/views/etudiants/Etudiants")));

const Matieres = Loadable(lazy(() => import("app/views/matieres/Matieres")));

const Vhoraire = Loadable(lazy(() => import("app/views/vhoraire/Vhoraire")));

const Deconte = Loadable(lazy(() => import("app/views/deconte/Deconte")));

const routes = [
  { path: "/", element: <Navigate to="/matieres" /> },
  {
    element: (
      <AuthGuard>
        <MatxLayout />
      </AuthGuard>
    ),
    children: [
      ...materialRoutes,
      // e-chart route
      { path: "/charts/echarts", element: <AppEchart />, auth: authRoles.editor },
      // enseignants route
      { path: "/enseignants", element: <Enseignants />, auth: authRoles.admin },
      // etudiants route
      { path: "/etudiants", element: <Etudiants />, auth: authRoles.admin },
      // matieres route
      { path: "/matieres", element: <Matieres />, auth: authRoles.admin },
      // volumes-horaires route
      { path: "/volumes-horaires", element: <Vhoraire />, auth: authRoles.admin },
      // deconte route
      { path: "/decomptes", element: <Deconte />, auth: authRoles.admin }
    ]
  },

  // session pages route
  ...sessionRoutes
];

export default routes;
