import { createBrowserRouter } from "react-router-dom";
import Courses from "../pages/Courses/Courses";
import Course from "../pages/Course/Course";
import Home from "../pages/Home";
import DashboardLayout from "../pages/Dashboard/Components/Dashboard_layout/Dashboard_layout";
import Error from "../pages/Error/Error";
import Register from "../pages/Register_page/Register_page";

import Course_layout from "../pages/Course/Course_layout/Course_layout";

import ProtectedRoute from "./ProtectedRoute";

//Parent Dashboard
import Parent_Dashboard_home from "../pages/Dashboard/Parent/Parent_Dashboard_home";
import Children from "../pages/Dashboard/Parent/Children";
import Transactions from "../pages/Dashboard/Parent/Transactions";
import Purchased_courses from "../pages/Dashboard/Parent/Purchased_courses";

//Child dashboard
import Child_Dashboard_home from "../pages/Dashboard/Child/Child_Dashboard_home";

//Admin dashboard
import Admin_dashboard from "../pages/Dashboard/Admin/Admin_dashboard";
import Admin_panel from "../pages/Dashboard/Admin/Admin_panel";
import Admins_list from "../pages/Dashboard/Admin/Admins_list";
import Children_list from "../pages/Dashboard/Admin/Children_list";
import Courses_list from "../pages/Dashboard/Admin/Courses_list";
import Parents_list from "../pages/Dashboard/Admin/Parents_list";
import Teachers_list from "../pages/Dashboard/Admin/Teachers_list";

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
        path:"/courses",
        element:<Courses/>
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
        path:"child/dashboard",
        element:(
            <ProtectedRoute allowedRoles={["child"]}>
                <DashboardLayout/>
            </ProtectedRoute>
        ),
        children:[
            {
                index:true,
                element:<Child_Dashboard_home/>
            },
        ]
    },

    {
        path:"admin/dashboard",
        element:(
            <ProtectedRoute allowedRoles={["admin"]}>
                <DashboardLayout/>
            </ProtectedRoute>
        ),

        children:[
            {
                index:true,
                element:<Admin_dashboard/>
            },

            {
                path:"admin_panel",
                element:(
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Admin_panel/>
                    </ProtectedRoute>
                )
            },

            {
                path:"courses_list",
                element:(
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Courses_list/>
                    </ProtectedRoute>
                )
            },

            {
                path:"teachers_list",
                element:(
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Teachers_list/>
                    </ProtectedRoute>
                )
            },

            {
                path:"children_list",
                element:(
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Children_list/>
                    </ProtectedRoute>
                )
            },

            {
                path:"parents_list",
                element:(
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Parents_list/>
                    </ProtectedRoute>
                )
            },

            {
                path:"admins_list",
                element:(
                    <ProtectedRoute allowedRoles={["admin"]}>
                        <Admins_list/>
                    </ProtectedRoute>
                )
            },
        ]
    },

    {
        path:"parent/dashboard",
        element:(
            <ProtectedRoute allowedRoles={["parent"]}>
                <DashboardLayout/>
            </ProtectedRoute>
        ),

        children:[
            {
                index:true,
                element:<Parent_Dashboard_home/>,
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