import {
    createBrowserRouter,
} from "react-router-dom";
import HomeLayout from "../Layouts/HomeLayout/HomeLayout";
import Home from "../Pages/Home/Home";
import FindDoctors from "../Pages/FindDoctors/FindDoctors";
import LabTests from "../Pages/LabTests/LabTests";
import Shop from "../Pages/Shop/Shop";
import ProductDetails from "../Pages/ProductDetails/ProductDetails";
import ShopLayout from "../Layouts/ShopLayout/ShopLayout";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: "",
                element: <Home></Home>
            },
            {
                path: "/findDoctors",
                element: <FindDoctors></FindDoctors>
            },
            {
                path: "/labTests",
                element: <LabTests></LabTests>
            },
            {
                path: "/shop",
                element: <ShopLayout></ShopLayout>,
                children: [
                    {
                        path: "",
                        element: <Shop></Shop>
                    },
                    {
                        path: "product-details/:id",
                        element: <ProductDetails></ProductDetails>,
                        loader: () => fetch('/dummyData.json')
                    }
                ]
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/register',
                element: <Register></Register>
            }
        ]
    },
]);

export default router;