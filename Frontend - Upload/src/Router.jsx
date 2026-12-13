import { createBrowserRouter } from "react-router-dom";
import Home from "./components/Home";
// import Categories from "./components/Categories";
import MainOutlet from "./components/MainOutlet";
import Shop from "./components/Shop";
import About from "./components/About";
import Contact from "./components/Contact";
import AiAssistent from "./components/AiAssistent";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import ChatBot from "./components/ChatBot";
import ProductCart from "./components/ProductCart";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainOutlet />,
    errorElement: <div>Error</div>,
    children: [
      { index: true, element: <Home /> },
      { path: "/Shop", element: <Shop /> },
      { path: "/Home", element: <Home /> },
      { path: "/About", element: <About /> },
      { path: "/Contact", element: <Contact /> },
      { path: "/home/AiAssistent", element: <AiAssistent /> },
      { path: "/home/Gifts", element: <Shop /> },
      { path: "/Login", element: <Login /> },
      { path: "/SignUp", element: <SignUp /> },
      { path: "/ChatBot", element: <ChatBot /> },
      { path: "/Cart", element: <Cart /> },
      { path: "/Checkout", element: <Checkout /> },
    ],
  },
]);
export default router;
