import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import HomePage from "./pages/HomePage";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ContactPage from "./pages/ContactPage";
import HelpPage from "./pages/HelpPage";
import BlogPage from "./pages/BlogPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "products/:category", Component: ProductListPage },
      { path: "products/:category/:productId", Component: ProductDetailPage },
      { path: "contact", Component: ContactPage },
      { path: "help", Component: HelpPage },
      { path: "help/:topic", Component: HelpPage },
      { path: "blog", Component: BlogPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
