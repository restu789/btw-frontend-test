import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "./ProtectedRoute";

const LoginPage = lazy(() => import("../pages/Login"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Tasks = lazy(() => import("../pages/Tasks"));
const TaskDetail = lazy(() => import("../pages/TaskDetail"));
const TaskForm = lazy(() => import("../pages/TaskForm"));
import PageLoader from "../components/PageLoader";


export const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    ),
  },

  {
    element: <ProtectedRoute />,

    children: [
      {
        element: <AppLayout />,

        children: [
          {
            path: "/",

            element: (
              <Suspense fallback={<PageLoader />}>
                <Dashboard />
              </Suspense>
            ),
          },

          {
            path: "/tasks",

            element: (
              <Suspense fallback={<PageLoader />}>
                <Tasks />
              </Suspense>
            ),
          },
          {
  path: "/tasks/:id",

  element: (
    <Suspense fallback={<PageLoader />}>
      <TaskDetail />
    </Suspense>
  ),
},

{
  path: "/tasks/new",

  element: (
    <Suspense fallback={<PageLoader />}>
      <TaskForm />
    </Suspense>
  ),
},

{
  path: "/tasks/:id/edit",

  element: (
    <Suspense fallback={<PageLoader />}>
      <TaskForm />
    </Suspense>
  ),
},
        ],
      },
    ],
  },
]);