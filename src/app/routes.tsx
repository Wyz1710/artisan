import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Homepage } from "./pages/Homepage";
import { ProductListing } from "./pages/ProductListing";
import { ProductDetail } from "./pages/ProductDetail";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Account } from "./pages/Account";
import { VNPayReturn } from "./pages/VNPayReturn";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminDashboard } from "./pages/admin/Dashboard";
import { AdminProducts } from "./pages/admin/ProductsList";
import { ProductForm } from "./pages/admin/ProductForm";
import { AdminCategories } from "./pages/admin/Categories";
import { AdminOrders } from "./pages/admin/Orders";
import { AdminOrderDetail } from "./pages/admin/OrderDetail";
import { AdminUsers } from "./pages/admin/Users";
import { AdminTestimonials } from "./pages/admin/Testimonials";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Homepage },
      { path: "products", Component: ProductListing },
      { path: "product/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "checkout/vnpay-return", Component: VNPayReturn },
      { path: "account", Component: Account },
    ],
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "products", Component: AdminProducts },
      { path: "products/new", Component: ProductForm },
      { path: "products/edit/:id", Component: ProductForm },
      { path: "categories", Component: AdminCategories },
      { path: "orders", Component: AdminOrders },
      { path: "orders/:id", Component: AdminOrderDetail },
      { path: "users", Component: AdminUsers },
      { path: "testimonials", Component: AdminTestimonials },
    ],
  },
]);