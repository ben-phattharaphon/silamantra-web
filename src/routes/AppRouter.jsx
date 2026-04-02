import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
} from "react-router";
import Login from "../pages/Login";
import MainShop from "../pages/MainShop";
import Home from "../pages/Home";
import ProductDetail from "../pages/ProductDetail";
import Profile from "../pages/Profile";
import RegisterForm from "../pages/Register";
import Checkout from "../pages/Checkout";
import useUserStore from "../stores/userStore";
import AdminPayment from "../pages/AdminPayment";
import Wishlist from "../pages/Wishlist";
import Payment from "../pages/Payment";
import AdminDashboard from "../pages/AdminDashboard";
import OrderHistory from "../pages/OrderHistory";

const guestRouter = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    children: [
      { path: "/", element: <Home /> },
      { path: "register", element: <RegisterForm /> },
      { path: "login", element: <Login /> },
      { path: "mainshop", element: <MainShop /> },
      { path: "productdetail/:id", element: <ProductDetail /> },

      {
        path: "wishlist",
        element: <Navigate to="/login" state={{ from: "wishlist" }} replace />,
      },
      {
        path: "profile",
        element: <Navigate to="/login" state={{ from: "profile" }} replace />,
      },
      {
        path: "checkout",
        element: <Navigate to="/login" state={{ from: "checkout" }} replace />,
      },

      { path: "*", element: <Navigate to="/" /> },
    ],
  },
]);

const userRouter = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    children: [
      { path: "/", element: <Home /> },
      { path: "register", element: <Navigate to="/mainshop" /> },
      { path: "login", element: <Navigate to="/" /> },
      { path: "mainshop", element: <MainShop /> },
      { path: "productdetail/:id", element: <ProductDetail /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "profile", element: <Profile /> },
      { path: "checkout", element: <Checkout /> },
      { path: "payment", element: <Payment /> },
      { path: "orderhistory", element: <OrderHistory /> },
      { path: "admin", element: <AdminDashboard /> },

      { path: "*", element: <Navigate to="/" /> },
    ],
  },
]);

function AppRouter() {
  // const user = true;
  const user = useUserStore((state) => state.user);
  console.log("Current User in Router:", user);
  const finalRouter = user ? userRouter : guestRouter;
  return <RouterProvider router={finalRouter} />;
}

export default AppRouter;
