import { createBrowserRouter } from "react-router-dom";
import Homelayout from "../features/layout/Homelayout";
import Homepage from "../features/Home/page/Homepage";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import Profile from "../components/ui/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Homelayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
