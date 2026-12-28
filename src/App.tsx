import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  GuestOnly,
  RequireAdmin,
  RequireAuth,
} from "@/components/layout/Guards";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import RouteError from "@/pages/RouteError";
import {
  About,
  Faq,
  NotFound,
  Privacy,
  Returns,
  Terms,
} from "@/pages/info/InfoPages";

const Catalog = lazy(() => import("@/pages/Catalog"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const Cart = lazy(() => import("@/pages/Cart"));
const Checkout = lazy(() => import("@/pages/Checkout"));
const Favorites = lazy(() => import("@/pages/Favorites"));
const Discover = lazy(() => import("@/pages/Discover"));
const Contact = lazy(() => import("@/pages/info/Contact"));
const Login = lazy(() => import("@/pages/auth/Login"));
const Register = lazy(() => import("@/pages/auth/Register"));
const AuthCallback = lazy(() => import("@/pages/auth/AuthCallback"));
const ForgotPassword = lazy(() => import("@/pages/auth/ForgotPassword"));
const NewPassword = lazy(() => import("@/pages/auth/NewPassword"));
const Profile = lazy(() => import("@/pages/account/Profile"));
const Orders = lazy(() => import("@/pages/account/Orders"));
const OrderDetail = lazy(() => import("@/pages/account/OrderDetail"));
const AdminLayout = lazy(() => import("@/pages/admin/AdminLayout"));
const Dashboard = lazy(() => import("@/pages/admin/Dashboard"));
const AdminProducts = lazy(() => import("@/pages/admin/AdminProducts"));
const ProductForm = lazy(() => import("@/pages/admin/ProductForm"));
const AdminOrders = lazy(() => import("@/pages/admin/AdminOrders"));
const AdminUsers = lazy(() => import("@/pages/admin/AdminUsers"));
const AdminMessages = lazy(() => import("@/pages/admin/AdminMessages"));

const auth = (el: React.ReactNode) => <RequireAuth>{el}</RequireAuth>;
const guest = (el: React.ReactNode) => <GuestOnly>{el}</GuestOnly>;

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteError standalone />,
    children: [
      {
        // Ruta sin path: si una página falla, el error se muestra dentro del layout.
        errorElement: <RouteError />,
        children: [
          { index: true, element: <Home /> },
          { path: "productos", element: <Catalog /> },
          { path: "productos/:category", element: <Catalog /> },
          { path: "ofertas", element: <Catalog fixedState="sale" /> },
          { path: "producto/:slug", element: <ProductDetail /> },
          { path: "descubrir", element: <Discover /> },
          { path: "carrito", element: <Cart /> },
          { path: "checkout", element: auth(<Checkout />) },
          { path: "favoritos", element: auth(<Favorites />) },
          { path: "pedido/:id", element: auth(<OrderDetail />) },
          { path: "cuenta", element: auth(<Profile />) },
          { path: "cuenta/pedidos", element: auth(<Orders />) },
          { path: "cuenta/nueva-clave", element: auth(<NewPassword />) },
          { path: "ingresar", element: guest(<Login />) },
          { path: "registro", element: guest(<Register />) },
          { path: "recuperar", element: <ForgotPassword /> },
          { path: "auth/callback", element: <AuthCallback /> },
          { path: "nosotros", element: <About /> },
          { path: "preguntas-frecuentes", element: <Faq /> },
          { path: "contacto", element: <Contact /> },
          { path: "devoluciones", element: <Returns /> },
          { path: "terminos", element: <Terms /> },
          { path: "privacidad", element: <Privacy /> },
          {
            path: "admin",
            element: (
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            ),
            children: [
              { index: true, element: <Dashboard /> },
              { path: "productos", element: <AdminProducts /> },
              { path: "productos/:id", element: <ProductForm /> },
              { path: "pedidos", element: <AdminOrders /> },
              { path: "usuarios", element: <AdminUsers /> },
              { path: "consultas", element: <AdminMessages /> },
            ],
          },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
