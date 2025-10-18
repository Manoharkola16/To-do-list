import React from 'react'
import Register from "./components/Register"
import { Toaster } from "react-hot-toast";
import Login from './components/Login';
import { RouterProvider } from 'react-router-dom';
import route from './route';
import MouseTrail from './mousetrial/MouseTrail';
import Smoke from "./mousetrial/Smoke";

const App = () => {
  return (
    <>     
       {/* <MouseTrail></MouseTrail> */}
       {/* <Smoke></Smoke> */}
       <RouterProvider router={route}></RouterProvider>
       <Toaster ></Toaster>
    </>
  )
}

export default App