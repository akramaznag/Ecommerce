import { createBrowserRouter } from "react-router-dom";
import Layout from "../layouts/Layout";
import LandingPage from "../pages/LandingPage";
import ShopingPage from "../pages/ShopingPage";

import ProductDetails from "../pages/ProductDetails";
import AdminDashboard from "../pages/admin/AdminDashboard"
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import WishListPage from "../pages/WishListPage";
const router = createBrowserRouter(
    [
        {
            path:'/',
            element:<Layout/>,
            children:[
                {
                    path:'login/',
                    element:<LoginPage/>
                },
                {
                    path:'register/',
                    element:<RegisterPage/>
                },

                //admin route
                {
                    path:'admin/',
                    element:<AdminDashboard/>
                },
                {
                    index:true,
                    element:<LandingPage/>
                },
                {
                    path:'shopAll/',
                    element:<ShopingPage/>
                },
                 {
                    path:'wishList/',
                    element:<WishListPage/>
                },
               
                {
                    path:'product/:id',
                    element:<ProductDetails/>
                }

            ]

        }
    ]
)
export default router;