import { createBrowserRouter } from "react-router-dom";
import GuestLayout from "../layouts/GuestLayout";
import LandingPage from "../pages/LandingPage";
import ShopingPage from "../pages/ShopingPage";
import BeltsPage from "../pages/BeltsPage";
import BagsPage from "../pages/BagsPage";
import WalletsPage from "../pages/WalletsPage"
import ProductDetails from "../pages/ProductDetails";

const router = createBrowserRouter(
    [
        {
            path:'/',
            element:<GuestLayout/>,
            children:[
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