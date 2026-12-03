import { createHashRouter } from "react-router-dom";

import FloatingWindow from "../layout/FloatingWindow";

import Home from "../pages/Home";

import Error from "../pages/Error";
import Todo from "../pages/Todo";
import Profile from "../pages/Profile";
import Diary from "../pages/Diary";
import Sos from "../pages/Sos";
import MoodCalendar from "../pages/MoodCalendar";

export const router = createHashRouter([
  {
    path: "/",

    element: <FloatingWindow />,
    errorElement: <Error />,

    children: [
      {
        index: true,

        element: <Home />
      },

      {
        path: "diary",
        element: <Diary />
      },
      {
        path: "todo",
        element: <Todo />
      },
      {
        path: "sos",
        element: <Sos />
      },
      {
        path: "profile",
        element: <Profile />
      },
      {
        path: "mood-calendar",
        element: <MoodCalendar />
      },
      {
        path: "*",
        element: <Error />
      }
    ]
  }
]);
