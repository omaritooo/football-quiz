import { createBrowserRouter } from "react-router-dom";
import { Home } from "@/pages/Home";
import { WhoAreYa } from "@/pages/WhoAreYa";
import { MainLayout } from "@/layouts/MainLayout";
import { CareerPath } from "@/pages/CareerPath";
import { MissingXI } from "@/pages/MissingXI";
import { Wordle } from "@/pages/Wordle";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      { path: "/who-are-ya", Component: WhoAreYa },
      { path: "/career-path", Component: CareerPath },
      { path: "/missing-xi", Component: MissingXI },
      { path: "/wordle", Component: Wordle },
    ],
  },
]);
