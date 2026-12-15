import type { RouteObject } from "react-router";
import { Privacy } from "./pages/Privacy";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Products } from "./pages/Products";
import { ProductDetail } from "./pages/ProductDetail";
import { Production } from "./pages/Production";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "products", Component: Products },
      { path: "products/:id", Component: ProductDetail },
      { path: "production", Component: Production },
      { path: "contact", Component: Contact },
      { path: "privacy", Component: Privacy },
      { path: "*", Component: NotFound },
    ],
  },
];
