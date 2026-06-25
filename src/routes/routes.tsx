import { createBrowserRouter } from "react-router-dom";
import Course from "../pages/Courses/Courses";
import Home from "../pages/Home";
import DashboardLayout from "../components/Dashboard_layout/Dashboard_layout";
import Error from "../pages/Error/Error";
import Register from "../pages/Register_page/Register_page";
import Dashboard_home from "../pages/Dashboard/Dashboard_home";

import Course_layout from "../components/Course_layout/Course_layout";

import ProtectedRoute from "./ProtectedRoute";

import Children from "../pages/Dashboard/Parent/Children";
import Transactions from "../pages/Dashboard/Parent/Transactions";
import Purchased_courses from "../pages/Dashboard/Parent/Purchased_courses";

export const router=createBrowserRouter([
    {
        path:"/",
        element:<Home/>,
        errorElement:<Error/>,
    },

    {
        path:"/register",
        element:<Register/>
    },

    {
        path:"/courses/:c_id",
        element:<Course_layout/>,
        children:[
            {
                index:true,
                element:<Course/>
            }
        ]
    },

    {
        path:"/dashboard",
        element:<DashboardLayout/> ,
        children:[
            {
                index:true,
                element:<Dashboard_home/>,
            },

            {
                path:"children",
                element:(
                    <ProtectedRoute allowedRoles={["parent"]}>
                        <Children/>
                    </ProtectedRoute>
                )
            },

            {
                path:"transactions",
                element:(
                    <ProtectedRoute allowedRoles={["parent"]}>
                        <Transactions/>
                    </ProtectedRoute>
                )
                
            },

            {
                path:"purchased_courses",
                element:(
                    <ProtectedRoute allowedRoles={["parent"]}>
                        <Purchased_courses/>
                    </ProtectedRoute>
                )
            },
        ]
    },
])