import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import App from "./App";
import MainPage from "./components/page/MainPage";
import LoginPage from "./components/page/LoginPage";
import RegisterPage from "./components/page/RegisterPage";

const router =createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {index:true, element: <LoginPage/>},
            {path:"main-page", element:<MainPage/>},
            {path:"register-page", element:<RegisterPage/>},
        ],
    },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
    <RouterProvider router={router}/>
);