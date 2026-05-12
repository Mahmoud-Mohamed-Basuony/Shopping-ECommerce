import { createBrowserRouter } from "react-router-dom";
import { Layout } from "../layout";
import { Home } from "../pages/Home/Home ";
import { productLoader } from "../pages/Home/productLoader";
import { Product } from "../pages/Product/Product"
import { productLoaderId } from "../pages/Product/productLoaderId"
import { Shop } from "../pages/Shop/Shop";
import { Cart } from "../pages/Cart/Cart";
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        loader: productLoader,
        children:[
            {
                index: true,
                element: <Home/>,
                loader: productLoader
                },
                {
                     path:"product/:id",
                     element: <Product/>,
                     loader: productLoaderId
                },
                {
                    path:"shop/",
                    element:<Shop/>
                },
                {
                    path:"cart/",
                    element:<Cart/>
                }
        ]

    }
])