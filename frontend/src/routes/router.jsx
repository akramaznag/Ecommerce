import { createBrowserRouter } from "react-router-dom";
import Layout from "../layouts/Layout";
import LandingPage from "../pages/LandingPage";
import ShopingPage from "../pages/ShopingPage";
import BeltsPage from "../pages/BeltsPage";
import BagsPage from "../pages/BagsPage";
import WalletsPage from "../pages/WalletsPage"
import ProductDetails from "../pages/ProductDetails";
import AdminDashboard from "../pages/admin/AdminDashboard"
const router = createBrowserRouter(
    [
        {
            path:'/',
            element:<Layout/>,
            children:[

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
                    path:'Wallets/',
                    element:<WalletsPage/>
                },
                {
                    path:'Bags/',
                    element:<BagsPage/>
                },
                {
                    path:'Belts/',
                    element:<BeltsPage/>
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