import React, { useState ,lazy,Suspense} from "react";
import ReactDOM from "react-dom/client";
import Header from "./Header";
import Body from "./Body";
import "../output.css";
import About from "./About";
import Error from "./Error";
import Contact from "./Contact";
import ResoMenu from "./ResoMenu";
import { createBrowserRouter,RouterProvider,Outlet} from "react-router-dom";
import Login from "./Login";
//import Cart from "./Cart";

const Cart=lazy(()=>
  import("./Cart")
)


const Applayout = () => {
   const [cart, setCart] = useState([]);
  return (
    <div className="app">
      <Header cart={cart} />
      <Outlet context={{ cart, setCart }} />
    </div>
  );
};
const router=createBrowserRouter([
  {
    path:"/",
    element:<Applayout/>,
    children:[
      {
        path:"/",
        element:<Body/>
      },
       {
    path:"/about",
    element:<About/>
  },
    {
    path:"/Contact",
    element:<Contact/>
  },
   {
    path: "/restaurant/:resId",
    element:<ResoMenu/>
  },
  {
    path:"/login",
    element:<Login/>
  },{
    path:"/cart",
    element:<Suspense fallback={<div>Loading...</div>}>
      <Cart />
    </Suspense>
  }
    ],
    errorElement:<Error/>
  }
  
])


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={router}/>);
